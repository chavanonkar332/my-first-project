import { env } from "../../config/env.js";
import { buildReviewPrompt } from "./review.prompt.js";

const parseJsonBlock = (value) => {
  const trimmed = value.trim();
  const directJson = trimmed.startsWith("{") ? trimmed : trimmed.match(/\{[\s\S]*\}$/)?.[0];

  if (!directJson) {
    return null;
  }

  return JSON.parse(directJson);
};

export const generateAiCandidate = async ({ request, findings, fallbackFix }) => {
  if (!env.groqApiKey) {
    return null;
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.groqModel,
        messages: [
          {
            role: "user",
            content: buildReviewPrompt({ request, findings, fallbackFix }),
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`AI provider error ${response.status}`);
    }

    const payload = await response.json();
    const outputText = payload.choices?.[0]?.message?.content;
    const parsed = outputText ? parseJsonBlock(outputText) : null;

    if (!parsed?.fixedCode) {
      return null;
    }

    return {
      title: parsed.title || "AI-generated fix",
      rationale:
        parsed.rationale ||
        "Generated from the configured LLM provider using the detected findings.",
      patchSummary: Array.isArray(parsed.patchSummary)
        ? parsed.patchSummary
        : ["Returned by the configured AI provider."],
      fixedCode: parsed.fixedCode,
      source: "groq-chat-completions",
    };
  } catch (error) {
    console.error("AI provider unavailable, using heuristic fallback:", error.message);
    return null;
  }
};
