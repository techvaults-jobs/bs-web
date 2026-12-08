/**
 * Receives contact-form enquiries.
 * Delivery: set ENQUIRY_WEBHOOK_URL (e.g. a Zapier/Make/Slack webhook or an
 * email service endpoint) to forward each enquiry as JSON. Without it,
 * enquiries are written to the server log only.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without forwarding
  if (body.company_website) return Response.json({ ok: true });

  const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const enquiry = {
    enquiry: str(body.enquiry, 64) || "general",
    name: str(body.name, 200),
    email: str(body.email, 200),
    phone: str(body.phone, 50),
    organisation: str(body.organisation, 200),
    message: str(body.message, 5000),
    receivedAt: new Date().toISOString(),
  };

  if (!enquiry.name || !/^\S+@\S+\.\S+$/.test(enquiry.email) || !enquiry.message) {
    return Response.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    });
    if (!res.ok) return Response.json({ ok: false, error: "Delivery failed" }, { status: 502 });
  } else {
    console.info("[enquiry]", JSON.stringify(enquiry));
  }

  return Response.json({ ok: true });
}
