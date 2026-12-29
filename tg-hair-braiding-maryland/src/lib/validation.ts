import { z } from "zod";

export const createBookingSchema = z.object({
  style_id: z.string().min(2, "Please select a braiding style."),
  length_option: z.enum(["mid-back", "waist", "hip-butt"]).default("mid-back"),
  add_on_ids: z.array(z.string()).max(6).default([]),
  hair_color: z
    .string()
    .trim()
    .min(2, "Please select a hair color preference.")
    .max(100),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid US phone number.")
    .max(32),
  customer_email: z
    .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
    .optional()
    .default(""),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred start time.")
    .max(30),
  notes: z.string().trim().max(600).optional().default(""),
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
    .min(2, "Please enter your full name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(32),
  customer_email: z
    .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your style, hair color, or group request.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Invalid reference code.")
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
