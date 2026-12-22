import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { films, type FilmKey } from "@/content/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FilmPlayer } from "./FilmPlayer";

/** A brand or service film on its own dark stage. */
export function FilmSection({ film, copy, eyebrow, title, locale }: { film: FilmKey; copy: Dictionary["film"]; eyebrow: string; title: string; locale: Locale }) {
  return (
    <section id="video" className="on-dark relative isolate scroll-mt-20 overflow-hidden bg-night py-20 text-white sm:py-28">
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-[36rem] w-[70rem] max-w-full -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} dark />
        <div data-reveal className="mt-10 sm:mt-14">
          <FilmPlayer film={films[film]} locale={locale} id={`film-${film}`} labels={copy} dark />
        </div>
      </div>
    </section>
  );
}
