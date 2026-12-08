/**
 * Receives contact-form enquiries. Delivery channels (any or all):
 * - Email via Resend: set RESEND_API_KEY and ENQUIRY_TO_EMAIL
 *   (optional ENQUIRY_FROM_EMAIL, which must be on a domain verified in Resend).
 * - Webhook: set ENQUIRY_WEBHOOK_URL (Zapier, Make, Slack…) to receive JSON.
 * With neither configured, enquiries are written to the server log only.
 */

const divisionLabels: Record<string, string> = {
  "the-resilient-soul": "The Resilient Soul",
  "southbridge-consulting": "Southbridge Consulting",
  general: "General enquiry",
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(enquiry: Record<string, string>) {
  const label = divisionLabels[enquiry.enquiry] ?? enquiry.enquiry;
  const rows = [
    ["Division", label],
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Telephone", enquiry.phone || "—"],
    ["Organisation", enquiry.organisation || "—"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#181f30">
    <h2 style="font-weight:normal">New website enquiry — ${escape(label)}</h2>
    <table cellpadding="6">${rows.map(([k, v]) => `<tr><td style="color:#5b606c">${k}</td><td>${escape(v)}</td></tr>`).join("")}</table>
    <p style="white-space:pre-wrap;border-top:1px solid #e4ded3;padding-top:12px">${escape(enquiry.message)}</p>
  </div>`;
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL ?? "The Big Sek Group <onboarding@resend.dev>",
      to: process.env.ENQUIRY_TO_EMAIL!.split(",").map((s) => s.trim()),
      reply_to: enquiry.email,
      subject: `Website enquiry: ${label} — ${enquiry.name}`,
      html,
    }),
  });
}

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

  const deliveries: Promise<Response>[] = [];
  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) deliveries.push(sendEmail(enquiry));
  if (process.env.ENQUIRY_WEBHOOK_URL) {
    deliveries.push(
      fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      }),
    );
  }

  console.info("[enquiry]", JSON.stringify(enquiry));
  if (deliveries.length) {
    const results = await Promise.allSettled(deliveries);
    const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
    if (!delivered) {
      console.error("[enquiry] delivery failed", results);
      return Response.json({ ok: false, error: "Delivery failed" }, { status: 502 });
    }
  }

  return Response.json({ ok: true });
}
