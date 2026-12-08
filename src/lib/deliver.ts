/**
 * Delivers form submissions to the configured channels (any or all):
 * - Email via Resend: RESEND_API_KEY + ENQUIRY_TO_EMAIL (optional ENQUIRY_FROM_EMAIL)
 * - Webhook: ENQUIRY_WEBHOOK_URL (receives JSON)
 * Every submission is also written to the server log. Returns false only when
 * channels are configured and all of them fail.
 */
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function deliver({
  kind,
  subject,
  rows,
  message,
  replyTo,
  payload,
}: {
  kind: "enquiry" | "booking";
  subject: string;
  rows: [string, string][];
  message?: string;
  replyTo: string;
  payload: Record<string, unknown>;
}) {
  console.info(`[${kind}]`, JSON.stringify(payload));
  const deliveries: Promise<Response>[] = [];

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    const html = `<div style="font-family:Arial,sans-serif;color:#181f30">
      <h2 style="font-weight:normal">${escape(subject)}</h2>
      <table cellpadding="6">${rows.map(([k, v]) => `<tr><td style="color:#5b606c">${escape(k)}</td><td>${escape(v || "—")}</td></tr>`).join("")}</table>
      ${message ? `<p style="white-space:pre-wrap;border-top:1px solid #e4ded3;padding-top:12px">${escape(message)}</p>` : ""}
    </div>`;
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL ?? "The Big Sek Group <onboarding@resend.dev>",
          to: process.env.ENQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: replyTo,
          subject,
          html,
        }),
      }),
    );
  }
  if (process.env.ENQUIRY_WEBHOOK_URL) {
    deliveries.push(
      fetch(process.env.ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...payload }),
      }),
    );
  }

  if (!deliveries.length) return true;
  const results = await Promise.allSettled(deliveries);
  const ok = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!ok) console.error(`[${kind}] delivery failed`, results);
  return ok;
}
