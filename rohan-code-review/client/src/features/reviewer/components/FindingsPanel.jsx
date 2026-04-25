import { Badge } from "@/shared/components/Badge.jsx";
import { Panel } from "@/shared/components/Panel.jsx";

export const FindingsPanel = ({ findings = [], summary }) => {
  return (
    <Panel
      title="Findings"
      subtitle={summary || "Detected issues are ranked by severity and tied to suggested action."}
    >
      <div className="grid gap-4">
        {findings.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-[var(--text-muted)]">
            Run a review to populate findings.
          </div>
        )}

        {findings.map((finding) => (
          <article
            key={finding.id}
            className="rounded-[24px] border border-white/10 bg-slate-950/50 p-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone={finding.severity}>{finding.severity}</Badge>
              <span className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {finding.category}
              </span>
              <span className="text-sm text-slate-400">
                Line {finding.line ?? "n/a"}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{finding.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
              {finding.description}
            </p>
            <p className="mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">
              {finding.suggestedAction}
            </p>
          </article>
        ))}
      </div>
    </Panel>
  );
};
