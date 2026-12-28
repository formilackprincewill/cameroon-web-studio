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

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    vehicle_id: z.string().trim().min(2, "Please select a vehicle or transfer."),
    pickup_date: z
      .string()
      .trim()
      .regex(dateRegex, "Please choose a valid pickup date."),
    return_date: z
      .string()
      .trim()
      .regex(dateRegex, "Please choose a valid return date."),
    pickup_time: z.string().trim().min(3, "Please choose a pickup time."),
    pickup_location: z
      .string()
      .trim()
      .min(3, "Please provide a pickup location.")
      .max(160),
    dropoff_location: z.string().trim().max(160).optional().default(""),
    with_chauffeur: z.boolean().default(true),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(100),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Please enter a valid phone or WhatsApp number.")
      .max(30),
    customer_email: z
      .union([z.literal(""), z.string().trim().email("Please enter a valid email.")])
      .optional()
      .default(""),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .refine((val) => val.return_date >= val.pickup_date, {
    message: "Return date cannot be earlier than pickup date.",
    path: ["return_date"],
  });

export const createInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .min(2, "Please choose an inquiry topic.")
    .max(80),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or organization.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .union([z.literal(""), z.string().trim().email("Please enter a valid email.")])
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your transport or charter needs.")
    .max(1000),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Staff PIN is required.").max(12),
  reference_code: z.string().trim().min(4, "Reference code is required."),
  status: z.enum(RECORD_STATUSES),
});
