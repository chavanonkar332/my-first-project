const badgeVariants = {
  critical: "border-rose-400/40 bg-rose-400/15 text-rose-100",
  high: "border-orange-400/40 bg-orange-400/15 text-orange-100",
  medium: "border-amber-400/40 bg-amber-400/15 text-amber-100",
  low: "border-sky-400/40 bg-sky-400/15 text-sky-100",
  success: "border-emerald-400/40 bg-emerald-400/15 text-emerald-100",
  failed: "border-rose-400/40 bg-rose-400/15 text-rose-100",
  skipped: "border-slate-400/40 bg-slate-400/15 text-slate-100",
  info: "border-white/20 bg-white/10 text-slate-100",
};

export const Badge = ({ children, tone = "info" }) => {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${badgeVariants[tone] ?? badgeVariants.info}`}
    >
      {children}
    </span>
  );
};
