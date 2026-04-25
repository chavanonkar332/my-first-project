import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_SOURCE_CODE,
  DEFAULT_VALIDATION_CASES,
} from "../../../../shared/reviewContract.js";
import { reviewCode } from "./review.service.js";

test("reviewCode returns a validated fix for the sample snippet", async () => {
  const result = await reviewCode({
    filename: "cart-utils.js",
    language: "javascript",
    sourceCode: DEFAULT_SOURCE_CODE,
    focusAreas: ["bugs", "maintainability", "readability"],
    validationCases: DEFAULT_VALIDATION_CASES,
  });

  assert.ok(result.findings.length >= 4);
  assert.equal(result.metrics.reviewMode, "heuristic-fallback");
  assert.equal(result.suggestedFixes[0].validation.passed, true);
  assert.match(result.suggestedFixes[0].fixedCode, /===/);
  assert.doesNotMatch(result.suggestedFixes[0].fixedCode, /\bvar\b/);
  assert.equal(
    result.suggestedFixes[0].validation.tests.passedCount,
    DEFAULT_VALIDATION_CASES.cases.length,
  );
});
