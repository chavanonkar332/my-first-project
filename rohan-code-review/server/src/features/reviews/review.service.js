import { applyHeuristicFixes } from "./fixTransforms.js";
import { validateFixCandidate } from "./fixValidator.js";
import { analyzeSourceCode } from "./heuristicReviewer.js";
import { generateAiCandidate } from "./review.provider.js";
import { persistReviewSession } from "./review.repository.js";

export const reviewCode = async (request) => {
  const analysis = analyzeSourceCode({
    sourceCode: request.sourceCode,
    focusAreas: request.focusAreas,
  });
  const fallbackFix = applyHeuristicFixes(request.sourceCode);
  const aiCandidate = await generateAiCandidate({
    request,
    findings: analysis.findings,
    fallbackFix: fallbackFix.fixedCode,
  });
  const selectedFix = aiCandidate || {
    title: "Safe heuristic auto-fix",
    rationale:
      "Applies deterministic fixes for the highest-confidence issues and blocks the patch if validation fails.",
    patchSummary: fallbackFix.patchSummary,
    fixedCode: fallbackFix.fixedCode,
    source: "heuristic-fallback",
  };
  const validation = await validateFixCandidate({
    fixedCode: selectedFix.fixedCode,
    focusAreas: request.focusAreas,
    originalSourceCode: request.sourceCode,
    validationCases: request.validationCases,
  });
  const response = {
    reviewId: null,
    summary: analysis.summary,
    findings: analysis.findings,
    suggestedFixes: [
      {
        ...selectedFix,
        validation,
      },
    ],
    metrics: {
      reviewMode: aiCandidate ? "llm-generated" : "heuristic-fallback",
      findingsCount: analysis.findings.length,
      acceptedFixes: validation.passed ? 1 : 0,
      blockedFixes: validation.passed ? 0 : 1,
      persisted: false,
    },
  };
  const persistenceResult = await persistReviewSession({
    request,
    response,
    metrics: response.metrics,
  });

  if (persistenceResult?.id) {
    response.reviewId = persistenceResult.id;
    response.metrics.persisted = true;
  }

  return response;
};
