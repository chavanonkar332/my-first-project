const normalizeBlankLines = (value) => value.replace(/\n{3,}/g, "\n\n").trimEnd();

const addReduceInitializer = (sourceCode) => {
  const token = ".reduce(";
  const insertions = [];
  let cursor = 0;

  while (cursor < sourceCode.length) {
    const reduceIndex = sourceCode.indexOf(token, cursor);

    if (reduceIndex === -1) {
      break;
    }

    const argsStart = reduceIndex + token.length;
    let index = argsStart;
    let depth = 1;
    let topLevelCommas = 0;

    while (index < sourceCode.length && depth > 0) {
      const character = sourceCode[index];

      if (character === "(") {
        depth += 1;
      } else if (character === ")") {
        depth -= 1;
      } else if (character === "," && depth === 1) {
        topLevelCommas += 1;
      }

      index += 1;
    }

    const argsEnd = index - 1;
    const reducerArguments = sourceCode.slice(argsStart, argsEnd);
    const looksNumericReducer =
      /(total|sum|acc)/i.test(reducerArguments) && reducerArguments.includes("+");

    if (topLevelCommas === 0 && looksNumericReducer) {
      insertions.push(argsEnd);
    }

    cursor = index;
  }

  if (insertions.length === 0) {
    return {
      changed: false,
      code: sourceCode,
    };
  }

  let updated = sourceCode;

  insertions
    .sort((left, right) => right - left)
    .forEach((position) => {
      updated = `${updated.slice(0, position)}, 0${updated.slice(position)}`;
    });

  return {
    changed: true,
    code: updated,
  };
};

const replaceLooseEquality = (sourceCode) => {
  let updated = sourceCode.replace(/(^|[^=!<>])==(?!=)/gm, "$1===");
  updated = updated.replace(/(^|[^=!<>])!=(?!=)/gm, "$1!==");

  return updated;
};

export const applyHeuristicFixes = (sourceCode) => {
  let fixedCode = sourceCode;
  const patchSummary = [];

  if (/\bvar\b/.test(fixedCode)) {
    fixedCode = fixedCode.replace(/\bvar\b/g, "let");
    patchSummary.push("Replaced function-scoped var declarations with let.");
  }

  const strictEqualityCode = replaceLooseEquality(fixedCode);

  if (strictEqualityCode !== fixedCode) {
    fixedCode = strictEqualityCode;
    patchSummary.push("Converted loose equality checks to strict comparisons.");
  }

  const reduceInitializerResult = addReduceInitializer(fixedCode);

  if (reduceInitializerResult.changed) {
    fixedCode = reduceInitializerResult.code;
    patchSummary.push("Added explicit reduce initializers for safer empty-array handling.");
  }

  const withoutConsoleLogs = fixedCode.replace(/^\s*console\.log\(.*\);\s*$/gm, "");

  if (withoutConsoleLogs !== fixedCode) {
    fixedCode = withoutConsoleLogs;
    patchSummary.push("Removed debugging console output from the reviewed function.");
  }

  if (patchSummary.length === 0) {
    patchSummary.push("No deterministic transform was applied; manual review is still required.");
  }

  return {
    fixedCode: normalizeBlankLines(fixedCode),
    patchSummary,
  };
};
