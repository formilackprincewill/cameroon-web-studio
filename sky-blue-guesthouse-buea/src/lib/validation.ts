import { z } from "zod";
import { calculateNights } from "@/lib/catalog";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().min(2, "Please select a room or apartment."),
    check_in: z.string().regex(isoDateRegex, "Please select a valid check-in date."),
    check_out: z.string().regex(isoDateRegex, "Please select a valid check-out date."),
    arrival_time: z
      .string()
      .trim()
      .min(2)
      .max(20)
      .optional()
      .default("14:00"),
    guest_count: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(6, "Maximum 6 guests per online reservation."),
    spa_addon_id: z.string().optional().default("none"),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone or WhatsApp number.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    notes: z.string().trim().max(500).optional().or(z.literal("")),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 90;
    },
    {
      message: "Check-out date must be at least 1 night after check-in (up to 90 nights).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  topic: z.string().trim().min(2, "Please choose an inquiry topic.").max(100),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter your phone or WhatsApp number.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your stay or dates.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your 4-digit staff PIN.").max(20),
});

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
