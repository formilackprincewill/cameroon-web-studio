import { z } from "zod";
import { calculateNights } from "./hotel";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const createBookingSchema = z
  .object({
    room_id: z.string().trim().min(2, "Please select a room or suite."),
    check_in: z
      .string()
      .trim()
      .regex(isoDateRegex, "Check-in date must be YYYY-MM-DD."),
    check_out: z
      .string()
      .trim()
      .regex(isoDateRegex, "Check-out date must be YYYY-MM-DD."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(10, "Maximum 10 guests per room booking."),
    arrival_time: z.string().trim().min(2).max(20).optional().default("14:00"),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter the primary guest's full name.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Please provide a valid phone or WhatsApp number.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 60;
    },
    {
      message: "Check-out date must be at least 1 night after check-in (max 60 nights).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  inquiry_type: z
    .enum([
      "Corporate & NGO Group Stay",
      "Conference & Meeting Hall",
      "Extended / Long-Stay Rate",
      "Private Event & Catering",
      "General Front-Desk Inquiry",
    ])
    .default("Corporate & NGO Group Stay"),
  organization: z.string().trim().max(120).optional().default(""),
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
  estimated_rooms: z.coerce.number().int().min(1).max(100).optional(),
  preferred_dates: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your group or request.")
    .max(1200),
});

export const adminAuthSchema = z.object({
  pin: z.string().trim().min(4, "Please enter a valid staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Please enter a valid staff PIN.").max(20),
  reference_code: z.string().trim().min(4, "Invalid reference code.").max(40),
  status: z.enum(RECORD_STATUSES),
});
