import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { pages, serviceCases } from "@/content/pages";
import { services, serviceUi } from "@/content/services";
import { projectByKey, type Project } from "@/content/portfolio";
import { isLocale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { LeadButton } from "@/components/ui/LeadButton";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectThumb } from "@/components/portfolio/ProjectThumb";
import { ArrowUpRight, ServiceIcon } from "@/components/ui/Icons";
import { ServiceOrbit } from "@/components/ui/HeroVisuals";
import { serviceTint } from "@/lib/ui";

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
  const ui = serviceUi[locale];
  const home = `/${locale}`;

  return (
    <>
      <PageHero
        crumbs={[[p.breadcrumbHome, home], [p.services.eyebrow, ""]]}
        eyebrow={p.services.eyebrow}
        title={p.services.title}
        body={p.services.body}
        aside={<ServiceOrbit />}
      >
        <LeadButton location="services-page-hero" size="lg">{t.nav.cta}</LeadButton>
      </PageHero>

      <Services copy={t.services} locale={locale} heading={false} />

      {/* Every service with the live projects that show it */}
      <section className="relative isolate overflow-hidden bg-white py-24 sm:py-32">
        <div aria-hidden="true" className="absolute -left-48 top-1/4 -z-10 size-[36rem] rounded-full bg-brand/10 blur-[120px]" />
        <div aria-hidden="true" className="absolute -right-48 bottom-1/4 -z-10 size-[34rem] rounded-full bg-[rgb(124_156_255/0.10)] blur-[120px]" />
        <div className="container-x">
          <ul className="space-y-4">
            {services.map((s, i) => {
              const c = s.copy[locale];
              const cases = serviceCases[s.key].map(projectByKey).filter((x): x is Project => !!x).slice(0, 3);
              return (
                <li
                  key={s.slug}
                  data-reveal
                  style={{ "--tint": serviceTint[s.key] } as React.CSSProperties}
                  className="svc-row group relative grid gap-6 overflow-hidden rounded-[1.75rem] border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-[rgb(var(--tint)/0.45)] hover:shadow-[0_40px_80px_-40px_rgb(var(--tint)/0.7)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14"
                >
                  <span aria-hidden="true" className="absolute inset-y-6 left-0 w-1 rounded-r-full bg-[rgb(var(--tint))] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  <span aria-hidden="true" className="absolute -left-20 -top-20 size-64 rounded-full bg-[rgb(var(--tint)/0.12)] blur-3xl transition-transform duration-700 group-hover:scale-125" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-8 right-6 font-mono text-[7rem] font-semibold leading-none tracking-tighter text-[rgb(var(--tint)/0.07)] lg:right-auto lg:left-[42%]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex gap-5">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="grid size-12 place-items-center rounded-2xl bg-[rgb(var(--tint))] text-ink shadow-[0_14px_30px_-12px_rgb(var(--tint)/0.95)] transition-transform duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-105">
                          <ServiceIcon name={s.key} />
                        </span>
                        <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                      </div>
                      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                        <Link href={`${home}/servicios/${s.slug}`} className="hover:text-brand-ink">{c.title}</Link>
                      </h2>
                      <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-ink-soft">{c.short}</p>
                      <Link href={`${home}/servicios/${s.slug}`} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--tint)/0.12)] px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-[rgb(var(--tint)/0.3)]">
                        {ui.viewService} <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                      </Link>
                    </div>
                  </div>
                  <div className="relative">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{p.serviceCases.eyebrow}</p>
                    <ul className="grid grid-cols-3 gap-3">
                      {cases.map((pr, k) => (
                        <li key={pr.key} className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1" style={{ transitionDelay: `${k * 60}ms` }}>
                          <Link href={`${home}/proyectos/${pr.key}`} className="group/t block">
                            <span className="relative block aspect-[16/11] overflow-hidden rounded-xl shadow-[0_16px_30px_-18px_rgb(7_16_11/0.5)] ring-1 ring-line">
                              <span className="block size-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/t:scale-105">
                                <ProjectThumb project={pr} locale={locale} size="sm" chrome={false} sizes="(min-width: 1024px) 16vw, 30vw" />
                              </span>
                            </span>
                            <span className="mt-2 block truncate text-[13px] font-medium text-ink group-hover/t:text-brand-ink">{pr.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Process copy={t.process} />
      <CtaBand locale={locale} title={t.projects.cta.title} body={t.projects.cta.body} primary={t.projects.cta.primary} location="services-page-cta" />
      <JsonLd data={breadcrumbLd(locale, [[p.breadcrumbHome, ""], [p.services.eyebrow, "/servicios"]])} />
    </>
  );
}
