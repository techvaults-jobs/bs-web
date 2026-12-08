import { enquiryLabels, enquirySchema } from "@/lib/enquiry";
import { deliver } from "@/lib/deliver";

/** Contact-form enquiries. Delivery channels are configured in lib/deliver.ts. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without forwarding
  if (body.company_website) return Response.json({ ok: true });

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "Invalid enquiry", issues: parsed.error.issues.map((i) => i.path.join(".")) },
      { status: 422 },
    );
  }
  const { enquiry, name, email, phone, organisation, message } = parsed.data;
  const label = enquiryLabels[enquiry];

  const ok = await deliver({
    kind: "enquiry",
    subject: `Website enquiry: ${label} — ${name}`,
    rows: [
      ["Division", label],
      ["Name", name],
      ["Email", email],
      ["Telephone", phone],
      ["Organisation", organisation],
    ],
    message,
    replyTo: email,
    payload: { enquiry, name, email, phone, organisation, message, receivedAt: new Date().toISOString() },
  });
  return ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false, error: "Delivery failed" }, { status: 502 });
}
