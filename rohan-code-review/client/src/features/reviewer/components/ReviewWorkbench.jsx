import { CodeEditorPanel } from "@/features/reviewer/components/CodeEditorPanel.jsx";
import { FindingsPanel } from "@/features/reviewer/components/FindingsPanel.jsx";
import { FixPreviewPanel } from "@/features/reviewer/components/FixPreviewPanel.jsx";
import { ValidationPanel } from "@/features/reviewer/components/ValidationPanel.jsx";
import { useReviewSubmission } from "@/features/reviewer/hooks/useReviewSubmission.js";

export const ReviewWorkbench = () => {
  const {
    error,
    formState,
    handleSubmit,
    result,
    status,
    toggleFocusArea,
    updateField,
  } = useReviewSubmission();

  const primaryFix = result?.suggestedFixes?.[0];

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <CodeEditorPanel
        error={error}
        formState={formState}
        onSubmit={handleSubmit}
        onToggleFocusArea={toggleFocusArea}
        onUpdateField={updateField}
        status={status}
      />

      <div className="grid gap-6">
        <FindingsPanel findings={result?.findings} summary={result?.summary} />
        <FixPreviewPanel fix={primaryFix} />
        <ValidationPanel validation={primaryFix?.validation} metrics={result?.metrics} />
      </div>
    </section>
  );
};
