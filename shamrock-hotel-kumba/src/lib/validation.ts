import { z } from "zod";
import { calculateNights } from "./hotel";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().trim().min(2, "Please select a room category."),
    check_in: z
      .string()
      .trim()
      .regex(dateRegex, "Check-in date must be YYYY-MM-DD."),
    check_out: z
      .string()
      .trim()
      .regex(dateRegex, "Check-out date must be YYYY-MM-DD."),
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
      .max(8, "Maximum 8 guests per room booking."),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(6, "Please enter a valid phone or WhatsApp number.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    special_requests: z.string().trim().max(600).optional().default(""),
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
  topic: z.string().trim().min(2, "Please select an inquiry topic.").max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or organization.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  expected_guests: z.coerce.number().int().min(1).max(500).optional(),
  preferred_date: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your stay or event.")
    .max(1200),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Staff PIN is required.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Reference code is required.")
    .max(40),
  status: z.enum(["pending", "confirmed", "checked_in", "completed", "cancelled"]),
});
