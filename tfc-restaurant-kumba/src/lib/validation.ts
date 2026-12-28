import { z } from "zod";

const cartItemSchema = z.object({
  id: z.string().min(1).max(80),
  quantity: z.number().int().min(1).max(30),
});

const baseBookingFields = {
  customer_name: z.string().trim().min(2, "Please enter your full name.").max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please select a time.")
    .max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

const takeawayOrderSchema = z.object({
  ...baseBookingFields,
  booking_mode: z.literal("takeaway"),
  items: z
    .array(cartItemSchema)
    .min(1, "Please add at least one menu item for takeaway pickup."),
});

const deliveryOrderSchema = z.object({
  ...baseBookingFields,
  booking_mode: z.literal("delivery"),
  delivery_address: z
    .string()
    .trim()
    .min(3, "Please provide your Kumba neighborhood or landmark for delivery.")
    .max(200),
  items: z
    .array(cartItemSchema)
    .min(1, "Please add at least one menu item for delivery."),
});

const tableReservationSchema = z.object({
  ...baseBookingFields,
  booking_mode: z.literal("table"),
  guest_count: z.number().int().min(1).max(40),
  seating_zone: z
    .enum(["Main Dining Hall", "Chilled Bar Lounge", "Outdoor Terrace"])
    .default("Main Dining Hall"),
  items: z.array(cartItemSchema).max(30).default([]),
});

export const createBookingSchema = z.union([
  takeawayOrderSchema,
  deliveryOrderSchema,
  tableReservationSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name.").max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email.")
    .optional()
    .or(z.literal("")),
  topic: z
    .enum([
      "Event Catering & Food Trays",
      "Group Table / Birthday Party",
      "Office & Corporate Lunch Order",
      "Football Matchday VIP Bar Table",
      "General Question",
    ])
    .default("Event Catering & Food Trays"),
  guest_estimate: z.string().trim().max(40).optional().or(z.literal("")),
  event_date: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your event or group.")
    .max(1000),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Enter a valid staff PIN.").max(20),
});

export const adminStatusUpdateSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "ready",
    "completed",
    "cancelled",
  ]),
});
