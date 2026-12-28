import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import { landing } from "@/content/landing";
import { projectByKey, projects } from "@/content/portfolio";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { buttonClasses, cn } from "@/lib/ui";
import { StructuredData } from "@/components/StructuredData";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader, Eyebrow } from "@/components/ui/SectionHeader";
import { FilmSection } from "@/components/portfolio/FilmSection";
import { ProjectThumb } from "@/components/portfolio/ProjectThumb";
import { LeadButton } from "@/components/ui/LeadButton";
import { ArrowRight, ArrowUpRight, Check } from "@/components/ui/Icons";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "", landing[locale].meta);
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const L = landing[locale];
  const needs = t.contact.form.needs;
  const home = `/${locale}`;

  return (
    <>
      <Hero copy={L.hero} needs={needs} locale={locale} />
      <Stats stats={L.stats} />
      <Marquee items={L.marquee} />

      <FilmSection film="brand" copy={t.film} eyebrow={t.film.homeEyebrow} title={t.film.homeTitle} locale={locale} />

      {/* The deal */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="container-x">
          <Eyebrow>{L.deal.eyebrow}</Eyebrow>
          <p data-reveal className="mt-8 max-w-5xl text-balance text-[clamp(1.75rem,4vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
            {L.deal.text}
          </p>
        </div>
      </section>

      {/* Where the money leaks */}
      <section className="relative bg-mist py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow={L.pains.eyebrow} title={L.pains.title} />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {L.pains.items.map((p) => (
              <li key={p.n} data-reveal className="spotlight relative overflow-hidden rounded-[1.75rem] bg-white p-7 ring-1 ring-line sm:p-9">
                <p className="text-[clamp(2.75rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-ink tabular-nums">{p.n}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">{p.t}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.d}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-10 text-xl font-medium text-ink">
            {L.pains.footer}
          </p>
        </div>
      </section>

      <Services copy={L.services} locale={locale} cta={{ label: L.servicesCta, href: `${home}/servicios` }} />

      {/* Case studies: problem → fix → result */}
      <section id="casos" className="relative scroll-mt-20 bg-white py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader eyebrow={L.cases.eyebrow} title={L.cases.title} body={L.cases.body} />
            <div data-reveal className="shrink-0 lg:pb-2">
              <Link href={`${home}/proyectos`} className={buttonClasses("dark", "lg")}>
                {L.cases.all.replace("{n}", String(projects.length))}
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <ol className="mt-16 space-y-20 lg:space-y-28">
            {L.cases.items.map((c, i) => {
              const pr = projectByKey(c.key);
              if (!pr) return null;
              const flip = i % 2 === 1;
              return (
                <li key={c.key} className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <div data-reveal className={cn("lg:sticky lg:top-28", flip && "lg:order-2")}>
                    <Link
                      href={`${home}/proyectos/${pr.key}`}
                      className="group block overflow-hidden rounded-[2rem] bg-mist ring-1 ring-line transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1"
                    >
                      <div className="relative aspect-[16/11] transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.02]">
                        <ProjectThumb project={pr} locale={locale} chrome={false} sizes="(min-width: 1024px) 50vw, 100vw" />
                      </div>
                    </Link>
                  </div>
                  <div className={cn(flip && "lg:order-1")}>
                    <p data-reveal className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {String(i + 1).padStart(2, "0")} · {pr.type[locale]} · {pr.city}
                    </p>
                    <h3 data-reveal className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                      {pr.name}
                    </h3>
                    <dl className="mt-8 space-y-6">
                      <div data-reveal>
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{L.cases.problem}</dt>
                        <dd className="mt-2 text-lg leading-relaxed text-ink-soft">{c.problem}</dd>
                      </div>
                      <div data-reveal>
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-brand-ink">{L.cases.fix}</dt>
                        <dd className="mt-2 text-lg leading-relaxed text-ink">{c.fix}</dd>
                      </div>
                      <div data-reveal>
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{L.cases.how}</dt>
                        <dd>
                          <ol className="mt-3 space-y-2.5">
                            {c.steps.map((s, k) => (
                              <li key={s} className="flex gap-3 text-ink-soft">
                                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 font-mono text-[11px] font-semibold text-brand-deep">{k + 1}</span>
                                <span className="leading-relaxed">{s}</span>
                              </li>
                            ))}
                          </ol>
                        </dd>
                      </div>
                      <div data-reveal className="rounded-[1.25rem] bg-brand-50 p-5 ring-1 ring-brand/30">
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-brand-ink">{L.cases.result}</dt>
                        <dd className="mt-2 text-xl font-semibold leading-snug tracking-tight text-ink">{c.result}</dd>
                      </div>
                    </dl>
                    <div data-reveal className="mt-8 flex flex-wrap gap-3">
                      <Link href={`${home}/proyectos/${pr.key}`} className={buttonClasses("dark", "md")}>
                        {L.cases.caseLink}
                        <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                      </Link>
                      {!pr.offline && (
                        <a href={pr.url} target="_blank" rel="noopener" className={buttonClasses("ghost", "md")}>
                          {t.projects.open}
                          <ArrowUpRight className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* The AI part */}
      <section id="ia" className="on-dark grain relative isolate scroll-mt-20 overflow-hidden bg-night py-24 text-white sm:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]" />
        <div aria-hidden="true" className="absolute -right-40 top-0 -z-10 size-[40rem] rounded-full bg-brand/15 blur-[120px]" />
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader eyebrow={L.ai.eyebrow} title={L.ai.title} body={L.ai.body} dark />
            <div data-reveal className="mt-9">
              <LeadButton location="home-ai" need={needs[1]} size="lg">
                {L.ai.cta}
              </LeadButton>
            </div>
          </div>
          <ul className="border-t border-white/10">
            {L.ai.items.map((a) => (
              <li key={a.name} data-reveal>
                <a href={a.url} target="_blank" rel="noopener" className="group grid gap-1 border-b border-white/10 py-6 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-6">
                  <span className="text-xl font-semibold tracking-tight text-brand">{a.name}</span>
                  <span className="text-white/75">
                    {a.does} <span className="text-white/40">· {a.business}</span>
                  </span>
                  <ArrowUpRight className="hidden size-5 text-white/40 transition-transform duration-300 group-hover:rotate-45 group-hover:text-brand sm:block" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offer: guarantees + packages */}
      <section id="oferta" className="relative scroll-mt-20 bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow={L.offer.eyebrow} title={L.offer.title} body={L.offer.body} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {L.offer.guarantees.map((g) => (
              <li key={g.t} data-reveal className="flex gap-5 rounded-[1.75rem] bg-mist p-7 ring-1 ring-line sm:p-8">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-ink">
                  <Check className="size-5" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{g.t}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{g.d}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 data-reveal className="mt-20 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-ink">
            {L.offer.packagesTitle}
          </h3>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {L.offer.packages.map((p) => {
              const featured = !!p.badge;
              return (
                <li
                  key={p.name}
                  data-reveal
                  className={cn(
                    "relative flex flex-col rounded-[2rem] p-7 sm:p-9",
                    featured ? "on-dark bg-night text-white shadow-[0_30px_80px_-40px_rgb(4_86_42/0.8)] ring-2 ring-brand" : "bg-white ring-1 ring-line",
                  )}
                >
                  {p.badge && (
                    <p className="absolute -top-3.5 left-7 rounded-full bg-brand px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink">{p.badge}</p>
                  )}
                  <p className={cn("font-mono text-xs uppercase tracking-[0.14em]", featured ? "text-white/50" : "text-muted")}>{p.weeks}</p>
                  <h4 className="mt-3 text-3xl font-semibold tracking-tight">{p.name}</h4>
                  <p className={cn("mt-2", featured ? "text-white/75" : "text-ink-soft")}>{p.promise}</p>
                  <p className="mt-6 text-5xl font-semibold tracking-[-0.04em] tabular-nums">{p.price}</p>
                  <p className={cn("mt-4 text-sm leading-relaxed", featured ? "text-white/60" : "text-muted")}>{p.for}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <Check className={cn("mt-1 size-4 shrink-0", featured ? "text-brand" : "text-brand-ink")} />
                        <span className={featured ? "text-white/85" : "text-ink-soft"}>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className={cn("mt-6 rounded-xl px-4 py-3 text-sm font-medium", featured ? "bg-white/10 text-brand" : "bg-brand-50 text-brand-deep")}>+ {p.bonus}</p>
                  <div className="mt-7">
                    <LeadButton location={`home-package-${p.name}`} need={needs[0]} variant={featured ? "primary" : "dark"} size="lg" magnetic={false} className="w-full">
                      {L.offer.cta}
                    </LeadButton>
                  </div>
                </li>
              );
            })}
          </ul>
          <div data-reveal className="mt-5 flex flex-col gap-5 rounded-[2rem] border border-dashed border-ink/20 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{L.offer.custom.weeks}</p>
              <h4 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{L.offer.custom.name}</h4>
              <p className="mt-1 text-ink-soft">{L.offer.custom.promise}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <p className="text-3xl font-semibold tracking-[-0.03em] text-ink">{L.offer.custom.price}</p>
              <LeadButton location="home-package-custom" need={needs[4]} variant="ghost" magnetic={false}>
                {L.closing.cta}
              </LeadButton>
            </div>
          </div>
          <p data-reveal className="mt-6 text-sm text-muted">
            {L.offer.fine}
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="relative bg-mist py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow={L.compare.eyebrow} title={L.compare.title} />
          <div data-reveal className="mt-12 overflow-x-auto rounded-[1.75rem] bg-white ring-1 ring-line">
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="p-5 sm:p-6">
                    <span className="sr-only">—</span>
                  </th>
                  {L.compare.cols.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={cn("p-5 align-bottom text-sm font-semibold sm:p-6", i === L.compare.cols.length - 1 ? "bg-night text-brand" : "text-ink")}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {L.compare.rows.map(([label, ...cells]) => (
                  <tr key={label} className="border-t border-line">
                    <th scope="row" className="p-5 font-mono text-xs uppercase tracking-[0.12em] text-muted sm:p-6">
                      {label}
                    </th>
                    {cells.map((c, i) => (
                      <td key={i} className={cn("p-5 text-[15px] sm:p-6", i === cells.length - 1 ? "bg-night font-semibold text-white" : "text-ink-soft")}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">{L.compare.note}</p>
        </div>
      </section>

      <Process copy={L.process} />
      <CtaBand locale={locale} title={L.closing.title} body={L.closing.body} primary={L.closing.cta} location="home-closing" />
      <Faq copy={L.faq} locale={locale} />
      <Contact copy={t.contact} />
      <StructuredData dict={t} locale={locale} />
    </>
  );
}
