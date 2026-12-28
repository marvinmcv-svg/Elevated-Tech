import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { serviceVars } from "@/content/service-colors";
import { services, serviceUi } from "@/content/services";
import { ArrowUpRight } from "@/components/ui/Icons";
import { ServiceScene } from "@/components/services/ServiceScene";
import { cn } from "@/lib/ui";

const BIG = new Set(["web", "ai", "content", "social"]);

/**
 * The home page's service grid: one full-colour card per service, each with its own motion graphic
 * (ServiceScene). The whole card links to the service page.
 */
export function ServiceCards({ locale }: { locale: Locale }) {
  const ui = serviceUi[locale];
  return (
    <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {services.map((s) => {
        const c = s.copy[locale];
        const big = BIG.has(s.key);
        return (
          <li key={s.key} data-reveal className={cn(big && "sm:col-span-2")} style={serviceVars(s.key)}>
            <Link
              href={`/${locale}/servicios/${s.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-[var(--sv)] text-[var(--sv-fg)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 focus-visible:outline-offset-4"
            >
              <div className={cn("relative", big ? "h-72 sm:h-80 lg:h-[23rem]" : "h-72 lg:h-[19rem]")}>
                <ServiceScene kind={s.key} locale={locale} />
              </div>
              <div className="relative z-10 flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className={cn("min-w-0 text-balance font-semibold leading-[1.05] tracking-[-0.03em]", big ? "text-[1.75rem] sm:text-4xl" : "text-[1.75rem] lg:text-2xl")}>{c.title}</h3>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--sv-fg)] text-[var(--sv)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <p className="mt-3 max-w-[34rem] text-pretty text-base leading-relaxed">{c.short}</p>
                <span className="sr-only">{ui.viewService}</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
