import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { pages } from "@/content/pages";
import { isLocale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/nosotros", pages[locale].about.meta);
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const p = pages[locale];
  return (
    <>
      <About copy={t.about} locale={locale} page={<Breadcrumbs crumbs={[[p.breadcrumbHome, `/${locale}`], [t.about.eyebrow, ""]]} />} />
      <Stats stats={t.stats} />
      <section className="relative isolate overflow-hidden bg-white py-24 sm:py-32">
        <div aria-hidden="true" className="absolute -left-40 top-0 -z-10 size-[34rem] rounded-full bg-brand/12 blur-[120px]" />
        <div aria-hidden="true" className="absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[rgb(45_212_191/0.12)] blur-[110px]" />
        <div className="container-x">
          <SectionHeader eyebrow={t.about.eyebrow} title={p.about.valuesTitle} />
          <FeatureGrid items={p.about.values} columns={4} className="mt-12" />
        </div>
      </section>
      <Process copy={t.process} />
      <Testimonials copy={t.testimonials} locale={locale} />
      <CtaBand locale={locale} title={t.projects.cta.title} body={t.projects.cta.body} primary={t.projects.cta.primary} location="about-page-cta" />
      <JsonLd data={breadcrumbLd(locale, [[p.breadcrumbHome, ""], [t.about.eyebrow, "/nosotros"]])} />
    </>
  );
}
