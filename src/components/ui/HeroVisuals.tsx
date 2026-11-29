import type { Locale } from "@/lib/i18n";
import { services } from "@/content/services";
import type { Project } from "@/content/portfolio";
import { ServiceIcon } from "@/components/ui/Icons";
import { ProjectThumb } from "@/components/portfolio/ProjectThumb";
import { serviceTint } from "@/lib/ui";

/**
 * /servicios hero: every service as a coloured chip orbiting the Elevated Tech mark.
 * The ring turns slowly; each chip counter-turns so its icon stays upright. CSS only.
 */
export function ServiceOrbit() {
  const n = services.length;
  return (
    <div aria-hidden="true" data-inview className="fx-zone relative mx-auto hidden size-[22rem] lg:block xl:size-[24rem]">
      <span className="absolute inset-0 rounded-full border border-dashed border-ink/10" />
      <span className="absolute inset-[18%] rounded-full border border-ink/[0.07]" />
      <span className="fx-ring absolute inset-[30%] rounded-full border-2 border-brand/30" />
      <span className="absolute inset-[28%] rounded-full bg-brand/25 blur-3xl" />
      {/* centre: the mark */}
      <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1.75rem] bg-night shadow-[0_30px_60px_-20px_rgb(4_57_28/0.8),0_0_0_8px_rgb(25_227_107/0.12)]">
        <svg viewBox="0 0 24 24" className="size-10 text-brand" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 15l7-7 7 7" />
          <path d="M8 19l4-4 4 4" opacity=".55" />
        </svg>
      </span>
      {/* ring of services */}
      <div className="orbit absolute inset-0 [--orbit-r:9.25rem] xl:[--orbit-r:10.25rem]">
        {services.map((s, i) => {
          const a = (360 / n) * i - 90;
          return (
            <span
              key={s.key}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${a}deg) translateX(var(--orbit-r)) rotate(${-a}deg)` }}
            >
              <span
                className="orbit-chip -ml-7 -mt-7 grid size-14 place-items-center rounded-2xl bg-white text-ink shadow-[0_18px_36px_-14px_rgb(var(--tint)/0.9)] ring-1 ring-[rgb(var(--tint)/0.35)]"
                style={{ "--tint": serviceTint[s.key] } as React.CSSProperties}
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[rgb(var(--tint)/0.18)]">
                  <ServiceIcon name={s.key} className="size-5" />
                </span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * /proyectos hero: three real project screenshots fanned out and floating, with the live count
 * on a dark badge in front.
 */
export function ProjectFan({ items, locale, count, label }: { items: Project[]; locale: Locale; count: number; label: string }) {
  const pose = ["left-0 top-12 -rotate-[9deg]", "right-0 top-8 rotate-[8deg]", "left-[19%] top-0 -rotate-1 z-10"];
  const delay = ["-2s", "-4s", "0s"];
  return (
    <div data-inview className="fx-zone relative">
      <div aria-hidden="true" className="relative mx-auto hidden h-[19rem] w-full max-w-[30rem] lg:block">
        <span className="absolute inset-x-10 top-10 h-48 rounded-full bg-brand/30 blur-3xl" />
        {items.slice(0, 3).map((pr, i) => (
          <div key={pr.key} className={`absolute w-[62%] ${pose[i]}`}>
            <div className="fx-float overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-24px_rgb(7_16_11/0.45)] ring-1 ring-line" style={{ animationDelay: delay[i] }}>
              <div className="flex items-center gap-1 border-b border-line bg-mist px-3 py-2">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
              </div>
              <div className="relative aspect-[16/10]">
                <ProjectThumb project={pr} locale={locale} size="sm" chrome={false} sizes="300px" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p data-reveal className="relative z-20 flex items-center gap-3 lg:absolute lg:-bottom-4 lg:left-1/2 lg:-translate-x-1/2">
        <span className="inline-flex items-baseline gap-3 rounded-2xl bg-night px-5 py-3 text-white shadow-[0_24px_50px_-20px_rgb(4_57_28/0.8)]">
          <span className="relative mr-1 inline-block size-2.5 self-center rounded-full bg-brand">
            <span className="fx-ping absolute inset-0 rounded-full bg-brand" />
          </span>
          <span data-count={count} className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">{count}</span>
          <span className="max-w-[9rem] text-sm leading-snug text-white/65">{label}</span>
        </span>
      </p>
    </div>
  );
}
