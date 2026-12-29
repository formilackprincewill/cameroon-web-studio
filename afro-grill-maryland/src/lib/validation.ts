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

const baseCustomerSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid US or WhatsApp phone number.")
    .max(40, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred pickup, table, or event time.")
    .max(30),
  notes: z.string().trim().max(600, "Notes must be under 600 characters.").optional().default(""),
});

export const orderBookingSchema = baseCustomerSchema.extend({
  record_kind: z.literal("order"),
  service_mode: z.enum(["takeout", "dine_in", "catering_pickup"]),
  guest_count: z.coerce.number().int().min(1).max(200).default(2),
  items: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        quantity: z.coerce.number().int().min(1).max(50),
      })
    )
    .min(1, "Please add at least one menu dish or catering tray to your order."),
});

export const eventBookingSchema = baseCustomerSchema.extend({
  record_kind: z.literal("event"),
  package_id: z.string().trim().min(1, "Please select a catering package."),
  event_type: z
    .string()
    .trim()
    .min(2, "Please select or describe your event type.")
    .max(80),
  event_location: z
    .string()
    .trim()
    .min(2, "Please provide your event city or venue in the DMV.")
    .max(160),
  guest_count: z.coerce
    .number()
    .int()
    .min(20, "Full-service event catering starts at 20 guests.")
    .max(600, "For events over 600 guests, please submit a custom quote inquiry."),
});

// Use z.union (never z.discriminatedUnion)
export const createBookingSchema = z.union([
  orderBookingSchema,
  eventBookingSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  event_type: z.string().trim().min(2).max(80).default("Wedding & Reception Catering"),
  event_date: z.string().trim().max(40).optional().default(""),
  guest_count: z.coerce.number().int().min(10).max(2000).optional(),
  venue_city: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your event, menu preferences, or questions.")
    .max(1500),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your 4-digit staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
