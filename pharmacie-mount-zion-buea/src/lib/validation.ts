import { z } from "zod";

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid Cameroon phone or WhatsApp number.")
  .max(24, "Phone number is too long.");

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

const dateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD).");

const timeSchema = z
  .string()
  .trim()
  .min(3, "Please choose a preferred time window.")
  .max(30);

const refillItemSchema = z.object({
  id: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(20),
});

const refillBookingSchema = z
  .object({
    record_kind: z.literal("refill"),
    fulfillment_mode: z.enum(["counter_pickup", "molyko_delivery"]),
    customer_name: z.string().trim().min(2, "Please enter patient or buyer name.").max(120),
    customer_phone: phoneSchema,
    customer_email: emailSchema,
    scheduled_date: dateSchema,
    scheduled_time: timeSchema,
    prescription_details: z.string().trim().max(500).optional().default(""),
    items: z.array(refillItemSchema).max(20).optional().default([]),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .refine(
    (data) =>
      data.items.length > 0 || data.prescription_details.trim().length >= 3,
    {
      message:
        "Please select at least one pharmacy item or enter your prescription medication details.",
      path: ["prescription_details"],
    }
  );

const consultationBookingSchema = z.object({
  record_kind: z.literal("consultation"),
  service_id: z.string().trim().min(1, "Please choose a screening or consultation service."),
  patient_age_group: z.enum(["Adult", "Pediatric / Child", "Maternal / Prenatal", "Senior (60+)"]),
  customer_name: z.string().trim().min(2, "Please enter patient full name.").max(120),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  scheduled_date: dateSchema,
  scheduled_time: timeSchema,
  notes: z.string().trim().max(500).optional().default(""),
});

export const createBookingSchema = z.union([
  refillBookingSchema,
  consultationBookingSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name or organization.").max(120),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  topic: z.enum([
    "Medication Availability Check",
    "Health Insurance & Mutuelle",
    "Corporate / NGO Account",
    "Clinic / Wholesale Supply",
    "General Pharmacist Question",
  ]),
  message: z
    .string()
    .trim()
    .min(8, "Please include the medication name or details of your inquiry.")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "PIN must be at least 4 characters.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
