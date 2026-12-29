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

export const createBookingSchema = z.object({
  location_id: z.enum(["silver-spring", "bowie"]),
  service_id: z.string().trim().min(2, "Please select a braiding style."),
  upgrade_id: z.string().trim().default("standard"),
  hair_color: z.string().trim().max(80).optional().default("1B (Natural Black)"),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please select a preferred appointment time."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid US phone number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(500).optional().default(""),
});

export const createInquirySchema = z.object({
  location_preference: z
    .enum(["silver-spring", "bowie", "either"])
    .optional()
    .default("either"),
  topic: z.string().trim().min(2, "Please choose an inquiry topic.").max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter your phone number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  event_date: z.string().trim().max(40).optional().default(""),
  party_size: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please tell us a bit more about your custom color, bridal, or group request.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter your staff PIN.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
