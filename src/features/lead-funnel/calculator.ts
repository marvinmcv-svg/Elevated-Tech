/**
 * The leak calculator's math. Pure functions, shared by the browser (instant results)
 * and /api/funnel-capture (which recomputes everything so stored numbers can be trusted).
 */
import {
  AFTER_HOURS,
  BUDGETS,
  INDUSTRIES,
  MODEL,
  QUALIFY,
  REPLY_SPEEDS,
  ROLES,
  TIMELINES,
  WEBSITE_STATES,
  type AfterHours,
  type Budget,
  type Industry,
  type ReplySpeed,
  type Role,
  type Timeline,
  type WebsiteState,
} from "./funnel.config";

export type LeakInputs = {
  industry: Industry;
  inquiriesPerWeek: number;
  ticketBs: number;
  closeOutOf10: number;
  replySpeed: ReplySpeed;
  afterHours: AfterHours;
  website: WebsiteState;
  manualHoursPerWeek: number;
};

export type LeakKey = "reply" | "web" | "manual";
export type Leak = { key: LeakKey; monthlyBs: number };

export type LeakResult = {
  leaks: Leak[]; // biggest first, zero leaks removed
  monthlyBs: number;
  yearlyBs: number;
  dailyBs: number;
  weeklyBs: number;
  /** What inquiries bring in today, per month. */
  currentMonthlyBs: number;
  /** Same, with every leak closed. */
  solvedMonthlyBs: number;
  /** 0–100. 100 = nothing leaking. */
  score: number;
  /** Inquiries lost per month to slow / after-hours replies. */
  lostInquiriesPerMonth: number;
  /** Hours per month that go to repetitive work automation could take over. */
  recoverableHoursPerMonth: number;
};

export type Qualification = { role: Role; timeline: Timeline; budget: Budget };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const num = (v: unknown, min: number, max: number, fallback: number) => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v.replace(/[^\d.]/g, "")) : NaN;
  return Number.isFinite(n) ? clamp(n, min, max) : fallback;
};
const oneOf = <T extends string>(list: readonly T[], v: unknown, fallback: T): T =>
  typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : fallback;

/** Coerce untrusted input (form state or a request body) into valid, bounded inputs. */
export function sanitizeInputs(raw: Record<string, unknown>): LeakInputs {
  const L = MODEL.limits;
  return {
    industry: oneOf(INDUSTRIES, raw.industry, "other"),
    inquiriesPerWeek: Math.round(num(raw.inquiriesPerWeek, L.inquiriesPerWeek.min, L.inquiriesPerWeek.max, 20)),
    ticketBs: Math.round(num(raw.ticketBs, L.ticketBs.min, L.ticketBs.max, 500)),
    closeOutOf10: Math.round(num(raw.closeOutOf10, L.closeOutOf10.min, L.closeOutOf10.max, 3)),
    replySpeed: oneOf(REPLY_SPEEDS, raw.replySpeed, "hours"),
    afterHours: oneOf(AFTER_HOURS, raw.afterHours, "sometimes"),
    website: oneOf(WEBSITE_STATES, raw.website, "slow"),
    manualHoursPerWeek: Math.round(num(raw.manualHoursPerWeek, L.manualHoursPerWeek.min, L.manualHoursPerWeek.max, 10)),
  };
}

export function sanitizeQualification(raw: Record<string, unknown>): Qualification {
  return {
    role: oneOf(ROLES, raw.role, "other"),
    timeline: oneOf(TIMELINES, raw.timeline, "browsing"),
    budget: oneOf(BUDGETS, raw.budget, "unsure"),
  };
}

export function computeLeaks(i: LeakInputs): LeakResult {
  const M = MODEL;
  const inquiriesMonth = i.inquiriesPerWeek * M.weeksPerMonth;
  const closeRate = i.closeOutOf10 / 10;
  const valuePerInquiry = closeRate * i.ticketBs;

  const replyLossRate = Math.min(M.maxReplyLoss, M.replyLoss[i.replySpeed] + M.afterHoursLoss[i.afterHours]);
  const lostInquiries = inquiriesMonth * replyLossRate;
  const reply = lostInquiries * valuePerInquiry;
  const web = inquiriesMonth * M.websiteLoss[i.website] * valuePerInquiry;
  const recoverableHours = i.manualHoursPerWeek * M.weeksPerMonth * M.automationRecovery;
  const manual = recoverableHours * M.hourlyCostBs;

  const leaks = (
    [
      { key: "reply", monthlyBs: Math.round(reply) },
      { key: "web", monthlyBs: Math.round(web) },
      { key: "manual", monthlyBs: Math.round(manual) },
    ] satisfies Leak[]
  )
    .filter((l) => l.monthlyBs > 0)
    .sort((a, b) => b.monthlyBs - a.monthlyBs);

  const monthly = leaks.reduce((s, l) => s + l.monthlyBs, 0);
  const current = Math.round(inquiriesMonth * valuePerInquiry);

  // Health score: how much of the "fixable" range each factor uses up.
  const penalty =
    (replyLossRate / M.maxReplyLoss) * 45 +
    (M.websiteLoss[i.website] / M.websiteLoss.none) * 25 +
    (Math.min(i.manualHoursPerWeek, 30) / 30) * 30;

  return {
    leaks,
    monthlyBs: monthly,
    yearlyBs: monthly * 12,
    dailyBs: Math.round(monthly / 30),
    weeklyBs: Math.round(monthly / M.weeksPerMonth),
    currentMonthlyBs: current,
    solvedMonthlyBs: current + monthly,
    score: clamp(Math.round(100 - penalty), 0, 100),
    lostInquiriesPerMonth: Math.round(lostInquiries),
    recoverableHoursPerMonth: Math.round(recoverableHours),
  };
}

/** Budget + authority + urgency. Leads who don't pass get the self-serve path, not a sales call. */
export function isQualified(q: Qualification, result: LeakResult): boolean {
  const authority = QUALIFY.roles.includes(q.role);
  const urgency = QUALIFY.timelines.includes(q.timeline);
  const budget =
    QUALIFY.budgets.includes(q.budget) || (q.budget === "unsure" && result.monthlyBs >= QUALIFY.unsureBudgetMinMonthlyLeakBs);
  return authority && urgency && budget;
}
