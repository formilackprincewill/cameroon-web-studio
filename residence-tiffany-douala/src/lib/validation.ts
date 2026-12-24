import { z } from "zod";
import { calculateNights, findUnit } from "./units";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const GUEST_ORIGINS = [
  "Cameroon",
  "Cameroun",
  "France / Europe (Diaspora)",
  "Autre / International",
  "Other / International",
] as const;

export function normalizeGuestOrigin(origin: string): string {
  const lower = origin.trim().toLowerCase();
  if (lower.includes("france") || lower.includes("europe") || lower.includes("diaspora")) {
    return "France / Europe (Diaspora)";
  }
  if (lower.includes("other") || lower.includes("autre") || lower.includes("international")) {
    return "Other / International";
  }
  return "Cameroon";
}

export const createBookingSchema = z
  .object({
    unit_type: z.string().trim().min(2, "Unit selection is required"),
    check_in: z
      .string()
      .trim()
      .regex(ISO_DATE_RE, "Check-in date must be YYYY-MM-DD"),
    check_out: z
      .string()
      .trim()
      .regex(ISO_DATE_RE, "Check-out date must be YYYY-MM-DD"),
    guests: z.coerce.number().int().min(1).max(8),
    guest_origin: z.string().trim().min(2).max(60).default("Cameroon"),
    airport_transfer: z.boolean().optional().default(false),
    preferred_language: z.enum(["fr", "en"]).optional().default("fr"),
    guest_name: z
      .string()
      .trim()
      .min(2, "Guest name must be at least 2 characters")
      .max(120, "Guest name is too long"),
    guest_phone: z
      .string()
      .trim()
      .min(6, "Valid phone or WhatsApp number is required")
      .max(40, "Phone number is too long"),
    guest_email: z
      .string()
      .trim()
      .email("Invalid email address")
      .optional()
      .or(z.literal("")),
    special_requests: z.string().trim().max(1000).optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const unit = findUnit(data.unit_type);
    if (!unit) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["unit_type"],
        message: "Selected residence unit is not valid",
      });
    } else if (data.guests > unit.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guests"],
        message: `Maximum capacity for ${unit.unitType} is ${unit.maxGuests} guests`,
      });
    }

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Check-out date must be after check-in date",
      });
    } else if (nights > 365) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Stay duration cannot exceed 365 nights",
      });
    }
  });

export const lookupBookingSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Booking reference is required")
    .max(32, "Booking reference is too long")
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Full name is required")
    .max(120, "Name is too long"),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Phone or WhatsApp number is required")
    .max(40, "Phone number is too long"),
  sender_email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Subject is required")
    .max(140, "Subject is too long")
    .optional()
    .default("Demande d'information — Résidence Tiffany"),
  message: z
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(2000, "Message is too long"),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required").max(20),
});

export const adminStatusSchema = z
  .object({
    pin: z.string().trim().min(4, "Admin PIN is required").max(20),
    record_type: z.enum(["booking", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required"),
    status: z.string().trim().min(2),
  })
  .superRefine((data, ctx) => {
    const validBookingStatuses = [
      "pending",
      "confirmed",
      "checked_in",
      "completed",
      "cancelled",
    ];
    const validInquiryStatuses = ["new", "replied", "archived"];

    if (
      data.record_type === "booking" &&
      !validBookingStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Invalid booking status",
      });
    }
    if (
      data.record_type === "inquiry" &&
      !validInquiryStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Invalid inquiry status",
      });
    }
  });
