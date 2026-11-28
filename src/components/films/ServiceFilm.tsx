"use client";

import type { Locale } from "@/lib/i18n";
import type { Service } from "@/content/services";
import { FilmStage } from "./film-kit";
import { serviceFilms } from "./service-films";

/** The live film for one service (scripts in service-films.tsx). */
export function ServiceFilm({ kind, locale, labels }: { kind: Service["key"]; locale: Locale; labels: { play: string; pause: string; chapters: string } }) {
  return <FilmStage script={serviceFilms[kind]} locale={locale} id={`service-${kind}`} labels={labels} />;
}
