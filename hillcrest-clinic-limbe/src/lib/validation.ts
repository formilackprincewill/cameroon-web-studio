import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Please enter a valid Cameroon phone or WhatsApp number.")
  .max(24, "Phone number is too long.");

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

export const createBookingSchema = z.object({
  patient_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(120),
  patient_phone: phoneSchema,
  patient_email: emailSchema,
  service_id: z.string().trim().min(2, "Please select a clinical service."),
  visit_type: z.enum(["in_clinic", "urgent_fast_track", "corporate_billed"]),
  preferred_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date."),
  preferred_time: z
    .string()
    .trim()
    .min(4, "Please choose a preferred time slot.")
    .max(40),
  insurance_provider: z.string().trim().max(120).optional().or(z.literal("")),
  clinical_notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
  contact_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  organization: z.string().trim().max(140).optional().or(z.literal("")),
  phone: phoneSchema,
  email: emailSchema,
  topic: z.string().trim().min(2, "Please select an inquiry topic.").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a brief description of your request (at least 10 characters).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your 4+ digit staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Staff PIN is required.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Reference code is required.")
    .max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
  ]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type AdminStatusValue = z.infer<typeof adminUpdateStatusSchema>["status"];
