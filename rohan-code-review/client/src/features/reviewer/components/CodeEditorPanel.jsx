import {
  LANGUAGE_OPTIONS,
  REVIEW_FOCUS_AREAS,
  REVIEW_STATUS,
} from "@shared/reviewContract.js";
import { Badge } from "@/shared/components/Badge.jsx";
import { Panel } from "@/shared/components/Panel.jsx";

export const CodeEditorPanel = ({
  formState,
  onSubmit,
  onToggleFocusArea,
  onUpdateField,
  status,
  error,
}) => {
  return (
    <Panel
      title="Submission"
      subtitle="Paste a module, tune the review focus, and include optional function-level validation cases."
      action={
        <button
          type="button"
          onClick={onSubmit}
          disabled={status === REVIEW_STATUS.SUBMITTING}
          className="rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-amber-200"
        >
          {status === REVIEW_STATUS.SUBMITTING ? "Reviewing..." : "Run Review"}
        </button>
      }
      className="h-full"
    >
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-100">Filename</span>
            <input
              value={formState.filename}
              onChange={(event) => onUpdateField("filename", event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/50"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-100">Language</span>
            <select
              value={formState.language}
              onChange={(event) => onUpdateField("language", event.target.value)}
              className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400/50"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-2">
          <span className="text-sm font-medium text-slate-100">Review focus</span>
          <div className="flex flex-wrap gap-2">
            {REVIEW_FOCUS_AREAS.map((area) => {
              const active = formState.focusAreas.includes(area.value);

              return (
                <button
                  type="button"
                  key={area.value}
                  onClick={() => onToggleFocusArea(area.value)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active
                      ? "border-amber-400/50 bg-amber-400/15 text-amber-100"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20"
                  }`}
                >
                  {area.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-100">Source code</span>
          <textarea
            value={formState.sourceCode}
            onChange={(event) => onUpdateField("sourceCode", event.target.value)}
            spellCheck="false"
            className="min-h-[360px] rounded-[24px] border border-white/10 bg-slate-950/70 px-4 py-4 text-sm leading-6 text-slate-100 outline-none transition focus:border-sky-400/50"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-100">
            Validation cases (JSON)
          </span>
          <textarea
            value={formState.validationCasesText}
            onChange={(event) =>
              onUpdateField("validationCasesText", event.target.value)
            }
            spellCheck="false"
            className="min-h-[220px] rounded-[24px] border border-white/10 bg-slate-950/70 px-4 py-4 text-sm leading-6 text-slate-100 outline-none transition focus:border-sky-400/50"
          />
        </label>

        {error && (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-100">
            {error}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Badge tone="info">ES6 + JSX safe parsing</Badge>
          <Badge tone="info">Optional Mongo persistence</Badge>
          <Badge tone="info">Auto-fix blocked on failed validation</Badge>
        </div>
      </div>
    </Panel>
  );
};
