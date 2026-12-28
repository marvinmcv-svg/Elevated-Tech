import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/ui";
import { films } from "@/content/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LeadButton } from "@/components/ui/LeadButton";
import { Glyph, ShapeField, type IconName } from "@/components/motion/Shapes";
import { FilmPlayer } from "@/components/portfolio/FilmPlayer";
import { ProjectStrip } from "@/components/portfolio/ProjectStrip";

const TILES: { icon: IconName; bg: string; fg: string; r: string; f: string }[] = [
  { icon: "burger", bg: "#ffd21f", fg: "#07100b", r: "-9deg", f: "4.5s" },
  { icon: "qr", bg: "#07100b", fg: "#ffffff", r: "7deg", f: "5.5s" },
  { icon: "fire", bg: "#5b3df5", fg: "#ffffff", r: "-5deg", f: "5s" },
  { icon: "cup", bg: "#ff6aa9", fg: "#07100b", r: "10deg", f: "6s" },
];
const CARDS: { bg: string; icon: IconName }[] = [
  { bg: "#ffd21f", icon: "burger" },
  { bg: "#ff92c0", icon: "fire" },
  { bg: "#73dbff", icon: "card" },
  { bg: "#62ef9b", icon: "wa" },
];

/** Featured case: restaurants (RestoBar OS + restaurant websites), explained by its launch film. */
export function Restaurant({ copy, film, locale, need , crumbs }: { copy: Dictionary["restaurant"]; film: Dictionary["film"]; locale: Locale; need: string; crumbs?: [string, string][] }) {
  return (
    <section id="restaurantes" className={cn("on-dark relative isolate overflow-hidden bg-[#d81f30] pb-24 text-white sm:pb-32", crumbs ? "pt-28 lg:pt-36" : "pt-24 sm:pt-32")}>
      <ShapeField a="#e33a49" b="#ffd21f" c="#ff7a1a" />
      <div aria-hidden="true" className="absolute right-[5%] top-24 -z-10 hidden gap-4 lg:flex">
        {TILES.map((x) => (
          <span key={x.icon} className="mg-float grid size-16 place-items-center rounded-[28%] shadow-xl" style={{ background: x.bg, color: x.fg, rotate: x.r, "--f": x.f } as React.CSSProperties}>
            <Glyph name={x.icon} className="w-[58%]" />
          </span>
        ))}
      </div>
      <div className="container-x">
        {crumbs && <Breadcrumbs crumbs={crumbs} dark />}
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <SectionHeader as={crumbs ? "h1" : "h2"} eyebrow={copy.eyebrow} title={copy.title} body={copy.body} dark />
          <div>
            <blockquote data-reveal className="rounded-[1.5rem] bg-white p-6 text-[15px] leading-relaxed text-ink">{copy.story}</blockquote>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <LeadButton location="restaurant-hero" need={need} variant="dark" size="lg">{copy.cta}</LeadButton>
            </div>
          </div>
        </div>

        <div data-reveal className="mt-12 sm:mt-16">
          <FilmPlayer film={films.restaurants} locale={locale} id="film-restaurants" labels={film} dark />
        </div>

        <ul className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {copy.features.map((f, i) => (
            <li key={f.title} data-reveal className="flex flex-col justify-between gap-10 rounded-[1.75rem] p-6 text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:-rotate-1" style={{ background: CARDS[i % 4].bg }}>
              <span className="grid size-14 place-items-center rounded-[28%] bg-white">
                <Glyph name={CARDS[i % 4].icon} className="w-[58%]" />
              </span>
              <div>
                <h3 className="text-xl font-semibold leading-tight tracking-tight">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 data-reveal className="text-2xl font-semibold tracking-tight">{copy.projectsTitle}</h3>
            <p data-reveal className="text-sm text-white/90">{copy.projectsHint}</p>
          </div>
          <div data-reveal className="mt-6">
            <ProjectStrip keys={films.restaurants.projects} locale={locale} location="restaurants" dark />
          </div>
        </div>

        <div data-reveal className="mt-14 flex flex-col items-start gap-5 rounded-[1.75rem] bg-[#ffd21f] p-7 text-ink sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">{copy.closing.title}</p>
            <p className="mt-1.5 text-ink/85">{copy.closing.body}</p>
          </div>
          <LeadButton location="restaurant-closing" need={need} variant="dark" size="lg">{copy.closing.cta}</LeadButton>
        </div>
      </div>
    </section>
  );
}
