import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/ui";
import { films } from "@/content/portfolio";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { LeadButton } from "@/components/ui/LeadButton";
import { Burst, Glyph, ShapeField, type IconName } from "@/components/motion/Shapes";
import { FilmPlayer } from "@/components/portfolio/FilmPlayer";
import { ProjectStrip } from "@/components/portfolio/ProjectStrip";

const TILES: { icon: IconName; bg: string; fg: string; r: string; f: string }[] = [
  { icon: "pencil", bg: "#1557ff", fg: "#ffffff", r: "-9deg", f: "4.5s" },
  { icon: "cal", bg: "#ffd21f", fg: "#07100b", r: "7deg", f: "5.5s" },
  { icon: "shirt", bg: "#d81f30", fg: "#ffffff", r: "-5deg", f: "5s" },
  { icon: "chart", bg: "#19e36b", fg: "#07100b", r: "10deg", f: "6s" },
];
const CARDS: { bg: string; fg: string; pop: string; icon: IconName }[] = [
  { bg: "#1557ff", fg: "#ffffff", pop: "#ffd21f", icon: "pencil" },
  { bg: "#ffd21f", fg: "#07100b", pop: "#ff4f9a", icon: "bell" },
  { bg: "#5b3df5", fg: "#ffffff", pop: "#19e36b", icon: "shirt" },
];

/** Featured case: the school ecosystem, explained by its launch film. */
export function Schools({ copy, film, locale, need , crumbs }: { copy: Dictionary["schools"]; film: Dictionary["film"]; locale: Locale; need: string; crumbs?: [string, string][] }) {
  return (
    <section id="colegios" className={cn("relative isolate overflow-hidden bg-white pb-24 sm:pb-32", crumbs ? "pt-28 lg:pt-36" : "pt-24 sm:pt-32")}>
      <span id="caso-ia" aria-hidden="true" className="absolute top-0" />
      {/* Pink stage behind the headline and the film */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[56rem] overflow-hidden bg-[#ff6aa9] sm:h-[62rem] lg:h-[60rem]">
        <ShapeField a="#ff8dbd" b="#ffd21f" c="#1557ff" className="z-0" />
        <div className="absolute right-[5%] top-24 hidden gap-4 lg:flex">
          {TILES.map((x) => (
            <span key={x.icon} className="mg-float grid size-16 place-items-center rounded-[28%] shadow-xl" style={{ background: x.bg, color: x.fg, rotate: x.r, "--f": x.f } as React.CSSProperties}>
              <Glyph name={x.icon} className="w-[58%]" />
            </span>
          ))}
        </div>
      </div>
      <div className="container-x relative">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <SplitText as={crumbs ? "h1" : "h2"} text={copy.title} className="mt-5 text-balance text-[clamp(2.1rem,4.8vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink" />
          </div>
          <div>
            <p data-reveal className="text-pretty text-lg leading-relaxed text-ink/90">{copy.body}</p>
            <div data-reveal className="mt-7 flex flex-wrap gap-3">
              <LeadButton location="schools-hero" need={need} variant="dark" size="lg">{copy.cta}</LeadButton>
            </div>
          </div>
        </div>

        <div data-reveal className="mt-12 sm:mt-16">
          <FilmPlayer film={films.schools} locale={locale} id="film-schools" labels={film} />
        </div>

        {/* pain → fix */}
        <ol className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-3">
          {copy.pains.map((p, i) => (
            <li key={p.fix} data-reveal className="group relative isolate overflow-hidden rounded-[1.75rem] p-7 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:-rotate-1 sm:p-8" style={{ background: CARDS[i % 3].bg, color: CARDS[i % 3].fg }}>
              <Burst color={CARDS[i % 3].pop} className="absolute -right-10 -top-10 -z-10 w-32 transition-transform duration-700 group-hover:scale-125" />
              <span className="grid size-14 place-items-center rounded-[28%] bg-white text-ink"><Glyph name={CARDS[i % 3].icon} className="w-[58%]" /></span>
              <p className="mt-8 text-[15px] leading-snug opacity-90 line-through decoration-2">{p.pain}</p>
              <p className="mt-3 text-2xl font-semibold leading-[1.15] tracking-tight">{p.fix}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 data-reveal className="text-2xl font-semibold tracking-tight text-ink">{copy.projectsTitle}</h3>
            <p data-reveal className="text-sm text-muted">{copy.projectsHint}</p>
          </div>
          <div data-reveal className="mt-6">
            <ProjectStrip keys={films.schools.projects} locale={locale} location="schools" />
          </div>
        </div>

        <div data-reveal className="mt-14 flex flex-col items-start gap-5 rounded-[1.75rem] bg-[#ffd21f] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{copy.closing.title}</p>
            <p className="mt-1.5 text-ink/85">{copy.closing.body}</p>
          </div>
          <LeadButton location="schools-closing" need={need} variant="dark" size="lg">{copy.closing.cta}</LeadButton>
        </div>
      </div>
    </section>
  );
}
