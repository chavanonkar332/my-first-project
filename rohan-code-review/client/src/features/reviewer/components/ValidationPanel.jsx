import { Badge } from "@/shared/components/Badge.jsx";
import { Panel } from "@/shared/components/Panel.jsx";
import { formatModeLabel } from "@/shared/utils/formatters.js";

const CheckRow = ({ label, state, detail }) => {
  const tone = state === "passed" ? "success" : state === "failed" ? "failed" : "skipped";

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-white">{label}</p>
        <Badge tone={tone}>{state}</Badge>
      </div>
      <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{detail}</p>
    </div>
  );
};

export const ValidationPanel = ({ validation, metrics }) => {
  return (
    <Panel
      title="Validation"
      subtitle="Every fix is checked before it can be accepted."
    >
      {!validation && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-[var(--text-muted)]">
          Validation results will show once a patch is generated.
        </div>
      )}

      {validation && (
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <MetricTile label="Accepted" value={validation.passed ? "Yes" : "No"} />
            <MetricTile label="Mode" value={formatModeLabel(metrics?.reviewMode)} />
            <MetricTile
              label="Tests"
              value={`${validation.tests.passedCount}/${validation.tests.total}`}
            />
          </div>

          <CheckRow
            label="Syntax analysis"
            state={validation.syntax.status}
            detail={validation.syntax.message}
          />
          <CheckRow
            label="Quality regression check"
            state={validation.quality.status}
            detail={validation.quality.message}
          />
          <CheckRow
            label="Behavioral validation"
            state={validation.tests.status}
            detail={validation.tests.message}
          />

          {validation.tests.results.length > 0 && (
            <div className="grid gap-3">
              {validation.tests.results.map((result) => (
                <div
                  key={result.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100"
                >
                  <span className="font-semibold text-white">{result.label}:</span>{" "}
                  {result.passed
                    ? "passed"
                    : `failed (${result.message || "unexpected output"})`}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Panel>
  );
};

const MetricTile = ({ label, value }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-3 text-lg font-semibold text-white">{value}</p>
    </div>
  );
};
