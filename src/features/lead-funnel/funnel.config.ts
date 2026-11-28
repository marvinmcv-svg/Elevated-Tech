import type { Locale } from "@/lib/i18n";

/**
 * Lead funnel: "¿Cuánta plata pierde tu negocio cada mes?" (the leak calculator).
 *
 * Everything you might want to tune without touching components lives here:
 * headline variants (split testing), the calculator's assumptions, the qualification
 * thresholds and where each lead is routed.
 *
 * The funnel is a "reveal a problem" lead magnet: it shows the visitor how much their slow
 * replies, missing/slow website and manual work cost them each month, and WHERE the money
 * goes, but never HOW to fix it. The fix is the core offer (website, AI receptionist,
 * automation), delivered in the free 20-minute leak review.
 */

/** Route of the calculator page, locale-less (slugs are shared between languages). */
export const FUNNEL_PATH = "/diagnostico";

/* ───────────────────────── Headlines (split testing) ───────────────────────── */

/**
 * Five Hormozi-style headlines per language. `ACTIVE_HEADLINE` is the default (the winner).
 * Any other variant can be previewed or split-tested with `?h=1` … `?h=5` on the page URL;
 * the variant shown is sent with every analytics event and every lead.
 */
export const HEADLINES: Record<Locale, { formula: string; title: string }[]> = {
  es: [
    { formula: "number-outcome-time", title: "3 fugas que se comen la plata de tu negocio, encontradas en 60 segundos." },
    { formula: "how-to-without", title: "Cómo saber cuántos clientes pierdes por WhatsApp sin contratar a nadie (aunque no sepas nada de tecnología)." },
    { formula: "adjective-tool", title: "El diagnóstico flojo de 60 segundos que te muestra por dónde se va tu plata." },
    { formula: "mistakes", title: "4 errores en WhatsApp y en tu web que hacen que tus clientes le compren a otro." },
    { formula: "delta", title: "¿Cuánta plata pierde tu negocio cada mes? Calcúlalo gratis en 60 segundos." },
  ],
  en: [
    { formula: "number-outcome-time", title: "3 leaks eating your business's money, found in 60 seconds." },
    { formula: "how-to-without", title: "How to see how many customers you lose on WhatsApp without hiring anyone (even if you're not a tech person)." },
    { formula: "adjective-tool", title: "The lazy 60-second check that shows where your money is going." },
    { formula: "mistakes", title: "4 WhatsApp and website mistakes that make your customers buy from someone else." },
    { formula: "delta", title: "How much money is your business losing every month? Find out free in 60 seconds." },
  ],
};
/** Index into HEADLINES (0-based). #5, the delta hook, is the winner. */
export const ACTIVE_HEADLINE = 4;

/* ───────────────────────── Calculator inputs ───────────────────────── */

export const INDUSTRIES = ["restaurant", "school", "clinic", "store", "services", "other"] as const;
export type Industry = (typeof INDUSTRIES)[number];

/** Typical value of one new sale in Bs, used as the placeholder and the default. */
export const TYPICAL_TICKET: Record<Industry, number> = {
  restaurant: 150,
  school: 9000, // a new family ≈ one year of tuition
  clinic: 350,
  store: 250,
  services: 1500,
  other: 500,
};

export const REPLY_SPEEDS = ["instant", "hour", "hours", "nextDay"] as const;
export type ReplySpeed = (typeof REPLY_SPEEDS)[number];

export const AFTER_HOURS = ["always", "sometimes", "never"] as const;
export type AfterHours = (typeof AFTER_HOURS)[number];

export const WEBSITE_STATES = ["good", "slow", "none"] as const;
export type WebsiteState = (typeof WEBSITE_STATES)[number];

/* ───────────────────────── Calculator model ───────────────────────── */

