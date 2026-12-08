import { z } from "zod";

/** Shared by the contact form (client) and /api/enquiry (server). */
export const enquiryTypes = ["the-resilient-soul", "southbridge-consulting", "general"] as const;

export const enquiryLabels: Record<(typeof enquiryTypes)[number], string> = {
  "the-resilient-soul": "The Resilient Soul",
  "southbridge-consulting": "Southbridge Consulting",
  general: "General enquiry",
};

export const enquirySchema = z.object({
  enquiry: z.enum(enquiryTypes),
  name: z.string().trim().min(2, "Please enter your full name.").max(200),
  email: z.email("Please enter a valid email address.").trim().max(200),
  phone: z
    .string()
    .trim()
    .max(50)
    .refine((v) => v === "" || /^[+()\d\s-]{6,}$/.test(v), "Please enter a valid telephone number.")
    .default(""),
  organisation: z.string().trim().max(200).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little more detail (at least 10 characters).")
    .max(2000, "Please keep your message under 2,000 characters."),
  consent: z.literal(true, { error: "Please confirm so we can respond to your enquiry." }),
  company_website: z.string().max(0).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

/** Hero quick-booking form: required fields only. */
export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(200),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "Enter a valid phone number."),
  email: z.email("Enter a valid email.").trim().max(200),
  session: z.string().min(1, "Choose a session type."),
  company_website: z.string().max(0).optional(),
});

export type BookingInput = z.input<typeof bookingSchema>;
export type Booking = z.output<typeof bookingSchema>;
