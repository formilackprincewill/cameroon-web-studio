import { z } from "zod";

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const createRecordSchema = z.object({
  record_kind: z.enum(["room", "wedding"]),
  offering_id: z.string().trim().min(1, "Please select a suite or package."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the guest or host full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(ISO_DATE_REGEX, "Please choose a valid date (YYYY-MM-DD)."),
  end_date: z
    .string()
    .trim()
    .regex(ISO_DATE_REGEX, "Please choose a valid end date (YYYY-MM-DD).")
    .optional()
    .or(z.literal("")),
  scheduled_time: z.string().trim().max(30).optional().or(z.literal("")),
  quantity_or_guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(1000, "Maximum guest count is 1,000."),
  rooms_count: z.coerce.number().int().min(1).max(20).optional(),
  notes: z.string().trim().max(1000, "Notes must be under 1,000 characters.").optional().or(z.literal("")),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please choose or enter a subject.")
    .max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your stay or event.")
    .max(2000, "Message must be under 2,000 characters."),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your resort admin PIN.").max(24),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(24),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
    "archived",
  ]),
});

export interface StudioRecordRow {
  id: string;
  business_slug?: string;
  booking_code: string;
  record_kind: "room" | "wedding" | string;
  customer_name: string;
  customer_phone?: string | null;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  metadata?: Record<string, unknown> | null;
  notes?: string | null;
  status: string;
  created_at?: string;
}

export interface BusinessInquiryRow {
  id: string;
  business_slug?: string;
  customer_name: string;
  customer_phone?: string | null;
  customer_email?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  created_at?: string;
}
