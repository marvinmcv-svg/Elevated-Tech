import Image from "next/image";
import type { Dictionary } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/content/pages";
import { supportDetails } from "@/content/media";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TodoBadge } from "@/components/ui/Placeholder";
import { AskElias } from "@/components/ui/AskElias";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Plus, WhatsApp } from "@/components/ui/Icons";
import { buttonClasses, cn } from "@/lib/ui";

type FaqItem = { q: string; a: string; todo?: string };

/** Home / contact FAQ. */
export function Faq({ copy, locale }: { copy: Dictionary["faq"]; locale: Locale }) {
  return <FaqSection id="faq" eyebrow={copy.eyebrow} title={copy.title} items={copy.items} locale={locale} />;
}

/**
 * FAQ layout shared by every page: header and an "ask us" card on the left (sticky on desktop),
 * numbered questions on the right with a glowing open state.
 */
export function FaqSection({
  id,
  eyebrow,
  title,
  items,
  locale,
  className = "py-24 sm:py-32",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  items: FaqItem[];
  locale: Locale;
  className?: string;
}) {
  const a = pages[locale].faqAside;
  return (
    <section id={id} className={cn("relative isolate overflow-hidden bg-white", className)}>
      <div aria-hidden="true" className="absolute -left-40 top-1/3 -z-10 size-[34rem] rounded-full bg-brand/10 blur-[110px]" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[26rem] rounded-full bg-[rgb(45_212_191/0.10)] blur-[100px]" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader eyebrow={eyebrow} title={title} />

          {/* Ask-us card: a short animated exchange with El-IAs */}
          <div data-reveal data-inview className="fx-zone relative mt-10 overflow-hidden rounded-[1.75rem] bg-night p-6 text-white shadow-[0_40px_80px_-40px_rgb(4_57_28/0.7)] sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 bg-grid-dark opacity-70 [mask-image:radial-gradient(ellipse_80%_80%_at_80%_0%,black,transparent_75%)]" />
            <div aria-hidden="true" className="fx-drift absolute -right-16 -top-20 size-60 rounded-full bg-brand/30 blur-3xl" />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand">{a.label}</p>
              <p className="mt-2 max-w-sm text-xl font-semibold leading-snug tracking-tight">{a.title}</p>

              <div aria-hidden="true" className="mt-6 space-y-2.5 text-[14px]">
                <div className="fx-bubble ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 font-medium text-ink" style={{ "--d": "0s" } as React.CSSProperties}>
                  {a.question}
                </div>
                <div className="flex items-end gap-2.5">
                  <Image src="/robot/elias-avatar.webp" alt="" width={32} height={32} className="size-8 shrink-0 rounded-full bg-white/10" />
                  <div className="relative min-h-10 max-w-[85%]">
                    <div className="fx-typing absolute left-0 top-0 flex h-10 items-center gap-1 rounded-2xl rounded-bl-md bg-white/10 px-4">
                      <span className="sv-dot" />
                      <span className="sv-dot [animation-delay:.15s]" />
                      <span className="sv-dot [animation-delay:.3s]" />
                    </div>
                    <div className="fx-bubble rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5 leading-relaxed text-white/85 ring-1 ring-inset ring-white/10" style={{ "--d": "1.6s" } as React.CSSProperties}>
                      {a.answer}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <AskElias className={buttonClasses("primary", "md")}>{a.askElias}</AskElias>
                <WhatsAppLink location="faq-aside" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white/[0.06] px-6 text-[15px] font-medium tracking-tight text-white ring-1 ring-inset ring-white/15 transition-[background-color,box-shadow] duration-300 hover:bg-white/10 hover:ring-white/40">
                  <WhatsApp className="size-5 text-[#25D366]" />
                  {a.whatsapp}
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-line">
          {items.map((item, i) => (
            <details key={item.q} data-reveal className="faq group relative border-b border-line" open={i === 0}>
              <span aria-hidden="true" className="faq-bar absolute -left-4 top-5 bottom-5 w-[3px] rounded-full bg-gradient-to-b from-brand to-brand-ink sm:-left-6" />
              <summary className="flex cursor-pointer items-center gap-4 py-6 text-left text-lg font-medium text-ink transition-colors hover:text-brand-ink sm:gap-5 sm:text-xl">
                <span aria-hidden="true" className="faq-num w-7 shrink-0 font-mono text-xs tracking-[0.1em] text-muted transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{item.q}</span>
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-[transform,background-color,box-shadow] duration-500 group-hover:bg-brand-100 group-open:bg-brand group-open:shadow-[0_8px_24px_-6px_rgb(25_227_107/0.8)]">
                  <Plus className="size-4" />
                </span>
              </summary>
              <div className="pb-7 pl-11 pr-12 text-[16px] leading-relaxed text-ink-soft sm:pl-12">
                <p>{item.a}</p>
                {item.todo && (supportDetails ? <p className="mt-3">{supportDetails[locale]}</p> : <TodoBadge label={item.todo} className="mt-3" />)}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
