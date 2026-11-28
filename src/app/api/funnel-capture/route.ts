import { NextResponse } from "next/server";
import { computeLeaks, isQualified, sanitizeInputs, sanitizeQualification } from "@/features/lead-funnel/calculator";
import { ROUTING } from "@/features/lead-funnel/funnel.config";

/**
 * Leak-calculator leads. Recomputes the diagnosis and the qualification on the server
 * (never trusts the browser's numbers), then forwards one JSON row to LEAD_WEBHOOK_URL,
 * the same destination as /api/lead. Rows carry `type: "leak_calculator"` and a `status`
 * ("priority" or "nurture") so the webhook (n8n, Apps Script → Sheet, Zapier…) can alert
 * on priority leads and start the WhatsApp nurture sequence for the rest.
 */
const MAX = 300;
const clean = (v: unknown, max = MAX) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = obj(await request.json());
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const inputs = sanitizeInputs(obj(body.inputs));
  const qualification = sanitizeQualification(obj(body.qualification));
  const result = computeLeaks(inputs);
  const qualified = isQualified(qualification, result);

  // Honeypot: pretend success for bots, store nothing.
  if (clean(body.website)) return NextResponse.json({ ok: true, qualified });

  const contact = obj(body.contact);
  const lead = {
    type: "leak_calculator",
    status: qualified ? "priority" : "nurture",
    route: qualified ? ROUTING.qualified : ROUTING.unqualified,
    name: clean(contact.name, 120),
    business: clean(contact.business, 120),
    phone: clean(contact.phone, 20).replace(/[^\d+\s-]/g, ""),
    ...qualification,
    ...inputs,
    monthlyLeakBs: result.monthlyBs,
    yearlyLeakBs: result.yearlyBs,
    topLeak: result.leaks[0]?.key ?? null,
    leaks: result.leaks,
    score: result.score,
    variant: clean(body.variant, 60),
    locale: clean(body.locale, 5),
    page: clean(body.page),
    userAgent: clean(request.headers.get("user-agent")),
    createdAt: new Date().toISOString(),
  };

  if (!lead.name || !lead.business || !lead.phone) {
    return NextResponse.json({ ok: false, error: "missing_fields", qualified }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.warn("[funnel] LEAD_WEBHOOK_URL is not set. Lead logged only:", lead);
    return NextResponse.json({ ok: true, stored: false, qualified });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true, stored: true, qualified });
  } catch (err) {
    console.error("[funnel] Failed to forward lead:", err, lead);
    // The visitor still gets their result; the lead is in the logs.
    return NextResponse.json({ ok: false, error: "webhook_failed", qualified }, { status: 502 });
  }
}
