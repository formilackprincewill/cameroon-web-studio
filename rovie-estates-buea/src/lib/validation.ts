import { z } from "zod";
import {
  APARTMENT_NAMES,
  calculateNights,
  getApartmentByName,
} from "./apartments";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    guest_name: z
      .string()
      .trim()
      .min(2, "Guest name must be at least 2 characters.")
      .max(120, "Guest name is too long."),
    guest_phone: z
      .string()
      .trim()
      .min(7, "Please provide a valid phone or WhatsApp number.")
      .max(40, "Phone number is too long."),
    guest_email: z
      .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    guest_origin: z.enum([
      "Cameroon",
      "Diaspora / International",
      "NGO / Corporate",
    ]),
    apartment_type: z.enum(APARTMENT_NAMES, {
      errorMap: () => ({ message: "Please select a valid Rovie Estates residence." }),
    }),
    check_in: z
      .string()
      .regex(DATE_REGEX, "Check-in date must use YYYY-MM-DD format."),
    check_out: z
      .string()
      .regex(DATE_REGEX, "Check-out date must use YYYY-MM-DD format."),
    guests: z.coerce
      .number()
      .int("Guests must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(8, "Maximum occupancy is 8 guests."),
    spa_or_gym_addon: z.boolean().optional().default(false),
    preferred_language: z.enum(["en", "fr"]).optional().default("en"),
    special_requests: z
      .string()
      .trim()
      .max(1000, "Special requests must be under 1,000 characters.")
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
  })
  .superRefine((data, ctx) => {
    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Check-out date must be after check-in date.",
      });
    } else if (nights > 365) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Online reservations support up to 365 nights. Contact us for annual leases.",
      });
    }

    const tier = getApartmentByName(data.apartment_type);
    if (tier && data.guests > tier.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guests"],
        message: `${tier.name} accommodates up to ${tier.maxGuests} guests.`,
      });
    }
  });

export const lookupBookingSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "Enter a valid booking code (e.g. RVE-2026-1001).")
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
    .max(40, "Phone number is too long."),
  sender_email: z
    .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null)),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject.")
    .max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(2000, "Message is too long."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Enter your manager PIN.")
    .max(16, "PIN is too long."),
});

export const adminUpdateStatusSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Manager PIN is required.")
    .max(16, "PIN is too long."),
  record_type: z.enum(["booking", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
    "new",
    "read",
    "in_progress",
    "replied",
    "resolved",
    "archived",
  ]),
});
