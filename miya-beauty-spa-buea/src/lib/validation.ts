import crypto from "node:crypto";
import { z } from "zod";
import { SPA_SERVICES } from "./catalog";

const optionalEmailSchema = z
  .string()
  .trim()
  .max(160, "Email address is too long.")
  .refine(
    (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    "Please enter a valid email address."
  )
  .transform((val) => (val === "" ? null : val.toLowerCase()));

const optionalNotesSchema = z
  .string()
  .trim()
  .max(1000, "Notes must be 1,000 characters or fewer.")
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalSubjectSchema = z
  .string()
  .trim()
  .max(160, "Subject must be 160 characters or fewer.")
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

export const createAppointmentSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(40, "Phone number must be 40 characters or fewer."),
  customer_email: optionalEmailSchema.optional().default(""),
  service_name: z
    .string()
    .trim()
    .min(2, "Please select a treatment or spa package.")
    .max(160, "Service name is too long."),
  service_category: z.string().trim().max(100).optional(),
  price_xaf: z.coerce.number().int().min(0).max(5000000).optional(),
  preferred_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Preferred date must be in YYYY-MM-DD format.")
    .refine((dateStr) => {
      const parsed = new Date(`${dateStr}T00:00:00Z`);
      return !Number.isNaN(parsed.getTime());
    }, "Please select a valid date."),
  preferred_time: z
    .string()
    .trim()
    .min(3, "Please select a preferred time slot.")
    .max(20, "Preferred time is invalid."),
  notes: optionalNotesSchema,
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(40, "Phone number must be 40 characters or fewer."),
  sender_email: optionalEmailSchema.optional().default(""),
  subject: optionalSubjectSchema,
  message: z
    .string()
    .trim()
    .min(3, "Please tell us a little more about your inquiry.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const lookupCodeSchema = z
  .string()
  .trim()
  .min(4, "Please enter a valid booking code (e.g. MIYA-2026-101).")
  .max(40, "Booking code is too long.")
  .transform((val) => val.toUpperCase());

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter your admin PIN.")
    .max(20, "Invalid PIN format."),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z
      .string()
      .trim()
      .min(4, "Admin PIN is required.")
      .max(20, "Invalid PIN format."),
    record_type: z.enum(["booking", "inquiry"]),
    id: z.string().uuid("Invalid record identifier."),
    status: z.enum([
      "pending",
      "confirmed",
      "completed",
      "cancelled",
      "new",
      "replied",
      "archived",
    ]),
  })
  .superRefine((data, ctx) => {
    const bookingStatuses = ["pending", "confirmed", "completed", "cancelled"];
    const inquiryStatuses = ["new", "replied", "archived"];

    if (
      data.record_type === "booking" &&
      !bookingStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid booking status "${data.status}".`,
      });
    }

    if (
      data.record_type === "inquiry" &&
      !inquiryStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid inquiry status "${data.status}".`,
      });
    }
  });

export function resolveCatalogService(input: {
  service_name: string;
  service_category?: string;
  price_xaf?: number;
}): {
  service_name: string;
  service_category: string;
  price_xaf: number;
} {
  const matched = SPA_SERVICES.find(
    (item) =>
      item.name.toLowerCase() === input.service_name.trim().toLowerCase() ||
      item.id.toLowerCase() === input.service_name.trim().toLowerCase()
  );

  if (matched) {
    return {
      service_name: matched.name,
      service_category: matched.category,
      price_xaf: matched.priceXaf,
    };
  }

  return {
    service_name: input.service_name.trim(),
    service_category: input.service_category?.trim() || "Spa & Beauty",
    price_xaf: typeof input.price_xaf === "number" ? input.price_xaf : 15000,
  };
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateBookingCode(): string {
  const bytes = crypto.randomBytes(4);
  let suffix = "";
  for (let i = 0; i < 4; i += 1) {
    suffix += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `MIYA-2026-${suffix}`;
}
