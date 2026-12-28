import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid Cameroon phone or WhatsApp number.")
  .max(25, "Phone number is too long.");

const optionalEmailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

const refillItemSchema = z.object({
  id: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(20),
});

export const refillOrderSchema = z.object({
  record_kind: z.literal("refill"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient or pickup contact name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  pickup_mode: z.enum(["express_counter", "family_pickup", "clinic_courier"]),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid pickup date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred pickup window.")
    .max(30),
  prescription_ref: z.string().trim().max(80).optional().or(z.literal("")),
  items: z
    .array(refillItemSchema)
    .min(1, "Please select at least one pharmacy item to reserve.")
    .max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const consultationBookingSchema = z.object({
  record_kind: z.literal("consultation"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  service_id: z.string().trim().min(1, "Please select a consultation service."),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred time slot.")
    .max(30),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

// Use z.union (never z.discriminatedUnion) for maximum compatibility with refinements.
export const createBookingSchema = z.union([
  refillOrderSchema,
  consultationBookingSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or clinic contact.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  topic: z.enum([
    "Medication Stock Check",
    "Clinic / Hospital Supply",
    "Corporate First-Aid Kit",
    "Pharmacist Advice",
  ]),
  message: z
    .string()
    .trim()
    .min(8, "Please share the medication name, strength, or supply request.")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your 4-digit staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(["pending", "confirmed", "ready", "completed", "cancelled"]),
});
