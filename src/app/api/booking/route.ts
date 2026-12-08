import { bookingSchema } from "@/lib/enquiry";
import { deliver } from "@/lib/deliver";
import { sessionTypes } from "@/lib/site";

/** Hero quick-booking requests. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  if (body.company_website) return Response.json({ ok: true });

  const parsed = bookingSchema.safeParse(body);
  const session = sessionTypes.find((s) => s.value === parsed.data?.session);
  if (!parsed.success || !session) {
    return Response.json({ ok: false, error: "Invalid booking" }, { status: 422 });
  }
  const { name, phone, email } = parsed.data;

  const ok = await deliver({
    kind: "booking",
    subject: `Session request: ${session.label} — ${name}`,
    rows: [
      ["Session", session.label],
      ["Name", name],
      ["Phone", phone],
      ["Email", email],
    ],
    replyTo: email,
    payload: { session: session.value, sessionLabel: session.label, name, phone, email, receivedAt: new Date().toISOString() },
  });
  return ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false, error: "Delivery failed" }, { status: 502 });
}
