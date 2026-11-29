import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { getService, services, serviceUi } from "@/content/services";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { pages, serviceCases } from "@/content/pages";
import { projectByKey, type Project } from "@/content/portfolio";
import { Process } from "@/components/sections/Process";
import { ProjectCard } from "@/components/portfolio/Portfolio";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LeadButton } from "@/components/ui/LeadButton";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { SectionHeader, Eyebrow } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { ArrowRight, ArrowUpRight, Check, ServiceIcon, WhatsApp } from "@/components/ui/Icons";
import { buttonClasses, cn, serviceTint } from "@/lib/ui";
import Link from "next/link";
import { ServiceFilm } from "@/components/films/ServiceFilm";
import { LeadMagnetTrigger } from "@/features/lead-funnel/LeadMagnetTrigger";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { VideoSection } from "@/components/sections/VideoSection";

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
    <>
        {/* ───────────── Hero ───────────── */}
        <section id="top" className="relative isolate overflow-hidden bg-white pb-20 pt-28 sm:pb-28 lg:pt-36">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent_75%)]" />
          <div aria-hidden="true" className="absolute -right-40 top-0 -z-10 size-[40rem] rounded-full bg-brand/20 blur-[120px]" />
          <div className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Breadcrumbs crumbs={[[ui.breadcrumbHome, home], [ui.allServices, `${home}/servicios`], [c.title, ""]]} />
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <SplitText
                as="h1"
                text={c.hero.title}
                className="mt-5 max-w-[22ch] text-balance text-[clamp(2.3rem,5.2vw,4.4rem)] font-semibold leading-[1] tracking-[-0.045em] text-ink"
              />
              <p data-reveal className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl sm:leading-relaxed">
                {c.hero.lead}
              </p>
              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <LeadButton location={`service-${service.key}-hero`} need={need} size="lg">
                  {c.hero.primary}
                </LeadButton>
                <WhatsAppLink location={`service-${service.key}-hero`} message={waMessage} className={buttonClasses("ghost", "lg")}>
                  <WhatsApp className="size-5 text-[#25D366]" />
                  {ui.whatsapp}
                </WhatsAppLink>
              </div>
              <div data-reveal>
                <LeadMagnetTrigger locale={locale} location={`service-${service.key}-hero`} variant="inline" className="mt-6" />
              </div>
            </div>

            {/* Visual: icon + outcome + who it's for */}
            <aside data-reveal className="relative">
              <div className="relative overflow-hidden rounded-[2rem] bg-night p-7 text-white shadow-[0_40px_80px_-30px_rgb(4_57_28/0.6)] sm:p-9">
                <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-brand/30 blur-3xl" />
                <div aria-hidden="true" className="absolute inset-0 bg-grid-dark opacity-60" />
                <div className="relative">
                  <span className="grid size-16 place-items-center rounded-2xl bg-brand text-ink shadow-[0_16px_40px_-12px_rgb(25_227_107/0.9)]">
                    <ServiceIcon name={service.key} className="size-7" />
                  </span>
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-brand">{c.outcome}</p>
                  <p className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{c.short}</p>
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">{c.idealFor.title}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {c.idealFor.items.map((x) => (
                      <li key={x} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[13px] text-white/80">{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ───────────── Narrated explainer (videos/make.py) ───────────── */}
        <VideoSection locale={locale} video={service.key} />

        {/* ───────────── Film: the procedure, shown in our live products ───────────── */}
        <section id="como-funciona" className="on-dark relative overflow-hidden bg-night py-20 text-white sm:py-28">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent_80%)]" />
          <div className="container-x relative">
            <SectionHeader dark eyebrow={ui.filmEyebrow} title={ui.filmTitle} body={ui.filmBody} />
            <div data-reveal className="mx-auto mt-12 max-w-5xl">
              <ServiceFilm kind={service.key} locale={locale} labels={{ play: t.film.play, pause: t.film.pause, chapters: t.film.chapters }} />
            </div>
          </div>
        </section>

        {/* ───────────── The cost of waiting ───────────── */}
        <section className="relative isolate overflow-hidden bg-mist py-24 sm:py-28">
          <div aria-hidden="true" className="absolute -left-32 -top-24 -z-10 size-[32rem] rounded-full bg-[rgb(245_158_11/0.16)] blur-[110px]" />
          <div aria-hidden="true" className="absolute -right-24 bottom-0 -z-10 size-[26rem] rounded-full bg-[rgb(255_77_109/0.10)] blur-[100px]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_60%_70%_at_20%_20%,black,transparent_75%)]" />
          <div className="container-x">
            <SectionHeader eyebrow={ui.costLabel} title={c.costOfWaiting.title} body={c.costOfWaiting.body} />
            <ol data-inview className="fx-zone mt-14 grid gap-4 md:grid-cols-3">
              {c.costOfWaiting.items.map((item, i) => (
                <li
                  key={item.title}
                  data-reveal
                  style={{ "--i": i } as React.CSSProperties}
                  className="cost-card group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_30px_60px_-40px_rgb(180_83_9/0.45)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f59e0b] via-[#fb7185] to-[#f59e0b]" />
                  <span aria-hidden="true" className="absolute -right-12 -top-12 size-36 rounded-full bg-[rgb(245_158_11/0.14)] blur-2xl transition-transform duration-700 group-hover:scale-150" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 right-3 font-mono text-[6rem] font-semibold leading-none tracking-tighter text-[rgb(245_158_11/0.10)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="relative grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#fde68a] to-[#fb923c] font-mono text-sm font-semibold text-[#7c2d12] shadow-[0_10px_24px_-10px_rgb(234_88_12/0.8)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c2410c]">
                        <span className="fx-blink size-1.5 rounded-full bg-[#f43f5e]" />
                        −Bs
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.body}</p>
                    <span aria-hidden="true" className="mt-6 block h-1.5 overflow-hidden rounded-full bg-[#fde8d0]">
                      <span className="fx-drain block h-full rounded-full bg-gradient-to-r from-[#f43f5e] to-[#f59e0b]" style={{ animationDelay: `${i * 0.7}s` }} />
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── What we do ───────────── */}
        <section className="relative isolate overflow-hidden bg-white py-24 sm:py-32">
          <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[36rem] rounded-full bg-brand/12 blur-[120px]" />
          <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[rgb(124_156_255/0.12)] blur-[110px]" />
          <div className="container-x">
            <SectionHeader eyebrow={c.hero.eyebrow} title={c.offer.title} body={c.offer.body} />
            <FeatureGrid items={c.offer.items} className="mt-14" />
          </div>
        </section>

        {/* ───────────── Before / after ───────────── */}
        <section data-inview className="fx-zone on-dark grain relative isolate overflow-hidden bg-night py-24 text-white sm:py-32">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent_80%)]" />
          <div aria-hidden="true" className="absolute -left-40 top-1/3 -z-10 size-[30rem] rounded-full bg-[rgb(244_63_94/0.10)] blur-[120px]" />
          <div aria-hidden="true" className="fx-drift absolute -right-32 top-10 -z-10 size-[36rem] rounded-full bg-brand/20 blur-[120px]" />
          <div className="container-x relative">
            <SectionHeader dark eyebrow={c.hero.eyebrow} title={c.change.title} />
            <div className="mt-14 hidden grid-cols-[1fr_4.5rem_1fr] gap-4 px-1 md:grid">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                <span className="size-2 rounded-full bg-[#f43f5e]" />
                {ui.before}
              </span>
              <span />
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-brand">
                <span className="size-2 rounded-full bg-brand shadow-[0_0_10px_2px_rgb(25_227_107/0.7)]" />
                {ui.after}
              </span>
            </div>
            <ul data-inview className="fx-zone change-list mt-4 space-y-3 md:mt-4">
              {c.change.items.map((row, i) => (
                <li key={row.before} data-reveal style={{ "--i": i } as React.CSSProperties} className="grid gap-2 md:grid-cols-[1fr_4.5rem_1fr] md:items-stretch md:gap-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-5">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[rgb(244_63_94/0.14)] text-[#fb7185]">
                      <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    </span>
                    <p className="text-white/55"><span className="strike">{row.before}</span></p>
                  </div>
                  <div aria-hidden="true" className="hidden items-center md:flex">
                    <span className="change-arrow relative h-px flex-1 overflow-hidden bg-white/10">
                      <span className="fx-flow absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-brand to-transparent" />
                    </span>
                    <ArrowRight className="-ml-1 size-4 text-brand" />
                  </div>
                  <div className="change-after relative flex items-center gap-3 overflow-hidden rounded-2xl border border-brand/25 bg-gradient-to-r from-brand/[0.14] to-brand/[0.04] px-5 py-5">
                    <span aria-hidden="true" className="fx-shine-slow absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
                    <span className="relative grid size-6 shrink-0 place-items-center rounded-full bg-brand text-ink shadow-[0_0_16px_rgb(25_227_107/0.6)]">
                      <Check className="size-3.5" />
                    </span>
                    <p className="relative text-lg font-medium text-white">{row.after}</p>
                  </div>
                </li>
              ))}
            </ul>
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
        <FaqSection eyebrow={ui.faqTitle} title={c.title} items={c.faq} locale={locale} className="pb-24 sm:pb-32" />

        {/* ───────────── Final CTA ───────────── */}
        <CtaBand
          locale={locale}
          title={c.cta.title}
          body={c.cta.body}
          primary={c.hero.primary}
          location={`service-${service.key}-cta`}
          need={need}
          waMessage={waMessage}
          whatsappLabel={ui.whatsapp}
        />

        {/* ───────────── Other services ───────────── */}
        <section className="border-t border-line bg-mist py-16">
          <div className="container-x">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{ui.otherServices}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {services
                .filter((s) => s.slug !== slug)
                .map((s) => (
                  <li key={s.slug} style={{ "--tint": serviceTint[s.key] } as React.CSSProperties}>
                    <Link
                      href={`/${locale}/servicios/${s.slug}`}
                      className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-line bg-white p-4 transition-[border-color,transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-[rgb(var(--tint)/0.5)] hover:shadow-[0_20px_40px_-24px_rgb(var(--tint)/0.8)]"
                    >
                      <span aria-hidden="true" className="absolute inset-0 -z-0 bg-gradient-to-r from-[rgb(var(--tint)/0.10)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-[rgb(var(--tint)/0.14)] text-ink transition-colors duration-500 group-hover:bg-[rgb(var(--tint))]">
                        <ServiceIcon name={s.key} />
                      </span>
                      <span className="relative flex-1 text-[15px] font-medium text-ink">{s.copy[locale].title}</span>
                      <ArrowUpRight className="relative size-4 text-muted transition-transform group-hover:rotate-45 group-hover:text-ink" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
