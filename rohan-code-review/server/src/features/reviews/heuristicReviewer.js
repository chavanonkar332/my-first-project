import { parse } from "@babel/parser";

const parserOptions = {
  sourceType: "module",
  plugins: ["jsx"],
};

const severityWeight = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

const allowedFocus = (focusAreas, focusArea) =>
  focusAreas.length === 0 || focusAreas.includes(focusArea);

const walkAst = (node, visitor) => {
  if (!node || typeof node !== "object") {
    return;
  }

  if (Array.isArray(node)) {
    node.forEach((child) => walkAst(child, visitor));
    return;
  }

  if (node.type) {
    visitor(node);
  }

  Object.values(node).forEach((value) => {
    if (value && typeof value === "object") {
      walkAst(value, visitor);
    }
  });
};

const createFinding = ({
  category,
  description,
  focusArea,
  line,
  severity,
  suggestedAction,
  title,
}) => ({
  category,
  description,
  focusArea,
  line,
  severity,
  suggestedAction,
  title,
});

export const parseSourceCode = (sourceCode) =>
  parse(sourceCode, {
    ...parserOptions,
    errorRecovery: false,
  });

const buildSummary = (findings) => {
  if (findings.length === 0) {
    return "No issues detected in the submitted code.";
  }

  const counts = findings.reduce(
    (accumulator, finding) => ({
      ...accumulator,
      [finding.severity]: accumulator[finding.severity] + 1,
    }),
    { critical: 0, high: 0, medium: 0, low: 0 },
  );

  const severitySummary = Object.entries(counts)
    .filter(([, count]) => count > 0)
    .map(([severity, count]) => `${count} ${severity}`)
    .join(", ");

  return `Detected ${findings.length} issue(s): ${severitySummary}.`;
};

export const analyzeSourceCode = ({ focusAreas = [], sourceCode }) => {
  let ast;

  try {
    ast = parseSourceCode(sourceCode);
  } catch (error) {
    return {
      findings: [
        {
          id: "finding-1",
          category: "syntax",
          description: error.message,
          focusArea: "bugs",
          line: error.loc?.line ?? 1,
          severity: "critical",
          suggestedAction: "Fix the syntax error before requesting an auto-fix.",
          title: "Code does not parse",
        },
      ],
      summary: "The submitted source is syntactically invalid.",
      syntax: {
        status: "failed",
        message: error.message,
      },
    };
  }

  const findings = [];

  walkAst(ast, (node) => {
    if (
      node.type === "VariableDeclaration" &&
      node.kind === "var" &&
      allowedFocus(focusAreas, "maintainability")
    ) {
      findings.push(
        createFinding({
          category: "maintainability",
          description: "Function-scoped variables make control flow harder to reason about.",
          focusArea: "maintainability",
          line: node.loc?.start.line,
          severity: "medium",
          suggestedAction: "Prefer let or const so the declaration is block-scoped.",
          title: "Legacy var declaration",
        }),
      );
    }

    if (
      node.type === "BinaryExpression" &&
      ["==", "!="].includes(node.operator) &&
      allowedFocus(focusAreas, "bugs")
    ) {
      findings.push(
        createFinding({
          category: "reliability",
          description: "Loose equality can hide coercion bugs and make branch behavior ambiguous.",
          focusArea: "bugs",
          line: node.loc?.start.line,
          severity: "medium",
          suggestedAction: "Use strict equality checks so the comparison is explicit.",
          title: `Loose equality operator (${node.operator})`,
        }),
      );
    }

    if (
      node.type === "CallExpression" &&
      node.callee?.type === "MemberExpression" &&
      node.callee.property?.type === "Identifier" &&
      node.callee.property.name === "reduce" &&
      node.arguments.length === 1 &&
      allowedFocus(focusAreas, "bugs")
    ) {
      findings.push(
        createFinding({
          category: "reliability",
          description: "Reduce without an explicit initial accumulator can throw on empty arrays.",
          focusArea: "bugs",
          line: node.loc?.start.line,
          severity: "high",
          suggestedAction: "Provide an initial value so the reducer is safe for empty input.",
          title: "Reduce call is missing an initializer",
        }),
      );
    }

    if (
      node.type === "CallExpression" &&
      node.callee?.type === "MemberExpression" &&
      node.callee.object?.type === "Identifier" &&
      node.callee.object.name === "console" &&
      node.callee.property?.type === "Identifier" &&
      node.callee.property.name === "log" &&
      allowedFocus(focusAreas, "readability")
    ) {
      findings.push(
        createFinding({
          category: "readability",
          description: "Debug logging in core logic adds noise and can leak internal state.",
          focusArea: "readability",
          line: node.loc?.start.line,
          severity: "low",
          suggestedAction: "Remove the log line or route it through a dedicated logger.",
          title: "Debug logging left in production code",
        }),
      );
    }
  });

  sourceCode.split("\n").forEach((line, index) => {
    if (
      /(\w+)\.(\w+)\s*=\s*\1\.\2\s*\|\|/.test(line) &&
      allowedFocus(focusAreas, "maintainability")
    ) {
      findings.push(
        createFinding({
          category: "maintainability",
          description: "Mutating collection items inside a reducer makes the logic harder to test and reuse.",
          focusArea: "maintainability",
          line: index + 1,
          severity: "medium",
          suggestedAction: "Derive a local value instead of mutating the incoming object.",
          title: "Reducer mutates its input",
        }),
      );
    }
  });

  const orderedFindings = findings
    .sort((left, right) => {
      const severityDelta = severityWeight[right.severity] - severityWeight[left.severity];

      if (severityDelta !== 0) {
        return severityDelta;
      }

      return (left.line || 0) - (right.line || 0);
    })
    .map((finding, index) => ({
      ...finding,
      id: `finding-${index + 1}`,
    }));

  return {
    findings: orderedFindings,
    summary: buildSummary(orderedFindings),
    syntax: {
      status: "passed",
      message: "Source parses successfully.",
    },
  };
};
