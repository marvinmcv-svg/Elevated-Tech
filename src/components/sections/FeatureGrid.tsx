import { Check } from "@/components/ui/Icons";
import { cn, featureTints } from "@/lib/ui";

/**
 * Grid of feature / value cards. Each card takes its own accent from a small palette, so a row
 * reads as colour, not a wall of white: a glowing numbered chip, a soft tinted corner, an accent
 * line that draws in when the grid enters the screen, and a spinning gradient edge on hover.
 */
export function FeatureGrid({
  items,
  columns = 3,
  className,
}: {
  items: { title: string; body: string }[];
  columns?: 3 | 4;
  className?: string;
}) {
  return (
    <ul
      data-inview
      className={cn(
        "fx-zone feature-grid grid gap-4 sm:grid-cols-2",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((f, i) => (
        <li
          key={f.title}
          data-reveal
          style={{ "--tint": featureTints[i % featureTints.length], "--i": i } as React.CSSProperties}
          className="feature-card spotlight group relative overflow-hidden rounded-3xl bg-white p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5"
        >
          <span aria-hidden="true" className="svc-border" />
          <span aria-hidden="true" className="absolute -right-14 -top-14 size-40 rounded-full bg-[rgb(var(--tint)/0.16)] blur-2xl transition-transform duration-700 group-hover:scale-150" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-4 font-mono text-[5.5rem] font-semibold leading-none tracking-tighter text-[rgb(var(--tint)/0.09)] transition-colors duration-500 group-hover:text-[rgb(var(--tint)/0.18)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="relative">
            <span className="feature-chip grid size-11 place-items-center rounded-2xl text-ink">
              <Check className="size-5" />
            </span>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{f.body}</p>
            <span aria-hidden="true" className="feature-line mt-6 block h-[3px] w-14 origin-left rounded-full bg-[rgb(var(--tint))]" />
          </div>
        </li>
      ))}
    </ul>
  );
}
