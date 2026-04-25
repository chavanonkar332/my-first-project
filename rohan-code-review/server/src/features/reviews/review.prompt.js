export const buildReviewPrompt = ({ request, findings, fallbackFix }) => {
  return `
You are an AI code reviewer. Return only JSON with the following shape:
{
  "title": "string",
  "rationale": "string",
  "patchSummary": ["string"],
  "fixedCode": "string"
}

Requirements:
- Keep the code executable.
- Preserve the public API and behavior unless a finding requires correction.
- Use the findings and the fallback fix as context, but return a full corrected file.
- Do not include markdown fences.

Filename: ${request.filename}
Language: ${request.language}
Focus areas: ${request.focusAreas.join(", ") || "all"}

Detected findings:
${JSON.stringify(findings, null, 2)}

Fallback fix:
${fallbackFix}

Source code:
${request.sourceCode}
`.trim();
};
