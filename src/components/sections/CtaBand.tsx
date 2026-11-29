import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/content";
import { LeadButton } from "@/components/ui/LeadButton";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WhatsApp } from "@/components/ui/Icons";
import { buttonClasses } from "@/lib/ui";
import { LeadMagnetTrigger } from "@/features/lead-funnel/LeadMagnetTrigger";

/**
 * Green closing call-to-action used at the bottom of inner pages and service pages:
 * a living gradient, a dot field and El Camba (the receptionist outfit) floating on the right
 * with notification chips orbiting him. All decoration is CSS and runs only while on screen.
 */
export function CtaBand({
  locale,
  title,
  body,
  primary,
  location,
  need,
  waMessage,
  whatsappLabel = "WhatsApp",
  className = "bg-white pb-24 sm:pb-32",
}: {
  locale: Locale;
  title: string;
  body: string;
  primary: string;
  location: string;
  need?: string;
  waMessage?: string;
  whatsappLabel?: string;
  className?: string;
}) {
  const wa = waMessage ?? getDictionary(locale).contact.message.greeting;
  return (
    <section className={className}>
      <div className="container-x">
        <div data-reveal data-inview className="fx-zone cta-band relative isolate overflow-hidden rounded-[2rem] px-7 py-14 text-ink sm:px-14 sm:py-20">
          {/* living background */}
          <div aria-hidden="true" className="fx-drift absolute -right-24 -top-32 -z-10 size-[28rem] rounded-full bg-white/45 blur-3xl" />
          <div aria-hidden="true" className="fx-drift-rev absolute -bottom-40 left-1/4 -z-10 size-[26rem] rounded-full bg-[rgb(45_212_191/0.55)] blur-3xl" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(10_15_12/0.16)_1px,transparent_1.5px)] bg-[length:18px_18px] [mask-image:radial-gradient(ellipse_60%_80%_at_85%_50%,black,transparent_70%)]" />
          <div aria-hidden="true" className="fx-sweep absolute inset-0 -z-10 bg-[linear-gradient(100deg,transparent_30%,rgb(255_255_255/0.28)_45%,transparent_60%)] bg-[length:250%_100%] bg-no-repeat" />

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="relative max-w-3xl">
              <h2 className="text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{title}</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{body}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <LeadButton location={location} need={need} variant="dark" size="lg">{primary}</LeadButton>
                <WhatsAppLink location={location} message={wa} className={buttonClasses("light", "lg")}>
                  <WhatsApp className="size-5 text-[#25D366]" />
                  {whatsappLabel}
                </WhatsAppLink>
              </div>
              <LeadMagnetTrigger locale={locale} location={`cta-band:${location}`} variant="inline" className="mt-6" />
            </div>

            {/* El Camba with orbiting chips (desktop) */}
            <div aria-hidden="true" className="relative -my-10 hidden size-[19rem] lg:block xl:size-[21rem]">
              <span className="fx-ring absolute inset-6 rounded-full border-2 border-ink/10" />
              <span className="fx-ring absolute inset-6 rounded-full border-2 border-ink/10 [animation-delay:1.3s]" />
              <span className="absolute inset-14 rounded-full bg-white/35 blur-2xl" />
              <div className="fx-float absolute inset-0">
                <Image src="/robot/el-camba-1.webp" alt="" fill sizes="340px" className="object-contain drop-shadow-[0_30px_30px_rgb(4_86_42/0.35)]" />
              </div>
              <span className="fx-chip absolute left-0 top-10 grid size-12 place-items-center rounded-2xl bg-white shadow-[0_16px_30px_-12px_rgb(7_16_11/0.45)]" style={{ "--d": "0s" } as React.CSSProperties}>
                <WhatsApp className="size-6 text-[#25D366]" />
                <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-[#ff4d6d] font-mono text-[10px] font-bold text-white">3</span>
              </span>
              <span className="fx-chip absolute right-0 top-24 flex h-11 items-end gap-1 rounded-2xl bg-ink px-3 pb-2.5 shadow-[0_16px_30px_-12px_rgb(7_16_11/0.5)]" style={{ "--d": "1.2s" } as React.CSSProperties}>
                {[8, 13, 10, 18, 22].map((h, i) => (
                  <span key={i} className="sv-bar w-1.5 origin-bottom rounded-sm bg-brand" style={{ height: h, animationDelay: `${i * 120}ms` }} />
                ))}
              </span>
              <span className="fx-chip absolute bottom-12 left-4 grid size-11 place-items-center rounded-full bg-ink text-brand shadow-[0_16px_30px_-12px_rgb(7_16_11/0.5)]" style={{ "--d": "2.4s" } as React.CSSProperties}>
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
