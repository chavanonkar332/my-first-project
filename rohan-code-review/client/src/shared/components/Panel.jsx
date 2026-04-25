export const Panel = ({ title, subtitle, action, children, className = "" }) => {
  return (
    <section
      className={`rounded-[28px] border border-[var(--border-panel)] bg-[var(--bg-panel)] p-5 shadow-glow backdrop-blur ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="mb-5 flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            {title && <h2 className="text-xl font-semibold text-white">{title}</h2>}
            {subtitle && (
              <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                {subtitle}
              </p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
};
