import { notFound } from "next/navigation";
import { pages } from "@/content/pages";
import { isLocale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { buttonClasses, cn } from "@/lib/ui";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowRight, Check } from "@/components/ui/Icons";
import { funnelCopy } from "@/features/lead-funnel/copy";
import { FUNNEL_PATH } from "@/features/lead-funnel/funnel.config";
import { FunnelHeadline } from "@/features/lead-funnel/FunnelHeadline";
import { CALCULATOR_ID, InteractiveLeadMagnet } from "@/features/lead-funnel/InteractiveLeadMagnet";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, FUNNEL_PATH, funnelCopy[locale].meta);
}

export default async function LeakCalculatorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = funnelCopy[locale];
  const home = pages[locale].breadcrumbHome;

  return (
    <>
      <section id="top" className="on-dark relative isolate overflow-hidden bg-night pb-16 pt-28 text-white sm:pb-20 lg:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent_75%)]" />
        <div aria-hidden="true" className="absolute -right-40 top-0 -z-10 size-[40rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="container-x grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Breadcrumbs dark crumbs={[[home, `/${locale}`], [t.crumb, ""]]} />
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand">
              <span aria-hidden="true" className="h-px w-6 bg-brand" />
              {t.eyebrow}
            </p>
            <FunnelHeadline
              locale={locale}
              className="mt-5 max-w-[22ch] text-[clamp(2.3rem,5.2vw,4.3rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white"
            />
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-white/70 sm:text-xl sm:leading-relaxed">{t.sub}</p>
            {/* 3-part CTA, before the tool */}
            <p className="mt-9 font-medium">{t.pre.command}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a href={`#${CALCULATOR_ID}`} className={cn(buttonClasses("primary", "lg"), "group/btn")}>
                {t.start}
                <ArrowRight className="rotate-90 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
              </a>
              <span className="font-mono text-xs uppercase tracking-wider text-white/45">{t.timeNote}</span>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-white/60">
              {t.pre.next} <span className="text-white/85">{t.pre.why}</span>
            </p>
          </div>
          <div className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10 backdrop-blur sm:p-7">
            <h2 className="font-mono text-xs uppercase tracking-wider text-white/50">{t.learn.title}</h2>
            <ul className="mt-5 space-y-4">
              {t.learn.items.map((x) => (
                <li key={x} className="flex items-start gap-3 text-white/85">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-ink">
                    <Check className="size-3.5" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <InteractiveLeadMagnet locale={locale} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight">{t.faqTitle}</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {t.faq.map((f) => (
                <details key={f.q} className="faq group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-medium">
                    {f.q}
                    <span aria-hidden="true" className="faq-icon text-2xl leading-none text-brand-ink transition-transform duration-300">+</span>
                  </summary>
                  <p className="pt-3 text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbLd(locale, [[home, ""], [t.crumb, FUNNEL_PATH]])} />
    </>
  );
}