/**
 * Deliberately conservative assumptions. They are shown to the visitor under
 * "¿Cómo lo calculamos?", so keep that copy in sync if you change them.
 *
 * Sources:
 * - Reply speed: Oldroyd / InsideSales lead-response study (odds of qualifying a lead are
 *   21× higher at 5 min than at 30 min) and HBR "The Short Life of Online Sales Leads" (2011).
 *   We only assume a 10–40% loss, far below what those studies imply.
 * - Hourly cost: Bolivia's 2026 minimum wage is Bs 3,300/month (D.S. 5516, R.M. 088/26).
 *   Bs 3,300 ÷ 176 h ≈ Bs 18.75/h, plus employer contributions and bonuses ≈ Bs 25/h.
 */
export const MODEL = {
  weeksPerMonth: 4.3,
  hourlyCostBs: 25,
  /** Share of repetitive hours that automation realistically gives back. */
  automationRecovery: 0.6,
  /** Share of inquiries lost because of how fast you reply. */
  replyLoss: { instant: 0, hour: 0.1, hours: 0.25, nextDay: 0.4 } satisfies Record<ReplySpeed, number>,
  /** Extra share lost to messages that arrive at night or on weekends and wait. */
  afterHoursLoss: { always: 0, sometimes: 0.05, never: 0.12 } satisfies Record<AfterHours, number>,
  /** Extra inquiries you never get because people can't find you, or leave a slow site. */
  websiteLoss: { good: 0, slow: 0.07, none: 0.12 } satisfies Record<WebsiteState, number>,
  /** Never claim more than half of inquiries are lost, whatever the answers. */
  maxReplyLoss: 0.45,
  limits: {
    inquiriesPerWeek: { min: 1, max: 5000 },
    ticketBs: { min: 1, max: 1_000_000 },
    closeOutOf10: { min: 1, max: 10 },
    manualHoursPerWeek: { min: 0, max: 200 },
  },
} as const;

/* ───────────────────────── Qualification gate ───────────────────────── */

export const ROLES = ["owner", "manager", "employee", "other"] as const;
export type Role = (typeof ROLES)[number];

export const TIMELINES = ["now", "soon", "later", "browsing"] as const;
export type Timeline = (typeof TIMELINES)[number];

/** Budget ranges in Bs. Only used to qualify: there are still no prices on the site. */
export const BUDGETS = ["lt3k", "3to10k", "10to30k", "gt30k", "unsure"] as const;
export type Budget = (typeof BUDGETS)[number];

export const QUALIFY = {
  /** Has authority to say yes. */
  roles: ["owner", "manager"] as Role[],
  /** Wants it fixed in the next 3 months. */
  timelines: ["now", "soon"] as Timeline[],
  /** Can fund a real project. */
  budgets: ["3to10k", "10to30k", "gt30k"] as Budget[],
  /** "Not sure" on budget still qualifies when the leak is big enough to pay for the fix. */
  unsureBudgetMinMonthlyLeakBs: 5000,
} as const;

/* ───────────────────────── Routing & urgency ───────────────────────── */

export const ROUTING = {
  /** Qualified leads: priority bridge → WhatsApp with the diagnosis pre-written. */
  qualified: "whatsapp-priority-review",
  /** Unqualified leads: free self-serve fixes on the page + webhook nurture (status: "nurture"). */
  unqualified: "self-serve-nurture",
} as const;

/**
 * Real capacity line shown under the qualified CTA, e.g. "Solo tomamos 4 proyectos nuevos por mes."
 * TODO(launch): only set this if it is true. Leave null to show the computed cost of waiting instead.
 */
export const CAPACITY_NOTE: Record<Locale, string | null> = { es: null, en: null };

/** Exit-intent / scroll card: how long to stay quiet after it is dismissed or used. */
export const POPUP = {
  snoozeDays: 7,
  /** Minimum time on the page before it may show. */
  minSecondsOnPage: 12,
  /** Mobile has no exit intent: show after scrolling this share of the page. */
  scrollShare: 0.6,
  storageKey: "et_leak_popup",
} as const;
