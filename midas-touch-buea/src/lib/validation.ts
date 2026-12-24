import { z } from "zod";
import { OPTIC_SERVICES, VISIT_TYPES } from "@/lib/optic-data";

const optionalEmailSchema = z.union([
  z.string().trim().email("Please enter a valid email address."),
  z.literal(""),
  z.undefined(),
]);

const validServiceTitles = OPTIC_SERVICES.map((s) => s.title);

export const visitTypeSchema = z.union([
  z.literal(VISIT_TYPES[0]),
  z.literal(VISIT_TYPES[1]),
  z.literal(VISIT_TYPES[2]),
  z.literal(VISIT_TYPES[3]),
]);

export const createRecordSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please provide a valid Cameroon phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customer_email: optionalEmailSchema,
  selection_title: z
    .string()
    .trim()
    .refine((val) => validServiceTitles.includes(val), {
      message: "Please select a valid optical service or eyewear package.",
    }),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date (YYYY-MM-DD)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please select a preferred appointment time.")
    .max(25, "Invalid time slot."),
  visit_type: visitTypeSchema.optional().default("New Patient"),
  notes: z
    .string()
    .trim()
    .max(600, "Notes must be under 600 characters.")
    .optional()
    .default(""),
});

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter a valid reference code (e.g., MTO-2026-2501).")
    .max(32, "Reference code is too long.")
    .regex(/^[A-Z0-9-]+$/i, "Reference code may only contain letters, numbers, and hyphens."),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter your phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customer_email: optionalEmailSchema,
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject for your inquiry.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details so our opticians can assist you.")
    .max(1500, "Message must be under 1,500 characters."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter the Optic Center Portal PIN.")
    .max(20, "Invalid PIN format."),
});

export const recordStatusSchema = z.union([
  z.literal("pending"),
  z.literal("confirmed"),
  z.literal("completed"),
  z.literal("cancelled"),
]);

export const adminStatusSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Optic Center Portal PIN is required.")
    .max(20, "Invalid PIN format."),
  record_id: z.union([
    z.string().trim().min(1, "Record ID is required."),
    z.number().int().positive("Record ID must be positive."),
  ]),
  status: recordStatusSchema,
});

export type RecordStatus = z.infer<typeof recordStatusSchema>;
