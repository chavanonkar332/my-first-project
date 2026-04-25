import vm from "node:vm";
import { isDeepStrictEqual } from "node:util";
import { analyzeSourceCode, parseSourceCode } from "./heuristicReviewer.js";
import { toExecutableModule } from "./executableSource.js";

const resolveExportedFunction = (moduleExports, exportName) => {
  if (exportName && typeof moduleExports[exportName] === "function") {
    return moduleExports[exportName];
  }

  if (typeof moduleExports.default === "function") {
    return moduleExports.default;
  }

  const fallbackExport = Object.values(moduleExports).find(
    (value) => typeof value === "function",
  );

  return fallbackExport || null;
};

const executeTestCase = async (targetFunction, testCase) => {
  const pendingResult = Promise.resolve(targetFunction(...testCase.args));
  const actual = await Promise.race([
    pendingResult,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("Execution timed out after 1000ms.")), 1000);
    }),
  ]);

  const passed = isDeepStrictEqual(actual, testCase.expected);

  return {
    label: testCase.label,
    passed,
    message: passed
      ? "Output matched the expected value."
      : `Expected ${JSON.stringify(testCase.expected)} but received ${JSON.stringify(actual)}.`,
  };
};

const runValidationCases = async ({ fixedCode, validationCases }) => {
  if (!validationCases?.cases?.length) {
    return {
      status: "skipped",
      message: "No behavioral validation cases were supplied.",
      passedCount: 0,
      total: 0,
      results: [],
    };
  }

  try {
    const context = vm.createContext({
      console: {
        log: () => {},
        error: () => {},
      },
      exports: {},
      module: {
        exports: {},
      },
    });
    const executableSource = toExecutableModule(fixedCode);
    const script = new vm.Script(executableSource);

    script.runInContext(context, { timeout: 1000 });

    const targetFunction = resolveExportedFunction(
      context.module.exports,
      validationCases.exportName,
    );

    if (!targetFunction) {
      return {
        status: "failed",
        message: "Unable to resolve the function under test from the generated code.",
        passedCount: 0,
        total: validationCases.cases.length,
        results: [],
      };
    }

    const results = [];

    for (const testCase of validationCases.cases) {
      results.push(await executeTestCase(targetFunction, testCase));
    }

    const passedCount = results.filter((result) => result.passed).length;

    return {
      status: passedCount === results.length ? "passed" : "failed",
      message:
        passedCount === results.length
          ? "All supplied validation cases passed."
          : "One or more validation cases failed.",
      passedCount,
      total: results.length,
      results,
    };
  } catch (error) {
    return {
      status: "failed",
      message: error.message,
      passedCount: 0,
      total: validationCases.cases.length,
      results: [],
    };
  }
};

export const validateFixCandidate = async ({
  fixedCode,
  focusAreas,
  originalSourceCode,
  validationCases,
}) => {
  let syntax;

  try {
    parseSourceCode(fixedCode);
    syntax = {
      status: "passed",
      message: "Generated fix parses successfully.",
    };
  } catch (error) {
    syntax = {
      status: "failed",
      message: error.message,
    };
  }

  const originalReview = analyzeSourceCode({
    sourceCode: originalSourceCode,
    focusAreas,
  });
  const fixedReview =
    syntax.status === "passed"
      ? analyzeSourceCode({
          sourceCode: fixedCode,
          focusAreas,
        })
      : {
          findings: [],
        };

  const originalSeriousCount = originalReview.findings.filter((finding) =>
    ["critical", "high"].includes(finding.severity),
  ).length;
  const fixedSeriousCount = fixedReview.findings.filter((finding) =>
    ["critical", "high"].includes(finding.severity),
  ).length;
  const qualityPassed =
    syntax.status === "passed" &&
    fixedReview.findings.length <= originalReview.findings.length &&
    fixedSeriousCount <= originalSeriousCount;
  const quality = {
    status: syntax.status === "failed" ? "skipped" : qualityPassed ? "passed" : "failed",
    message:
      syntax.status === "failed"
        ? "Quality validation skipped because the generated code does not parse."
        : `Detected findings changed from ${originalReview.findings.length} to ${fixedReview.findings.length}.`,
    remainingFindings: fixedReview.findings,
  };
  const tests =
    syntax.status === "passed"
      ? await runValidationCases({ fixedCode, validationCases })
      : {
          status: "skipped",
          message: "Behavioral validation skipped because syntax validation failed.",
          passedCount: 0,
          total: validationCases?.cases?.length || 0,
          results: [],
        };

  return {
    passed:
      syntax.status === "passed" &&
      quality.status !== "failed" &&
      tests.status !== "failed",
    syntax,
    quality,
    tests,
  };
};
