import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { getService, services, serviceUi } from "@/content/services";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { pages, serviceCases } from "@/content/pages";
import { projectByKey, serviceFilm, type Project } from "@/content/portfolio";
import { ServiceScene } from "@/components/services/ServiceScene";
import { isLightText, serviceVars } from "@/content/service-colors";
import { Process } from "@/components/sections/Process";
import { FilmSection } from "@/components/portfolio/FilmSection";
import { ProjectCard } from "@/components/portfolio/Portfolio";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LeadButton } from "@/components/ui/LeadButton";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowRight, ArrowUpRight, Check, Plus, ServiceIcon, WhatsApp } from "@/components/ui/Icons";
import { buttonClasses, cn } from "@/lib/ui";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!isLocale(locale) || !service) return {};
  return pageMetadata(locale, `/servicios/${slug}`, service.copy[locale].meta);
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!isLocale(locale) || !service) notFound();
  const t = getDictionary(locale);
  const c = service.copy[locale];
  const ui = serviceUi[locale];
  const need = t.contact.form.needs[service.need];
  const home = `/${locale}`;
  const p = pages[locale];
  const light = isLightText(service.key);
  const film = serviceFilm[service.key];
  const cases = serviceCases[service.key].map(projectByKey).filter((x): x is Project => !!x);
  const waMessage = `${t.contact.message.greeting} ${locale === "es" ? "Me interesa" : "I'm interested in"}: ${c.title}.`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.title,
      description: c.meta.description,
      serviceType: c.title,
      url: `${site.url}/${locale}/servicios/${slug}`,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: { "@type": "Country", name: "Bolivia" },
      inLanguage: locale,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.breadcrumbHome, item: `${site.url}/${locale}` },
        { "@type": "ListItem", position: 2, name: ui.allServices, item: `${site.url}/${locale}/servicios` },
        { "@type": "ListItem", position: 3, name: c.title, item: `${site.url}/${locale}/servicios/${slug}` },
      ],
    },
  ];

  return (
    <div style={serviceVars(service.key)}>
        {/* ───────────── Hero: the service's own colour and motion graphic ───────────── */}
        <section id="top" className="relative bg-white px-3 pb-16 pt-20 sm:px-5 sm:pb-24 lg:pt-24">
          <div className={cn("relative grid overflow-hidden rounded-[2rem] bg-[var(--sv)] text-[var(--sv-fg)] lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1.05fr_0.95fr] lg:rounded-[2.5rem]", light && "on-dark")}>
            <div className="relative z-10 flex flex-col justify-center p-6 pt-8 sm:p-10 lg:p-14 xl:pl-20">
              <Breadcrumbs crumbs={[[ui.breadcrumbHome, home], [ui.allServices, `${home}/servicios`], [c.title, ""]]} className="[&_*]:!text-[var(--sv-fg)]" />
              <SplitText
                as="h1"
                text={c.hero.title}
                className="max-w-[20ch] text-balance text-[clamp(2.2rem,4.3vw,4.1rem)] font-semibold leading-[1] tracking-[-0.045em]"
              />
              <p data-reveal className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed">
                {c.hero.lead}
              </p>
              <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
                <LeadButton location={`service-${service.key}-hero`} need={need} size="lg" variant={light ? "light" : "dark"}>
                  {c.hero.primary}
                </LeadButton>
                <WhatsAppLink
                  location={`service-${service.key}-hero`}
                  message={waMessage}
                  className="inline-flex h-14 items-center gap-2 rounded-full px-6 font-medium ring-2 ring-inset ring-[var(--sv-fg)] transition-colors hover:bg-[var(--sv-fg)] hover:text-[var(--sv)]"
                >
                  <WhatsApp className="size-5" />
                  {ui.whatsapp}
                </WhatsAppLink>
              </div>
            </div>
            <div className="relative h-[22rem] sm:h-[30rem] lg:h-auto">
              <ServiceScene kind={service.key} locale={locale} eager />
            </div>
          </div>

          <div data-reveal className="container-x mt-10 grid gap-5 sm:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <p className="max-w-xl text-balance text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">{c.short}</p>
            <div>
              <h2 className="text-base font-semibold text-ink">{c.idealFor.title}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.idealFor.items.map((x) => (
                  <li key={x} className="rounded-full bg-[var(--sv)] px-4 py-2 text-[15px] font-medium text-[var(--sv-fg)]">{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {film && <FilmSection film={film} copy={t.film} eyebrow={c.title} title={t.film.service[film]} locale={locale} tone={service.key === "ai" ? "blue" : "violet"} />}

        {/* ───────────── The cost of waiting ───────────── */}
        <section className="relative bg-mist py-24 sm:py-28">
          <div className="container-x">
            <SectionHeader eyebrow={ui.costLabel} title={c.costOfWaiting.title} body={c.costOfWaiting.body} />
            <ol className="mt-14 grid gap-4 md:grid-cols-3">
              {c.costOfWaiting.items.map((item, i) => (
                <li key={item.title} data-reveal className="relative overflow-hidden rounded-3xl border border-line bg-white p-7">
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--sv)] text-sm font-semibold text-[var(--sv-fg)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── What we do ───────────── */}
        <section className="relative bg-white py-24 sm:py-32">
          <div className="container-x">
            <SectionHeader eyebrow={c.hero.eyebrow} title={c.offer.title} body={c.offer.body} />
            <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {c.offer.items.map((f) => (
                <li key={f.title} data-reveal className="spotlight group bg-white p-7 transition-colors duration-500 hover:bg-mist">
                  <span className="grid size-9 place-items-center rounded-full bg-[var(--sv)] text-[var(--sv-fg)]">
                    <Check className="size-4" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── Before / after ───────────── */}
        <section className="relative bg-white px-3 pb-24 sm:px-5 sm:pb-32">
          <div className={cn("rounded-[2rem] bg-[var(--sv)] py-16 text-[var(--sv-fg)] sm:py-24 lg:rounded-[2.5rem]", light && "on-dark")}>
            <div className="container-x">
              <SplitText as="h2" text={c.change.title} className="max-w-3xl text-balance text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]" />
              <ul className="mt-12 grid gap-4 sm:mt-16">
                {c.change.items.map((row) => (
                  <li key={row.before} data-reveal className="grid overflow-hidden rounded-3xl md:grid-cols-[1fr_1.15fr]">
                    <div className="bg-ink/85 p-6 text-white sm:p-8">
                      <p className="text-sm font-semibold text-white/70">{ui.before}</p>
                      <p className="mt-2 text-pretty text-lg leading-snug">{row.before}</p>
                    </div>
                    <div className="bg-white p-6 text-ink sm:p-8">
                      <p className="text-sm font-semibold text-muted">{ui.after}</p>
                      <p className="mt-2 flex items-start gap-3 text-pretty text-xl font-semibold leading-snug tracking-tight">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--sv)] text-[var(--sv-fg)]">
                          <Check className="size-4" />
                        </span>
                        {row.after}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────────── Case studies: our live projects ───────────── */}
        {cases.length > 0 && (
          <section id="casos" className="relative bg-mist py-24 sm:py-32">
            <div className="container-x">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeader eyebrow={p.serviceCases.eyebrow} title={p.serviceCases.title} body={p.serviceCases.body} />
                <div data-reveal className="shrink-0 lg:pb-2">
                  <Link href={`${home}/proyectos`} className={cn(buttonClasses("ghost", "lg"), "group/btn bg-white")}>
                    {p.serviceCases.allProjects}
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cases.slice(0, 6).map((pr, i) => (
                  <ProjectCard key={pr.key} reveal project={pr} locale={locale} copy={t.projects} index={i} caseLabel={p.serviceCases.viewCase} />
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ───────────── Process ───────────── */}
        <Process copy={{ ...t.process, eyebrow: ui.processTitle }} />

        {/* ───────────── FAQ ───────────── */}
        <section className="relative bg-white pb-24 sm:pb-32">
          <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeader eyebrow={ui.faqTitle} title={c.title} />
            </div>
            <div className="border-t border-line">
              {c.faq.map((item, i) => (
                <details key={item.q} data-reveal className="faq group border-b border-line" open={i === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-medium text-ink transition-colors hover:text-brand-ink sm:text-xl">
                    {item.q}
                    <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-transform duration-500 group-open:bg-[var(--sv)] group-open:text-[var(--sv-fg)]">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <div className="pb-7 pr-12 text-[16px] leading-relaxed text-ink-soft">
                    <p>{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Final CTA ───────────── */}
        <section className="relative bg-white pb-24 sm:pb-32">
          <div className="container-x">
            <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-[var(--sv)] px-7 py-14 text-[var(--sv-fg)] sm:px-14 sm:py-20">
              <div className="relative max-w-3xl">
                <h2 className="text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{c.cta.title}</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed">{c.cta.body}</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <LeadButton location={`service-${service.key}-cta`} need={need} variant={light ? "light" : "dark"} size="lg">
                    {c.hero.primary}
                  </LeadButton>
                  <WhatsAppLink location={`service-${service.key}-cta`} message={waMessage} className={buttonClasses(light ? "dark" : "light", "lg")}>
                    <WhatsApp className="size-5 text-[#25D366]" />
                    {ui.whatsapp}
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── Other services ───────────── */}
        <section className="border-t border-line bg-white py-16">
          <div className="container-x">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">{ui.otherServices}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {services
                .filter((s) => s.slug !== slug)
                .map((s) => (
                  <li key={s.slug} style={serviceVars(s.key)}>
                    <Link
                      href={`/${locale}/servicios/${s.slug}`}
                      className="group flex h-full items-center gap-3 rounded-2xl bg-[var(--sv)] p-4 text-[var(--sv-fg)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1"
                    >
                      <ServiceIcon name={s.key} className="size-6 shrink-0" />
                      <span className="flex-1 font-medium leading-snug">{s.copy[locale].title}</span>
                      <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
