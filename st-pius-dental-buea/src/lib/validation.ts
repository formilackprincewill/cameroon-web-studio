import { z } from "zod";
import { AUTHORITATIVE_SERVICE_TITLES, PATIENT_TYPES } from "@/lib/clinic-data";

const emailField = z.union([
  z.literal(""),
  z.string().trim().email("Please enter a valid email address."),
]);

export const createRecordSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customer_email: emailField.optional().default(""),
  selection_title: z
    .string()
    .trim()
    .refine(
      (val) => AUTHORITATIVE_SERVICE_TITLES.includes(val),
      "Please select a valid clinical service from our catalog."
    ),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date (YYYY-MM-DD)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred appointment time.")
    .max(30, "Invalid time slot."),
  patient_type: z
    .string()
    .trim()
    .refine(
      (val) => (PATIENT_TYPES as readonly string[]).includes(val),
      "Please select a valid patient type."
    )
    .optional()
    .default("New Patient"),
  notes: z.string().trim().max(600, "Notes must be 600 characters or fewer.").optional().default(""),
});

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter your booking reference code (e.g. SPD-2026-1901).")
    .max(40, "Booking reference code is too long."),
});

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
    .max(30, "Phone number is too long."),
  customer_email: emailField.optional().default(""),
  subject: z
    .string()
    .trim()
    .min(2, "Please provide a brief subject.")
    .max(140, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(8, "Please write a short message so our dental team can assist you.")
    .max(1200, "Message is too long."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter your clinic portal PIN.")
    .max(16, "PIN is too long."),
});

export const adminStatusSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Clinic portal PIN is required.")
    .max(16, "PIN is too long."),
  record_id: z.string().uuid("Invalid appointment record ID."),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
