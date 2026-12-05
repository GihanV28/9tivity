const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  // Honeypot: bots fill hidden fields.
  if (clean(body.company_fax, 100)) return Response.json({ ok: true });

  const lead = {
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

  const url = process.env.LEAD_WEBHOOK_URL;
  // Never report success unless the lead was actually delivered.
  if (!url) return Response.json({ ok: false }, { status: 503 });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, secret: process.env.LEAD_WEBHOOK_SECRET ?? "" }),
      signal: AbortSignal.timeout(10_000),
    });
    const reply = await res.json().catch(() => null);
    if (!res.ok || reply?.ok !== true) throw new Error("rejected");
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
  return Response.json({ ok: true });
}
