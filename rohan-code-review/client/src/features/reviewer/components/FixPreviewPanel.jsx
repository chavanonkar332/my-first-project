import { Badge } from "@/shared/components/Badge.jsx";
import { Panel } from "@/shared/components/Panel.jsx";

export const FixPreviewPanel = ({ fix }) => {
  return (
    <Panel
      title="Suggested Fix"
      subtitle="Context-aware patch proposal returned by the review engine."
    >
      {!fix && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-[var(--text-muted)]">
          The first validated fix will appear here after analysis.
        </div>
      )}

      {fix && (
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone={fix.validation?.passed ? "success" : "failed"}>
              {fix.validation?.passed ? "Accepted" : "Blocked"}
            </Badge>
            <Badge tone="info">{fix.source}</Badge>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-950/50 p-4">
            <h3 className="text-lg font-semibold text-white">{fix.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
              {fix.rationale}
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-100">
              {fix.patchSummary.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-slate-950/80 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Fixed code
              </span>
              <span className="text-xs text-slate-400">
                Returned only when validation is complete
              </span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap text-sm leading-6 text-slate-100">
              {fix.fixedCode}
            </pre>
          </div>
        </div>
      )}
    </Panel>
  );
};
