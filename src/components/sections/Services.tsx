import Link from "next/link";
import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "@/components/ui/Icons";
import { buttonClasses } from "@/lib/ui";
import { ServiceCards } from "./ServiceCards";

/** Home page section: heading, the eight colour cards and a link to all services. */
export function Services({ copy, locale, cta }: { copy: Dictionary["services"]; locale: Locale; cta?: { label: string; href: string } }) {
  return (
    <section id="servicios" className="relative scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader eyebrow={copy.eyebrow} title={copy.title} body={copy.body} />
        <ServiceCards locale={locale} />
        {cta && (
          <div data-reveal className="mt-12 flex justify-center">
            <Link href={cta.href} className={buttonClasses("dark", "lg")}>
              {cta.label}
              <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
