"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { events, track } from "@/lib/analytics";
import { scrollToId } from "@/lib/lenis";
import { buttonClasses, cn } from "@/lib/ui";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { computeLeaks, isQualified, sanitizeInputs, type LeakResult } from "./calculator";
import { fill, formatBs, funnelCopy } from "./copy";
import {
  AFTER_HOURS,
  BUDGETS,
  HEADLINES,
  INDUSTRIES,
  MODEL,
  REPLY_SPEEDS,
  ROLES,
  TIMELINES,
  TYPICAL_TICKET,
  WEBSITE_STATES,
  type Industry,
} from "./funnel.config";
import { useHeadlineVariant } from "./headline";
import { DeltaResultsView } from "./DeltaResultsView";

type Answers = {
  industry: Industry | "";
  inquiriesPerWeek: string;
  ticketBs: string;
  closeOutOf10: number;
  replySpeed: string;
  afterHours: string;
  website: string;
  manualHoursPerWeek: string;
};
type Contact = { name: string; business: string; phone: string; role: string; timeline: string; budget: string; website: string };
type Phase = { kind: "step"; step: 0 | 1 | 2 } | { kind: "gate" } | { kind: "result"; qualified: boolean };

export const CALCULATOR_ID = "calculadora";
const digits = (s: string) => s.replace(/[^\d]/g, "");

/**
 * The leak calculator: 3 short steps → free headline number → qualification gate →
 * full breakdown with the Current vs Solved delta and the qualified / self-serve routing.
 */
