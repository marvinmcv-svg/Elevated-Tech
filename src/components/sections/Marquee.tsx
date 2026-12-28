export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <li key={t} className="flex items-center">
          <span className="px-6 text-[clamp(2.25rem,6vw,5rem)] font-semibold tracking-[-0.04em] text-ink sm:px-10">{t}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="mg-spin size-6 shrink-0 sm:size-10" style={{ color: ["#5b3df5", "#d81f30", "#1557ff", "#cf1f74"][i % 4] }} fill="currentColor">
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative overflow-hidden bg-[#ffd21f] py-7 sm:py-9">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
