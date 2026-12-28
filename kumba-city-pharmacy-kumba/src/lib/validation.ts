import { z } from "zod";

const baseBookingFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient or customer name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid Cameroon phone number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid pickup or visit date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred time window.")
    .max(40),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
};

const prescriptionReserveSchema = z.object({
  ...baseBookingFields,
  record_kind: z.literal("prescription"),
  item_id: z.string().trim().min(1).optional().or(z.literal("")),
  medication_name: z
    .string()
    .trim()
    .min(2, "Please enter the medication, refill, or kit name.")
    .max(160),
  quantity: z.coerce.number().int().min(1).max(20).default(1),
  fulfillment_mode: z.enum([
    "counter_pickup",
    "express_campus_pickup",
    "clinic_courier",
  ]),
  has_prescription: z.boolean().default(false),
});

const consultationBookingSchema = z.object({
  ...baseBookingFields,
  record_kind: z.literal("consultation"),
  consultation_topic: z
    .string()
    .trim()
    .min(2, "Please choose a consultation or screening service.")
    .max(120),
  patient_age_group: z.enum(["student", "adult", "child", "senior", "maternal"]),
});

export const createBookingSchema = z.union([
  prescriptionReserveSchema,
  consultationBookingSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or institution contact.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  inquiry_type: z.enum([
    "Stock Availability Check",
    "HTTTC / School First-Aid Supply",
    "Local Clinic Bulk Order",
    "Prescription Transfer Question",
  ]),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(6, "Please tell us the medicine, kit, or quantity you need.")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Enter a valid staff PIN.").max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(12),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(["pending", "confirmed", "ready", "completed", "cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
