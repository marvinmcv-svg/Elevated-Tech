import type { Dictionary } from "@/content";
import { site } from "@/lib/site";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { LeadForm } from "@/components/lead/LeadForm";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Pin, WhatsApp } from "@/components/ui/Icons";
import { ShapeField } from "@/components/motion/Shapes";
import { cn } from "@/lib/ui";

/** `page` (breadcrumbs) turns the section into the top of the Contact page (h1, room for the header). */
export function Contact({ copy, page }: { copy: Dictionary["contact"]; page?: React.ReactNode }) {
  return (
    <section id="contacto" className={cn("on-dark relative isolate overflow-hidden bg-[#5b3df5] pb-24 text-white sm:pb-32", page ? "pt-28 lg:pt-36" : "pt-24 sm:pt-32")}>
      <ShapeField a="#6f54ff" b="#ffd21f" c="#ff4f9a" />
      <div className="container-x grid items-start gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          {page}
          <Eyebrow dark>{copy.eyebrow}</Eyebrow>
          <SplitText
            as={page ? "h1" : "h2"}
            text={copy.title}
            className="mt-5 text-balance text-[clamp(2.6rem,6.4vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          />
          <p data-reveal className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">{copy.body}</p>
          <div data-reveal className="mt-10 flex flex-col gap-4 text-white/80">
            <p className="text-sm text-white/85">{copy.direct}</p>
            <WhatsAppLink
              location="contact-direct"
              className="group inline-flex w-fit items-center gap-3 text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#ffe14d]"
            >
              <span className="grid size-12 place-items-center rounded-full bg-brand text-ink transition-transform duration-500 group-hover:rotate-12">
                <WhatsApp />
              </span>
              {site.whatsapp.display}
            </WhatsAppLink>
            <p className="inline-flex items-center gap-2 text-sm text-white/85">
              <Pin /> {site.locality}, {site.country}
            </p>
          </div>
        </div>
        <div data-reveal className="rounded-[2rem] bg-white p-6 text-ink shadow-[0_50px_100px_-40px_rgb(7_16_11/0.7)] sm:p-9">
          <h3 className="text-2xl font-semibold tracking-tight">{copy.form.title}</h3>
          <p className="mt-1 text-ink-soft">{copy.form.subtitle}</p>
          <LeadForm copy={copy} location="contact-section" className="mt-7" />
        </div>
      </div>
    </section>
  );
}
