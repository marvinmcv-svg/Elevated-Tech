import Link from "next/link";
import { pages, serviceCases } from "@/content/pages";
import { projectByKey, type Project } from "@/content/portfolio";
import { isLightText, serviceVars } from "@/content/service-colors";
import { services, serviceUi } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { buttonClasses, cn } from "@/lib/ui";
import { ArrowRight } from "@/components/ui/Icons";
import { ProjectThumb } from "@/components/portfolio/ProjectThumb";
import { ServiceScene } from "./ServiceScene";

/**
 * /servicios: one full-colour panel per service. On screens tall and wide enough the panels stick and
 * stack over each other as you scroll (plain CSS, see .sv-panel in globals.css).
 */
export function ServicePanels({ locale }: { locale: Locale }) {
  const ui = serviceUi[locale];
  const p = pages[locale];
  return (
    <ul className="grid gap-4 px-3 sm:px-5">
      {services.map((s, i) => {
        const c = s.copy[locale];
        const cases = serviceCases[s.key].map(projectByKey).filter((x): x is Project => !!x).slice(0, 3);
        return (
          <li
            key={s.slug}
            id={s.slug}
            data-panel
            style={{ ...serviceVars(s.key), "--i": i } as React.CSSProperties}
            className="sv-panel relative grid scroll-mt-20 overflow-hidden rounded-[2rem] bg-[var(--sv)] text-[var(--sv-fg)] lg:grid-cols-2 lg:rounded-[2.5rem]"
          >
            <div className={cn("relative h-[21rem] sm:h-[28rem] lg:h-auto", i % 2 === 0 && "lg:order-2")}>
              <ServiceScene kind={s.key} locale={locale} />
            </div>
            <div className="relative z-10 flex flex-col justify-center p-6 pb-8 pt-4 sm:p-10 lg:p-14 xl:px-20">
              <h2 className="text-balance text-[clamp(2.1rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">{c.title}</h2>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{c.short}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed">
                <strong className="font-semibold">{ui.costLabel}:</strong> {c.cost}
              </p>
              <Link href={`/${locale}/servicios/${s.slug}`} className={cn(buttonClasses(isLightText(s.key) ? "light" : "dark", "lg"), "mt-8 self-start")}>
                {c.hero.primary}
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Link>
              <h3 className="mt-10 text-base font-semibold">{p.serviceCases.eyebrow}</h3>
              <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-4">
                {cases.map((pr) => (
                  <li key={pr.key}>
                    <Link href={`/${locale}/proyectos/${pr.key}`} className="group block rounded-xl">
                      <span className="relative block aspect-[16/11] overflow-hidden rounded-xl">
                        <span className="block size-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105">
                          <ProjectThumb project={pr} locale={locale} size="sm" chrome={false} sizes="(min-width: 1024px) 16vw, 30vw" />
                        </span>
                      </span>
                      <span className="mt-2 block truncate text-sm font-medium underline-offset-4 group-hover:underline">{pr.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
