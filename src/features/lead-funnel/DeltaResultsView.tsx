"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { events, track } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/whatsapp";
import { buttonClasses, cn } from "@/lib/ui";
import { ArrowRight, Check, WhatsApp } from "@/components/ui/Icons";
import type { LeakResult } from "./calculator";
import { fill, formatBs, funnelCopy } from "./copy";
import { CAPACITY_NOTE } from "./funnel.config";

/**
 * The payoff: health score, Current vs Solved delta, ranked leaks (the WHERE, never the HOW),
 * then the route: qualified → priority review on WhatsApp, unqualified → free self-serve fixes.
 */
export function DeltaResultsView({
  locale,
  result,
  name,
  business,
  qualified,
  variant,
  onRestart,
}: {
  locale: Locale;
  result: LeakResult;
  name: string;
  business: string;
  qualified: boolean;
  variant: string;
  onRestart: () => void;
}) {
  const t = funnelCopy[locale];
  const r = t.result;
  const bs = (n: number) => formatBs(locale, n);
  const top = result.leaks[0];
  const maxLeak = top?.monthlyBs || 1;
  const solvedWidth = 100;
  const currentWidth = result.solvedMonthlyBs ? Math.max(4, (result.currentMonthlyBs / result.solvedMonthlyBs) * 100) : 100;
  const scoreColor = result.score >= 70 ? "text-brand" : result.score >= 40 ? "text-[#f5b400]" : "text-[#ff6b5b]";

  const message = [
    fill(t.priority.whatsappIntro, { name, business }),
    fill(t.priority.whatsappLeaks, { total: bs(result.monthlyBs), top: top ? r.leaks[top.key].name : "-" }),
    `${r.score}: ${result.score}/100.`,
    t.priority.whatsappClose,
  ].join("\n");

  return (
    <div className="grid gap-6">
      {/* Diagnosis */}
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-10">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_70%_70%_at_85%_10%,black,transparent_75%)]" />
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-brand/25 blur-[100px]" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">{r.eyebrow}</p>
          <h3 className="mt-4 max-w-[26ch] text-balance text-[clamp(1.7rem,3.6vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {fill(r.title, { name, business })}
          </h3>

          <div className="mt-8 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
            {/* Score */}
            <div className="flex items-center gap-5 rounded-3xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10">
              <div className="relative grid size-24 shrink-0 place-items-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${(result.score / 100) * 97.4} 97.4`}
                    className={scoreColor}
                  />
                </svg>
                <span className="text-2xl font-semibold tracking-tight">{result.score}</span>
              </div>
              <div>
                <p className="font-medium">{r.score}</p>
                <p className="text-sm text-white/55">{r.scoreHelp}</p>
              </div>
            </div>

            {/* Delta */}
            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-white/70">{r.today}</span>
                  <span className="whitespace-nowrap font-mono">{bs(result.currentMonthlyBs)}{r.perMonth}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-white/45" style={{ width: `${currentWidth}%` }} />
                </div>
              </div>
              <div>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-white/70">{r.solved}</span>
                  <span className="whitespace-nowrap font-mono text-brand">{bs(result.solvedMonthlyBs)}{r.perMonth}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${solvedWidth}%` }} />
                </div>
              </div>
              <p className="flex flex-wrap items-baseline gap-x-3 border-t border-white/10 pt-4">
                <span className="text-white/70">{r.delta}</span>
                <span className="text-3xl font-semibold tracking-tight text-brand">+{bs(result.monthlyBs)}</span>
                <span className="text-white/70">{r.perMonth}</span>
              </p>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            <li className="rounded-full bg-[#ff6b5b]/15 px-3.5 py-1.5 font-medium text-[#ffb3aa]">{fill(r.perDay, { x: bs(result.dailyBs) })}</li>
            <li className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-white/80">{fill(r.perYear, { x: bs(result.yearlyBs) })}</li>
          </ul>
        </div>
      </div>

      {/* Leaks, biggest first */}
      <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight">{r.leaksTitle}</h3>
        <ol className="mt-6 grid gap-4">
          {result.leaks.map((l, i) => {
            const c = r.leaks[l.key];
            return (
              <li key={l.key} className={cn("rounded-3xl p-5 ring-1 ring-inset sm:p-6", i === 0 ? "bg-brand-50 ring-brand-ink/30" : "bg-mist ring-line")}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    {i === 0 && <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-brand-ink">{r.biggest}</p>}
                    <h4 className="text-lg font-semibold">{c.name}</h4>
                  </div>
                  <p className="font-mono text-lg font-medium">
                    {bs(l.monthlyBs)}
                    <span className="text-sm text-muted">{r.perMonth}</span>
                  </p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white ring-1 ring-inset ring-line">
                  <div className={cn("h-full rounded-full", i === 0 ? "bg-brand-ink" : "bg-ink/40")} style={{ width: `${Math.max(4, (l.monthlyBs / maxLeak) * 100)}%` }} />
                </div>
                <p className="mt-4 text-ink-soft">{c.what}</p>
                {l.key === "reply" && <p className="mt-2 text-sm font-medium text-ink">{fill(r.lostInquiries, { x: result.lostInquiriesPerMonth })}</p>}
                {l.key === "manual" && <p className="mt-2 text-sm font-medium text-ink">{fill(r.hours, { x: result.recoverableHoursPerMonth })}</p>}
                <p className="mt-2 text-sm text-[#b4372a]">{c.worse}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-muted ring-1 ring-inset ring-line">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  {r.fixLocked}
                </p>
              </li>
            );
          })}
        </ol>

        <details className="faq group mt-6 rounded-2xl bg-mist px-5 py-4">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
            {r.howTitle}
            <span aria-hidden="true" className="faq-icon text-xl leading-none transition-transform duration-300">+</span>
          </summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-ink-soft">
            {r.how.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </details>
      </div>

      {/* Routing */}
      {qualified ? (
        <div data-route="qualified" className="relative overflow-hidden rounded-[2rem] bg-brand p-6 text-ink sm:p-10">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-white/30 blur-3xl" />
          <div className="relative">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink/70">{t.priority.eyebrow}</p>
            <h3 className="mt-3 max-w-[22ch] text-balance text-[clamp(1.8rem,3.8vw,2.8rem)] font-semibold leading-[1.03] tracking-[-0.035em]">{t.priority.title}</h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">{t.priority.body}</p>
            <ul className="mt-6 grid gap-2.5">
              {t.priority.includes.map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-brand">
                    <Check className="size-3.5" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            {/* 3-part CTA: command, next action, reason to act now */}
            <p className="mt-8 font-semibold">{t.priority.command}</p>
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                track(events.funnelBridgeClick, { route: "qualified", variant, monthly_bs: result.monthlyBs });
                track(events.whatsappClick, { location: "funnel:priority" });
              }}
              className={cn(buttonClasses("dark", "lg"), "mt-4 max-sm:w-full")}
            >
              <WhatsApp className="size-5 text-brand" />
              {t.priority.cta}
            </a>
            <p className="mt-4 max-w-2xl text-ink/75">{t.priority.next}</p>
            <p className="mt-2 font-medium">
              {CAPACITY_NOTE[locale] ?? fill(t.priority.why, { x: bs(result.weeklyBs) })}
            </p>
          </div>
        </div>
      ) : (
        <div data-route="self-serve" className="rounded-[2rem] bg-mist p-6 ring-1 ring-line sm:p-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand-ink">{t.selfServe.eyebrow}</p>
          <h3 className="mt-3 max-w-[24ch] text-balance text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{t.selfServe.title}</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{t.selfServe.body}</p>
          <ol className="mt-7 grid gap-4 lg:grid-cols-3">
            {t.selfServe.tips.map((tip, i) => (
              <li key={tip.title} className="rounded-3xl bg-white p-5 ring-1 ring-inset ring-line">
                <span className="font-mono text-xs text-brand-ink">{String(i + 1).padStart(2, "0")}</span>
                <h4 className="mt-2 font-semibold">{tip.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{tip.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">{t.selfServe.nurture}</p>
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-semibold">{t.selfServe.command}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(fill(t.priority.whatsappIntro, { name, business }) + "\n" + fill(t.priority.whatsappLeaks, { total: bs(result.monthlyBs), top: top ? r.leaks[top.key].name : "-" }))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  track(events.funnelBridgeClick, { route: "self-serve", variant, monthly_bs: result.monthlyBs });
                  track(events.whatsappClick, { location: "funnel:self-serve" });
                }}
                className={buttonClasses("ghost", "lg")}
              >
                <WhatsApp className="size-5 text-[#25D366]" />
                {t.selfServe.cta}
              </a>
              <Link href={`/${locale}/proyectos`} className={cn(buttonClasses("ghost", "lg"), "group/btn")}>
                {t.selfServe.browse}
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              {t.selfServe.next} {fill(t.selfServe.why, { x: bs(result.weeklyBs) })}
            </p>
          </div>
        </div>
      )}

      <button type="button" onClick={onRestart} className="justify-self-start text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink">
        {r.restart}
      </button>
    </div>
  );
}
