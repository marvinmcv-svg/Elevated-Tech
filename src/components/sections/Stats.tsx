import type { Dictionary } from "@/content";
import { Burst } from "@/components/motion/Shapes";

const TONES = [
  { bg: "#5b3df5", fg: "#ffffff", pop: "#ffd21f" },
  { bg: "#ff6aa9", fg: "#07100b", pop: "#1557ff" },
  { bg: "#2cc8ff", fg: "#07100b", pop: "#ff4f9a" },
  { bg: "#19e36b", fg: "#07100b", pop: "#ffd21f" },
];

export function Stats({ stats }: { stats: Dictionary["stats"] }) {
  return (
    <section aria-label="Elevated Tech" className="relative bg-white pb-6 pt-10 sm:pt-14">
      <dl className="container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            data-reveal
            className="group relative isolate flex flex-col gap-3 overflow-hidden rounded-[1.5rem] p-5 sm:p-7"
            style={{ background: TONES[i % 4].bg, color: TONES[i % 4].fg }}
          >
            <Burst color={TONES[i % 4].pop} className="absolute -right-9 -top-9 -z-10 w-24 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-150 sm:w-32" />
            <dt className="relative order-2 text-sm font-medium leading-snug">{s.label}</dt>
            <dd className="relative order-1 text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
              {s.prefix}
              <span data-count={s.value}>{s.value}</span>
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
