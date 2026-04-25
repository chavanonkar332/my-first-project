import { useState } from "react";
import {
  DEFAULT_SOURCE_CODE,
  DEFAULT_VALIDATION_CASES,
  REVIEW_STATUS,
} from "@shared/reviewContract.js";
import { submitReview } from "@/features/reviewer/api/reviewApi.js";

export const useReviewSubmission = () => {
  const [status, setStatus] = useState(REVIEW_STATUS.IDLE);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [formState, setFormState] = useState({
    filename: "cart-utils.js",
    language: "javascript",
    sourceCode: DEFAULT_SOURCE_CODE,
    focusAreas: ["bugs", "maintainability", "performance"],
    validationCasesText: JSON.stringify(DEFAULT_VALIDATION_CASES, null, 2),
  });

  const updateField = (field, value) => {
    setFormState((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const toggleFocusArea = (value) => {
    setFormState((current) => {
      const nextFocusAreas = current.focusAreas.includes(value)
        ? current.focusAreas.filter((item) => item !== value)
        : [...current.focusAreas, value];

      return {
        ...current,
        focusAreas: nextFocusAreas,
      };
    });
  };

  const handleSubmit = async () => {
    setStatus(REVIEW_STATUS.SUBMITTING);
    setError("");

    try {
      const validationCases = formState.validationCasesText.trim()
        ? JSON.parse(formState.validationCasesText)
        : undefined;

      const response = await submitReview({
        filename: formState.filename,
        language: formState.language,
        sourceCode: formState.sourceCode,
        focusAreas: formState.focusAreas,
        validationCases,
      });

      setResult(response);
      setStatus(REVIEW_STATUS.SUCCESS);
    } catch (submissionError) {
      setStatus(REVIEW_STATUS.ERROR);
      setError(submissionError.message || "Unable to complete the review.");
    }
  };

  return {
    error,
    formState,
    handleSubmit,
    result,
    status,
    toggleFocusArea,
    updateField,
  };
};
