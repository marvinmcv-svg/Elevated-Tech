import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { films, type FilmKey } from "@/content/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ShapeField } from "@/components/motion/Shapes";
import { FilmPlayer } from "./FilmPlayer";

const TONES = {
  violet: { bg: "#5b3df5", shapes: { a: "#6f54ff", b: "#ffd21f", c: "#ff4f9a" } },
  blue: { bg: "#1557ff", shapes: { a: "#3470ff", b: "#ffd21f", c: "#ff6aa9" } },
};

/** A brand or service film on its own full-colour stage. `tone` keeps it different from the section above. */
export function FilmSection({ film, copy, eyebrow, title, locale, tone = "violet" }: { film: FilmKey; copy: Dictionary["film"]; eyebrow: string; title: string; locale: Locale; tone?: keyof typeof TONES }) {
  return (
    <section id="video" className="on-dark relative isolate scroll-mt-20 overflow-hidden py-20 text-white sm:py-28" style={{ background: TONES[tone].bg }}>
      <ShapeField {...TONES[tone].shapes} />
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} dark />
        <div data-reveal className="mt-10 sm:mt-14">
          <FilmPlayer film={films[film]} locale={locale} id={`film-${film}`} labels={copy} dark />
        </div>
      </div>
    </section>
  );
}
