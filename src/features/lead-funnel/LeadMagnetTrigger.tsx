"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { events, track } from "@/lib/analytics";
import { buttonClasses, cn } from "@/lib/ui";
import { ArrowRight } from "@/components/ui/Icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { funnelCopy } from "./copy";
import { FUNNEL_PATH } from "./funnel.config";

/**
 * Entry points into the leak calculator, styled with the site's tokens.
 * - "band":   full section with the 3-part CTA and an example result (home page)
 * - "inline": one line under an existing CTA, for visitors not ready to talk yet
 * - "link":   a bare text link (hero, footer…), pass your own children/className
 */
export function LeadMagnetTrigger({
  locale,
  location,
  variant = "band",
  dark = false,
  className,
  children,
  onClick,
}: {
  locale: Locale;
  location: string;
  variant?: "band" | "inline" | "link";
  dark?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  const t = funnelCopy[locale].trigger;
  const href = `/${locale}${FUNNEL_PATH}`;
  const click = () => {
    onClick?.();
    track(events.funnelTriggerClick, { location });
  };

  if (variant === "link") {
    return (
      <Link href={href} onClick={click} className={className}>
        {children ?? t.cta}
      </Link>
    );
  }

  if (variant === "inline") {
    return (
      <p className={cn("text-[15px]", dark ? "text-white/65" : "text-ink/70", className)}>
        {t.inlineLead}{" "}
        <Link
          href={href}
          onClick={click}
          className={cn("group inline-flex items-center gap-1 font-semibold underline underline-offset-4", dark ? "text-brand" : "text-ink")}
        >
          {t.inlineLink}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </p>
    );
  }

  return (
    <section className={cn("relative bg-white py-20 sm:py-24", className)} aria-labelledby={`funnel-band-${location}`}>
      <div className="container-x">
        <div data-reveal className="on-dark relative overflow-hidden rounded-[2rem] bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_70%_at_80%_20%,black,transparent_75%)]" />
          <div aria-hidden="true" className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-brand/25 blur-[110px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand">
                <span aria-hidden="true" className="h-px w-6 bg-brand" />
                {t.eyebrow}
              </p>
              <h2 id={`funnel-band-${location}`} className="mt-5 max-w-[18ch] text-balance text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {t.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{t.body}</p>
              {/* 3-part CTA: command, next action, reason to act now */}
              <p className="mt-7 font-medium text-white">{t.command}</p>
              <div className="mt-4">
                <Magnetic>
                  <Link href={href} onClick={click} className={cn(buttonClasses("primary", "lg"), "group/btn")}>
                    {t.cta}
                    <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </Link>
                </Magnetic>
              </div>
              <p className="mt-4 text-sm text-white/60">
                {t.next} <span className="text-white/85">{t.why}</span>
              </p>
            </div>

            {/* Example result: shows what they'll get, without giving their number away */}
            <div aria-label={t.sample} role="img" className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-inset ring-white/10 backdrop-blur sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">{t.sample}</p>
              <ul className="mt-5 space-y-4" aria-hidden="true">
                {t.sampleRows.map(([label, value], i) => (
                  <li key={label}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="text-white/75">{label}</span>
                      <span className="font-mono text-white">{value}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-brand" style={{ width: `${[100, 22, 18][i] ?? 15}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-5" aria-hidden="true">
                <span className="text-sm text-white/60">Total</span>
                <span className="text-2xl font-semibold tracking-tight text-brand">{t.sampleTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
