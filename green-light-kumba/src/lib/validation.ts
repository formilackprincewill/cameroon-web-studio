import { z } from "zod";
import { SERVICES } from "./business";

const validServiceIds = new Set(SERVICES.map((s) => s.id));

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createRecordSchema = z
  .object({
    serviceId: z
      .string()
      .trim()
      .min(1, "Please select a service.")
      .refine((id) => validServiceIds.has(id), {
        message: "Selected service is not recognized.",
      }),
    customerName: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(120, "Name is too long."),
    customerPhone: z
      .string()
      .trim()
      .min(8, "Please provide a valid phone or WhatsApp number.")
      .max(30, "Phone number is too long."),
    customerEmail: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    scheduledDate: z
      .string()
      .trim()
      .regex(isoDateRegex, "Please choose a valid date (YYYY-MM-DD)."),
    scheduledTime: z
      .string()
      .trim()
      .max(20, "Invalid time format.")
      .optional()
      .or(z.literal("")),
    endDate: z
      .string()
      .trim()
      .regex(isoDateRegex, "End date must be YYYY-MM-DD.")
      .optional()
      .or(z.literal("")),
    quantityOrGuests: z.coerce
      .number()
      .int("Must be a whole number.")
      .min(1, "Minimum value is 1.")
      .max(500, "Maximum value is 500.")
      .default(1),
    notes: z
      .string()
      .trim()
      .max(1000, "Notes must be under 1,000 characters.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.endDate && data.scheduledDate && data.endDate < data.scheduledDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date cannot be earlier than the start date.",
      });
    }
  });

export const lookupCodeSchema = z
  .string()
  .trim()
  .min(4, "Enter a valid booking code (e.g. GLE-2026-1701).")
  .max(40, "Booking code is too long.")
  .transform((val) => val.toUpperCase());

export const createInquirySchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  customerPhone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customerEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2000, "Message must be under 2,000 characters."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Enter your Operations PIN.")
    .max(20, "Invalid PIN format."),
});

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "replied",
  "resolved",
  "archived",
] as const;

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Operations PIN is required.").max(20),
  recordType: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
    "new",
    "replied",
    "resolved",
    "archived",
  ]),
});
