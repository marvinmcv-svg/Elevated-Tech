import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { pages } from "@/content/pages";
import { serviceVars } from "@/content/service-colors";
import { services } from "@/content/services";
import { isLocale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { LeadButton } from "@/components/ui/LeadButton";
import { Process } from "@/components/sections/Process";
import { ServicePanels } from "@/components/services/ServicePanels";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceIcon } from "@/components/ui/Icons";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/servicios", pages[locale].services.meta);
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const p = pages[locale];
  const home = `/${locale}`;

  return (
    <>
      <PageHero
        crumbs={[[p.breadcrumbHome, home], [p.services.eyebrow, ""]]}
        eyebrow={p.services.eyebrow}
        title={p.services.title}
        body={p.services.body}
        aside={
          <ul data-reveal aria-label={p.services.eyebrow} className="grid grid-cols-4 gap-2 sm:max-w-md lg:max-w-none lg:gap-3 lg:pb-2">
            {services.map((s) => (
              <li key={s.slug} style={serviceVars(s.key)}>
                <a
                  href={`#${s.slug}`}
                  aria-label={s.copy[locale].title}
                  title={s.copy[locale].title}
                  className="grid aspect-square place-items-center rounded-2xl bg-[var(--sv)] text-[var(--sv-fg)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:-rotate-3 lg:rounded-3xl"
                >
                  <ServiceIcon name={s.key} className="size-7 lg:size-9" />
                </a>
              </li>
            ))}
          </ul>
        }
      >
        <LeadButton location="services-page-hero" size="lg">{t.nav.cta}</LeadButton>
      </PageHero>

      <section aria-label={p.services.eyebrow} className="relative bg-white pb-16 sm:pb-24">
        <ServicePanels locale={locale} />
      </section>

      <Process copy={t.process} />
      <CtaBand locale={locale} title={t.projects.cta.title} body={t.projects.cta.body} primary={t.projects.cta.primary} location="services-page-cta" />
      <JsonLd data={breadcrumbLd(locale, [[p.breadcrumbHome, ""], [p.services.eyebrow, "/servicios"]])} />
    </>
  );
}
