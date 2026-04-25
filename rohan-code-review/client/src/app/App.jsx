import { ReviewWorkbench } from "@/features/reviewer/components/ReviewWorkbench.jsx";

const App = () => {
  return (
    <main className="min-h-screen px-4 py-8 text-[var(--text-primary)] sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="animate-rise overflow-hidden rounded-[32px] border border-[var(--border-panel)] bg-[var(--bg-panel)] p-6 shadow-glow backdrop-blur md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                AI Code Reviewer
              </span>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                  Context-aware reviews, executable fixes, and proof before merge.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-[var(--text-muted)] md:text-lg">
                  Submit JavaScript or React snippets, get ranked findings, generate an
                  auto-fix, and validate the patch with syntax analysis, lint-style
                  checks, and optional behavioral test cases.
                </p>
              </div>
            </div>
            <div className="grid gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-sky-200">
                  Validation gate
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-100">
                  Fixes are only marked accepted when they parse correctly and pass all
                  configured checks. Failed candidates remain visible, but blocked.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <MetricCard label="Analysis Engine" value="Heuristic + LLM-ready" />
                <MetricCard label="Validation" value="Syntax, quality, tests" />
                <MetricCard label="Stack" value="MERN + Vite + Tailwind" />
              </div>
            </div>
          </div>
        </section>

        <ReviewWorkbench />
      </div>
    </main>
  );
};

const MetricCard = ({ label, value }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-[var(--bg-panel-strong)] p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-3 text-sm font-semibold text-white">{value}</p>
    </div>
  );
};

export default App;
