import type { Dictionary } from "@/content";

/**
 * The four headline numbers. Each card has its own small animated scene under the number
 * (cities joined on a route, projects lighting up, the delivery window, ownership filling to 100%).
 * The scenes are CSS only and run while the row is on screen ([data-inview] → data-live).
 */
export function Stats({ stats }: { stats: Dictionary["stats"] }) {
  return (
    <section aria-label="Elevated Tech" className="relative isolate overflow-hidden bg-white pb-6 pt-10 sm:pt-14">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full bg-grid [mask-image:radial-gradient(ellipse_60%_80%_at_50%_40%,black,transparent_75%)]" />
      <div aria-hidden="true" className="stats-aura absolute left-1/2 top-1/2 -z-10 h-56 w-[70rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]" />
      <dl data-inview className="fx-zone container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            data-reveal
            className="stat-card spotlight group relative flex flex-col gap-3 overflow-hidden rounded-[1.5rem] p-5 shadow-[0_20px_50px_-35px_rgb(4_86_42/0.45)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 sm:p-7"
          >
            <span aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full bg-brand/15 blur-2xl transition-transform duration-700 group-hover:scale-150" />
            <dt className="relative order-2 text-sm leading-snug text-ink-soft">{s.label}</dt>
            <dd className="relative order-1 text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink tabular-nums">
              {s.prefix}
              <span data-count={s.value}>{s.value}</span>
              <span className="bg-gradient-to-br from-brand to-brand-ink bg-clip-text text-transparent">{s.suffix}</span>
            </dd>
            <div aria-hidden="true" className="relative order-3 mt-1 h-9">
              <StatScene index={i} />
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** One scene per stat, in the order of `stats` in the dictionaries: cities, projects, weeks, ownership. */
function StatScene({ index }: { index: number }) {
  if (index === 0)
    return (
      <svg viewBox="0 0 200 36" className="h-full w-full overflow-visible" preserveAspectRatio="none">
        <path d="M14 26 C 60 2, 90 34, 100 18 S 160 4, 186 14" fill="none" stroke="var(--color-line)" strokeWidth="2" />
        <path d="M14 26 C 60 2, 90 34, 100 18 S 160 4, 186 14" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeDasharray="6 8" className="fx-dash" />
        {[
          [14, 26, 0],
          [100, 18, 0.5],
          [186, 14, 1],
        ].map(([x, y, d]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="9" fill="rgb(25 227 107 / 0.25)" className="fx-ping" style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }} />
            <circle cx={x} cy={y} r="4.5" fill="var(--color-brand)" stroke="#fff" strokeWidth="2" />
          </g>
        ))}
      </svg>
    );
  if (index === 1)
    return (
      <div className="grid h-full grid-cols-[repeat(19,minmax(0,1fr))] content-center gap-[3px]">
        {Array.from({ length: 37 }, (_, i) => (
          <span key={i} className="fx-dot aspect-square rounded-full bg-brand" style={{ animationDelay: `${i * 70}ms` }} />
        ))}
      </div>
    );
  if (index === 2)
    return (
      <div className="flex h-full items-center gap-1">
        {Array.from({ length: 8 }, (_, i) => {
          const inWindow = i >= 1 && i <= 5;
          return (
            <span key={i} className="relative h-3 flex-1 overflow-hidden rounded-full bg-line">
              {inWindow && <span className="fx-week absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand-ink" style={{ animationDelay: `${(i - 1) * 160}ms` }} />}
            </span>
          );
        })}
      </div>
    );
  return (
    <div className="flex h-full items-center gap-3">
      <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-line">
        <span className="fx-fill absolute inset-0 origin-left rounded-full bg-gradient-to-r from-brand-300 via-brand to-brand-ink" />
        <span className="fx-shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
      </span>
      <svg viewBox="0 0 24 24" className="size-5 text-brand-ink" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="10" width="16" height="10" rx="2.5" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    </div>
  );
}
