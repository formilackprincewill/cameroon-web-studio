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

export const EXPERIENCE_PREFERENCES = [
  "private_suite",
  "beauty_lounge",
  "couples_suite",
  "bridal_suite",
] as const;

export type ExperiencePreference = (typeof EXPERIENCE_PREFERENCES)[number];

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Please choose a preferred time slot.")
    .max(20),
  guest_count: z.coerce.number().int().min(1).max(12).default(1),
  experience_preference: z
    .enum(EXPERIENCE_PREFERENCES)
    .default("private_suite"),
  service_ids: z
    .array(z.string().trim().min(2))
    .min(1, "Please select at least one spa treatment or package.")
    .max(8, "You can book up to 8 treatments per appointment."),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter your phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  topic: z
    .enum([
      "Bridal Party Suite",
      "Luxury Gift Voucher",
      "VIP Group Retreat",
      "Skincare Consultation",
    ])
    .default("Bridal Party Suite"),
  preferred_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your request.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter your staff PIN.")
    .max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
