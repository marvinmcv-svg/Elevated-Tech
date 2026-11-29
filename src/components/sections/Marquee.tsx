/**
 * Two crossing ribbons scrolling in opposite directions: a dark one behind with outlined words,
 * a green one in front with solid words. Pauses on hover; still with reduced motion.
 */
export function Marquee({ items }: { items: string[] }) {
  const star = (cls: string) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fx-spin size-5 shrink-0 sm:size-7 ${cls}`} fill="currentColor">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
  const row = (hidden: boolean, dark: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={t} className="flex items-center">
          <span
            className={
              dark
                ? `px-5 text-[clamp(1.6rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] sm:px-8 ${i % 2 ? "text-brand" : "text-outline-light"}`
                : `px-5 text-[clamp(1.6rem,4vw,3.25rem)] font-semibold tracking-[-0.04em] sm:px-8 ${i % 2 ? "text-outline-dark" : "text-ink"}`
            }
          >
            {t}
          </span>
          {star(dark ? "text-brand" : "text-ink")}
        </li>
      ))}
    </ul>
  );
  return (
    <div data-inview className="fx-zone marquee relative overflow-hidden bg-white py-20 sm:py-28">
      <div aria-hidden="true" className="absolute left-[-5%] top-1/2 w-[110%] -translate-y-1/2 rotate-[4deg] bg-night py-3 shadow-[0_30px_60px_-30px_rgb(7_16_11/0.6)] sm:py-4">
        <div className="marquee-track marquee-rev flex w-max">
          {row(false, true)}
          {row(true, true)}
        </div>
      </div>
      <div className="relative left-[-5%] w-[110%] -rotate-[3deg] bg-brand py-3 shadow-[0_30px_60px_-25px_rgb(4_86_42/0.55)] sm:py-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.35),transparent)] bg-[length:40%_100%] bg-no-repeat fx-sweep" />
        <div className="marquee-track flex w-max">
          {row(false, false)}
          {row(true, false)}
        </div>
      </div>
    </div>
  );
}
