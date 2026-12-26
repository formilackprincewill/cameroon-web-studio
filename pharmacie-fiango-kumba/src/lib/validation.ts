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
  .min(7, "Please enter a valid phone or WhatsApp number.")
  .max(30, "Phone number is too long.");

const optionalEmailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

const prescriptionLineSchema = z.object({
  id: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(30),
});

const prescriptionBookingSchema = z
  .object({
    record_kind: z.literal("prescription"),
    pickup_mode: z.enum(["counter_pickup", "express_refill", "clinic_dispatch"]),
    items: z.array(prescriptionLineSchema).max(20).default([]),
    prescription_note: z.string().trim().max(500).optional().or(z.literal("")),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter the patient or recipient name.")
      .max(100),
    customer_phone: phoneSchema,
    customer_email: optionalEmailSchema,
    scheduled_date: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid pickup date."),
    scheduled_time: z
      .string()
      .trim()
      .min(3, "Please choose a preferred pickup time.")
      .max(20),
    notes: z.string().trim().max(500).optional().or(z.literal("")),
  })
  .refine(
    (val) =>
      val.items.length > 0 ||
      Boolean(val.prescription_note && val.prescription_note.trim().length >= 3),
    {
      message:
        "Please add at least one item from the catalog or describe your prescription / refill.",
      path: ["items"],
    }
  );

const consultationBookingSchema = z.object({
  record_kind: z.literal("consultation"),
  consultation_id: z.string().trim().min(1, "Please select a consultation service."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred consultation time.")
    .max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

// Use z.union (never z.discriminatedUnion) because prescriptionBookingSchema uses .refine()
export const createBookingSchema = z.union([
  prescriptionBookingSchema,
  consultationBookingSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  topic: z
    .enum([
      "Medicine Stock Check",
      "Clinic / Hospital Bulk Supply",
      "NGO / Community Health Order",
      "Pharmacist Question",
    ])
    .default("Medicine Stock Check"),
  message: z
    .string()
    .trim()
    .min(8, "Please share medicine names, quantities, or your question.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter a valid 4+ digit staff PIN.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
