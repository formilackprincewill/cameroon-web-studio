import { z } from "zod";
import { calculateNights } from "@/lib/hotel-data";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().min(1, "Please select a room or suite."),
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter the guest's full name.")
      .max(120, "Name is too long."),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone or WhatsApp number.")
      .max(32, "Phone number is too long."),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    check_in: z
      .string()
      .regex(dateRegex, "Please choose a valid check-in date (YYYY-MM-DD)."),
    check_out: z
      .string()
      .regex(dateRegex, "Please choose a valid check-out date (YYYY-MM-DD)."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(8, "Maximum 8 guests per direct room reservation."),
    include_breakfast: z.boolean().default(false),
    include_conference: z.boolean().default(false),
    notes: z
      .string()
      .trim()
      .max(600, "Special requests must be under 600 characters.")
      .optional(),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 60;
    },
    {
      message:
        "Check-out date must be at least 1 night after check-in (maximum 60 nights).",
      path: ["check_out"],
    }
  );

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(4, "Enter a valid booking code (e.g. MHB-2027-9201).")
    .max(32, "Booking code is too long."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  sender_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number is too long."),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  organization: z.string().trim().max(120).optional(),
  subject: z
    .string()
    .trim()
    .min(3, "Please select or enter an inquiry subject.")
    .max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Please share a few details about your event, delegation, dates, or group size."
    )
    .max(1500, "Message is too long."),
});

export const adminGetSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter your Staff Portal PIN.")
    .max(16, "PIN is too long."),
});

export const adminPatchSchema = z.object({
  pin: z.string().trim().min(4, "Staff Portal PIN is required.").max(16),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().uuid("Valid record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "checked_in",
    "completed",
    "delivered",
    "cancelled",
    "new",
    "read",
    "replied",
    "resolved",
    "archived",
  ]),
});
