import { site } from "@/lib/site";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Single line, for email subjects. */
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

type Lead = Record<string, string>;

/** Email the lead to the team through Resend. Returns null when Resend is not configured. */
async function viaResend(lead: Lead): Promise<boolean | null> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  const text = [
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone or WhatsApp: ${lead.phone || "-"}`,
    `Website or social page: ${lead.website || "-"}`,
    `Needs help with: ${lead.service || "-"}`,
    "",
    "Goal:",
    lead.message || "-",
    "",
    `Sent from: ${lead.page || "-"}`,
    `UTM: ${[lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ") || "-"}`,
    `Received: ${lead.receivedAt}`,
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_EMAIL_FROM || `9tivity website <${site.email}>`,
        to: (process.env.LEAD_EMAIL_TO || site.email).split(",").map((s) => s.trim()),
        reply_to: lead.email,
        subject: oneLine(`Growth check request: ${lead.name}${lead.service ? ` (${lead.service})` : ""}`),
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("lead: resend rejected", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (e) {
    console.error("lead: resend failed", e);
    return false;
  }
}

/** Post the lead to a webhook (for example the Google Sheet script). Returns null when not configured. */
async function viaWebhook(lead: Lead): Promise<boolean | null> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, secret: process.env.LEAD_WEBHOOK_SECRET ?? "" }),
      signal: AbortSignal.timeout(10_000),
    });
    const reply = await res.json().catch(() => null);
    const ok = res.ok && reply?.ok === true;
    if (!ok) console.error("lead: webhook rejected", res.status);
    return ok;
  } catch (e) {
    console.error("lead: webhook failed", e);
    return false;
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  // Honeypot: bots fill hidden fields.
  if (clean(body.company_fax, 100)) return Response.json({ ok: true });

  const lead: Lead = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    website: clean(body.website, 300),
    service: clean(body.service, 100),
    message: clean(body.message, 2000),
    page: clean(body.page, 200),
    utm_source: clean(body.utm_source, 100),
    utm_medium: clean(body.utm_medium, 100),
    utm_campaign: clean(body.utm_campaign, 100),
    receivedAt: new Date().toISOString(),
  };
  if (!lead.name || !/^\S+@\S+\.\S+$/.test(lead.email)) return Response.json({ ok: false }, { status: 400 });

  // Send through every configured channel (Resend email and/or webhook). Success only if at least one
  // actually delivered the lead, so the visitor is never told "sent" when nothing arrived.
  const results = await Promise.all([viaResend(lead), viaWebhook(lead)]);
  const configured = results.filter((r) => r !== null);
  if (configured.length === 0) {
    console.error("lead: no delivery channel configured (set RESEND_API_KEY or LEAD_WEBHOOK_URL)");
    return Response.json({ ok: false }, { status: 503 });
  }
  if (!configured.includes(true)) return Response.json({ ok: false }, { status: 502 });
  return Response.json({ ok: true });
}