export function InteractiveLeadMagnet({ locale }: { locale: Locale }) {
  const t = funnelCopy[locale];
  const q = t.q;
  const id = useId();
  const variant = useHeadlineVariant();
  const variantName = `h${variant + 1}-${HEADLINES.es[variant]?.formula ?? ""}`;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const [phase, setPhase] = useState<Phase>({ kind: "step", step: 0 });
  const [a, setA] = useState<Answers>({
    industry: "",
    inquiriesPerWeek: "",
    ticketBs: "",
    closeOutOf10: 3,
    replySpeed: "",
    afterHours: "",
    website: "",
    manualHoursPerWeek: "",
  });
  const [c, setC] = useState<Contact>({ name: "", business: "", phone: "", role: "", timeline: "", budget: "", website: "" });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [sending, setSending] = useState(false);

  const inputs = useMemo(
    () =>
      sanitizeInputs({
        ...a,
        ticketBs: a.ticketBs || (a.industry ? TYPICAL_TICKET[a.industry] : ""),
      }),
    [a],
  );
  const result: LeakResult = useMemo(() => computeLeaks(inputs), [inputs]);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track(events.funnelStart, { variant: variantName });
  };

  const setAnswer = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    markStarted();
    setA((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: false }));
  };
  const setContact = (k: keyof Contact) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setC((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: false }));
  };

  const goTo = (p: Phase) => {
    setPhase(p);
    setErrors({});
    requestAnimationFrame(() => {
      scrollToId(CALCULATOR_ID);
      headingRef.current?.focus({ preventScroll: true });
    });
  };

  const requiredFor: Record<0 | 1 | 2, (keyof Answers)[]> = {
    0: ["industry", "inquiriesPerWeek"],
    1: ["replySpeed", "afterHours", "website"],
    2: ["manualHoursPerWeek"],
  };

  function validate(keys: string[], values: Record<string, unknown>) {
    const errs: Record<string, boolean> = {};
    for (const k of keys) {
      const v = values[k];
      if (v === "" || v === undefined || (typeof v === "string" && !v.trim())) errs[k] = true;
    }
    setErrors(errs);
    const first = keys.find((k) => errs[k]);
    if (first) document.getElementById(`${id}-${first}`)?.focus();
    return !first;
  }

  function nextStep(e: React.FormEvent) {
    e.preventDefault();
    if (phase.kind !== "step") return;
    if (!validate(requiredFor[phase.step], a)) return;
    track(events.funnelStep, { step: phase.step + 1, variant: variantName });
    if (phase.step < 2) {
      goTo({ kind: "step", step: (phase.step + 1) as 1 | 2 });
    } else {
      track(events.funnelEstimate, { monthly_bs: result.monthlyBs, score: result.score, industry: inputs.industry, variant: variantName });
      goTo({ kind: "gate" });
    }
  }

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (!validate(["name", "business", "phone", "role", "timeline", "budget"], c)) return;
    setSending(true);
    const qualification = { role: c.role, timeline: c.timeline, budget: c.budget };
    let qualified = isQualified(
      { role: c.role as (typeof ROLES)[number], timeline: c.timeline as (typeof TIMELINES)[number], budget: c.budget as (typeof BUDGETS)[number] },
      result,
    );
    try {
      const res = await fetch("/api/funnel-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          contact: { name: c.name, business: c.business, phone: c.phone },
          qualification,
          inputs,
          website: c.website, // honeypot
          variant: variantName,
          locale,
          page: window.location.href,
        }),
      });
      const data = (await res.json().catch(() => null)) as { qualified?: boolean } | null;
      if (typeof data?.qualified === "boolean") qualified = data.qualified;
    } catch {
      /* never block the result on the network: the visitor already earned it */
    }
    track(events.funnelUnlock, { qualified, monthly_bs: result.monthlyBs, score: result.score, variant: variantName, ...qualification });
    setSending(false);
    goTo({ kind: "result", qualified });
  }

  /* ───────────── UI helpers ───────────── */

  const label = "mb-2 block text-[15px] font-medium text-ink";
  const help = "mt-1.5 block text-sm text-muted";
  const input = (err?: boolean) =>
    cn(
      "h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/70 focus:border-brand-ink focus:shadow-[0_0_0_4px_rgb(25_227_107/0.18)]",
      err ? "border-red-500" : "border-line",
    );
  const errText = (k: string) =>
    errors[k] ? (
      <span id={`${id}-${k}-err`} className="mt-1.5 block text-sm text-red-600">
        {t.required}
      </span>
    ) : null;

  function choice<K extends "industry" | "replySpeed" | "afterHours" | "website">({
    name,
    options,
    labels,
    legend,
    cols = "sm:grid-cols-2",
  }: {
    name: K;
    options: readonly string[];
    labels: Record<string, string>;
    legend: string;
    cols?: string;
  }) {
    return (
      <fieldset aria-describedby={errors[name] ? `${id}-${name}-err` : undefined}>
        <legend className={label}>{legend}</legend>
        <div className={cn("grid gap-2", cols)}>
          {options.map((o, i) => (
            <label
              key={o}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[15px] transition-[border-color,background-color,box-shadow] duration-200",
                "has-[:checked]:border-brand-ink has-[:checked]:bg-brand-50 has-[:checked]:shadow-[0_0_0_1px_var(--color-brand-ink)] has-[:focus-visible]:shadow-[0_0_0_4px_rgb(25_227_107/0.25)]",
                errors[name] ? "border-red-500" : "border-line hover:border-ink/30",
              )}
            >
              <input
                type="radio"
                name={`${id}-${name}`}
                id={i === 0 ? `${id}-${name}` : undefined}
                value={o}
                checked={a[name] === o}
                onChange={() => setAnswer(name, o as Answers[K])}
                className="size-4 shrink-0 accent-[var(--color-brand-ink)]"
              />
              <span className="text-ink">{labels[o]}</span>
            </label>
          ))}
        </div>
        {errText(name)}
      </fieldset>
    );
  }

  const numberField = ({
    k,
    labelText,
    helpText,
    placeholder,
    suffix,
  }: {
    k: "inquiriesPerWeek" | "ticketBs" | "manualHoursPerWeek";
    labelText: string;
    helpText?: string;
    placeholder: string;
    suffix?: string;
  }) => (
    <div>
      <label htmlFor={`${id}-${k}`} className={label}>
        {labelText}
      </label>
      <div className="relative">
        <input
          id={`${id}-${k}`}
          inputMode="numeric"
          autoComplete="off"
          aria-invalid={errors[k] || undefined}
          aria-describedby={cn(helpText && `${id}-${k}-help`, errors[k] && `${id}-${k}-err`) || undefined}
          placeholder={placeholder}
          value={a[k]}
          onChange={(e) => setAnswer(k, digits(e.target.value).slice(0, 9))}
          className={cn(input(errors[k]), suffix && "pr-16")}
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm text-muted">{suffix}</span>}
      </div>
      {helpText && (
        <span id={`${id}-${k}-help`} className={help}>
          {helpText}
        </span>
      )}
      {errText(k)}
    </div>
  );

  const select = ({ k, labelText, options, labels }: { k: "role" | "timeline" | "budget"; labelText: string; options: readonly string[]; labels: Record<string, string> }) => (
    <div>
      <label htmlFor={`${id}-${k}`} className={label}>
        {labelText}
      </label>
      <div className="relative">
        <select
          id={`${id}-${k}`}
          aria-invalid={errors[k] || undefined}
          aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
          value={c[k]}
          onChange={setContact(k)}
          className={cn(input(errors[k]), "appearance-none pr-10", !c[k] && "text-muted/70")}
        >
          <option value="" disabled>
            {t.gate.choose}
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {labels[o]}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      {errText(k)}
    </div>
  );

  /* ───────────── Render ───────────── */

  if (phase.kind === "result") {
    return (
      <div id={CALCULATOR_ID} className="scroll-mt-24">
        <h2 ref={headingRef} tabIndex={-1} className="sr-only">
          {t.result.eyebrow}
        </h2>
        <DeltaResultsView
          locale={locale}
          result={result}
          name={c.name.trim()}
          business={c.business.trim()}
          qualified={phase.qualified}
          variant={variantName}
          onRestart={() => goTo({ kind: "step", step: 0 })}
        />
      </div>
    );
  }

  const stepIndex = phase.kind === "step" ? phase.step : 3;
  const total = t.steps.length;

  return (
    <div id={CALCULATOR_ID} className="scroll-mt-24 rounded-[2rem] bg-white p-6 text-ink shadow-[0_40px_100px_-40px_rgb(4_57_28/0.45)] ring-1 ring-line sm:p-10">
      {/* Progress */}
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-wider text-brand-ink">
          {phase.kind === "step" ? fill(t.stepOf, { n: stepIndex + 1, total }) : t.teaser.eyebrow.replace(/[:.]$/, "")}
        </p>
        <ol className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className={cn("h-1.5 w-8 rounded-full transition-colors duration-500 sm:w-10", i <= stepIndex ? "bg-brand" : "bg-line")} />
          ))}
        </ol>
      </div>

      {phase.kind === "step" && (
        <form noValidate onSubmit={nextStep} className="mt-6">
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none sm:text-3xl">
            {t.steps[phase.step]}
          </h2>
          <div className="mt-7 grid gap-7">
            {phase.step === 0 && (
              <>
                {choice({ name: "industry", options: INDUSTRIES, labels: q.industries, legend: q.industry, cols: "grid-cols-2 lg:grid-cols-3" })}
                {numberField({ k: "inquiriesPerWeek", labelText: q.inquiries, helpText: q.inquiriesHelp, placeholder: "20" })}
                {numberField({ k: "ticketBs", labelText: q.ticket, helpText: q.ticketHelp, placeholder: String(a.industry ? TYPICAL_TICKET[a.industry] : 500), suffix: "Bs" })}
              </>
            )}
            {phase.step === 1 && (
              <>
                {choice({ name: "replySpeed", options: REPLY_SPEEDS, labels: q.replySpeeds, legend: q.replySpeed })}
                {choice({ name: "afterHours", options: AFTER_HOURS, labels: q.afterHoursOpts, legend: q.afterHours, cols: "sm:grid-cols-3" })}
                {choice({ name: "website", options: WEBSITE_STATES, labels: q.websiteOpts, legend: q.website, cols: "grid-cols-1" })}
              </>
            )}
            {phase.step === 2 && (
              <>
                <div>
                  <label htmlFor={`${id}-close`} className={label}>
                    {q.close}
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      id={`${id}-close`}
                      type="range"
                      min={MODEL.limits.closeOutOf10.min}
                      max={MODEL.limits.closeOutOf10.max}
                      value={a.closeOutOf10}
                      onChange={(e) => setAnswer("closeOutOf10", Number(e.target.value))}
                      aria-describedby={`${id}-close-help`}
                      className="h-2 flex-1 cursor-pointer accent-[var(--color-brand-ink)]"
                    />
                    <output htmlFor={`${id}-close`} className="w-16 text-right font-mono text-lg font-medium">
                      {a.closeOutOf10}/10
                    </output>
                  </div>
                  <span id={`${id}-close-help`} className={help}>
                    {q.closeHelp}
                  </span>
                </div>
                {numberField({ k: "manualHoursPerWeek", labelText: q.manual, helpText: q.manualHelp, placeholder: "10", suffix: "h" })}
              </>
            )}
          </div>
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
            {phase.step > 0 ? (
              <button type="button" onClick={() => goTo({ kind: "step", step: (phase.step - 1) as 0 | 1 })} className={cn(buttonClasses("ghost", "md"))}>
                <ArrowLeft />
                {t.back}
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className={cn(buttonClasses("primary", "lg"), "max-sm:w-full")}>
              {phase.step === 2 ? t.seeResult : t.next}
              <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </button>
          </div>
        </form>
      )}

      {phase.kind === "gate" && (
        <div className="mt-6">
          {/* Free value first: the headline number, before asking for anything */}
          <div className="on-dark relative overflow-hidden rounded-3xl bg-night p-6 text-white sm:p-8" aria-live="polite">
            <div aria-hidden="true" className="absolute -right-20 -top-20 size-72 rounded-full bg-brand/25 blur-[90px]" />
            <p className="relative text-white/70">{t.teaser.eyebrow}</p>
            <p className="relative mt-2 flex flex-wrap items-baseline gap-x-3 font-semibold tracking-[-0.04em]">
              <span className="text-[clamp(2.6rem,7vw,4.2rem)] leading-none text-brand">{formatBs(locale, result.monthlyBs)}</span>
              <span className="text-xl text-white/80">{t.teaser.perMonth}</span>
            </p>
            <p className="relative mt-3 text-white/70">{fill(t.teaser.perYear, { x: formatBs(locale, result.yearlyBs) })}</p>
            {/* Locked breakdown preview */}
            <ul aria-hidden="true" className="relative mt-6 space-y-3 blur-[5px] select-none">
              {result.leaks.map((l) => (
                <li key={l.key} className="flex items-center justify-between gap-4 rounded-xl bg-white/5 px-4 py-3 text-sm">
                  <span>{t.result.leaks[l.key].name}</span>
                  <span className="font-mono">Bs ●●●●</span>
                </li>
              ))}
            </ul>
            <p className="relative mt-4 text-sm font-medium text-white">{t.teaser.locked}</p>
          </div>

          <form noValidate onSubmit={unlock} className="mt-8">
            <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
              {t.gate.title}
            </h2>
            <p className="mt-2 text-ink-soft">
              <strong className="font-medium text-ink">{t.gate.command}</strong> {t.gate.next} {t.gate.why}
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-name`} className={label}>
                  {t.gate.name}
                </label>
                <input id={`${id}-name`} autoComplete="name" maxLength={120} aria-invalid={errors.name || undefined} aria-describedby={errors.name ? `${id}-name-err` : undefined} placeholder={t.gate.namePh} value={c.name} onChange={setContact("name")} className={input(errors.name)} />
                {errText("name")}
              </div>
              <div>
                <label htmlFor={`${id}-business`} className={label}>
                  {t.gate.business}
                </label>
                <input id={`${id}-business`} autoComplete="organization" maxLength={120} aria-invalid={errors.business || undefined} aria-describedby={errors.business ? `${id}-business-err` : undefined} placeholder={t.gate.businessPh} value={c.business} onChange={setContact("business")} className={input(errors.business)} />
                {errText("business")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-phone`} className={label}>
                  {t.gate.phone}
                </label>
                <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} aria-invalid={errors.phone || undefined} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} placeholder={t.gate.phonePh} value={c.phone} onChange={setContact("phone")} className={input(errors.phone)} />
                {errText("phone")}
              </div>
              {select({ k: "role", labelText: t.gate.role, options: ROLES, labels: t.gate.roles })}
              {select({ k: "timeline", labelText: t.gate.timeline, options: TIMELINES, labels: t.gate.timelines })}
              <div className="sm:col-span-2">
                {select({ k: "budget", labelText: t.gate.budget, options: BUDGETS, labels: t.gate.budgets })}
              </div>
            </div>
            {/* Honeypot: hidden from people, bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" name="website" value={c.website} onChange={setContact("website")} />
              </label>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => goTo({ kind: "step", step: 2 })} className={buttonClasses("ghost", "md")}>
                <ArrowLeft />
                {t.back}
              </button>
              <button type="submit" disabled={sending} className={cn(buttonClasses("primary", "lg"), "max-sm:w-full")}>
                {sending ? t.gate.sending : t.gate.submit}
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-muted">{t.gate.privacy}</p>
          </form>
        </div>
      )}
    </div>
  );
}
