import { z } from "zod";

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const BOOKING_STATUSES = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "in_progress",
  "replied",
  "resolved",
  "archived",
] as const;

export const createBookingSchema = z
  .object({
    booking_kind: z.enum(["room", "conference"]),
    guest_name: z
      .string()
      .trim()
      .min(2, "Guest name must be at least 2 characters.")
      .max(120, "Guest name must not exceed 120 characters."),
    guest_phone: z
      .string()
      .trim()
      .min(6, "Please provide a valid phone or WhatsApp number.")
      .max(40, "Phone number is too long."),
    guest_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(160)
      .optional()
      .or(z.literal("")),
    organization: z
      .string()
      .trim()
      .max(160, "Organization name is too long.")
      .optional()
      .or(z.literal("")),
    selection_name: z
      .string()
      .trim()
      .min(2, "Please select a room tier or conference package.")
      .max(180),
    check_in: z
      .string()
      .trim()
      .regex(ISO_DATE_REGEX, "Check-in date must use YYYY-MM-DD format."),
    check_out: z
      .string()
      .trim()
      .regex(ISO_DATE_REGEX, "Check-out date must use YYYY-MM-DD format.")
      .optional()
      .nullable()
      .or(z.literal("")),
    nights_or_days: z.coerce
      .number()
      .int("Duration must be a whole number.")
      .min(1, "Minimum duration is 1 night/day.")
      .max(90, "Maximum online reservation duration is 90 nights/days.")
      .optional(),
    guests: z.coerce
      .number()
      .int("Guest count must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(300, "Maximum capacity is 300 guests."),
    preferred_language: z.enum(["en", "fr"]).default("en"),
    special_requests: z
      .string()
      .trim()
      .max(1000, "Special requests must not exceed 1,000 characters.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const checkInDate = new Date(`${data.check_in}T00:00:00Z`);
    if (Number.isNaN(checkInDate.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_in"],
        message: "Invalid check-in date.",
      });
      return;
    }

    if (data.check_out && data.check_out.length > 0) {
      const checkOutDate = new Date(`${data.check_out}T00:00:00Z`);
      if (Number.isNaN(checkOutDate.getTime())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["check_out"],
          message: "Invalid check-out date.",
        });
        return;
      }

      if (data.booking_kind === "room" && checkOutDate <= checkInDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["check_out"],
          message: "Check-out date must be after check-in date.",
        });
      }

      if (data.booking_kind === "conference" && checkOutDate < checkInDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["check_out"],
          message: "Event end date cannot be before start date.",
        });
      }
    }
  });

export const lookupBookingSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter a valid booking code (e.g. EPH-2026-701).")
    .max(40, "Booking code is too long."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Please provide a reachable phone or WhatsApp number.")
    .max(40),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject for your inquiry.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(3, "Front-desk PIN is required.").max(32),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(3, "Front-desk PIN is required.").max(32),
  record_type: z.enum(["booking", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required.").max(128),
  status: z.string().trim().min(2).max(40),
});

export interface BookingRecord {
  id?: string;
  booking_code: string;
  booking_kind: "room" | "conference";
  guest_name: string;
  guest_phone: string;
  guest_email?: string | null;
  organization?: string | null;
  selection_name: string;
  unit_price_xaf: number;
  check_in: string;
  check_out?: string | null;
  nights_or_days: number;
  guests: number;
  total_xaf: number;
  preferred_language: "en" | "fr";
  special_requests?: string | null;
  status: string;
  created_at?: string;
}

export interface InquiryRecord {
  id: string;
  business_slug?: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at?: string;
}
