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

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone or WhatsApp number.")
  .max(30, "Phone number is too long.");

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

const dateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD).");

const timeSchema = z
  .string()
  .trim()
  .min(3, "Please choose a preferred time.")
  .max(20, "Invalid time format.");

const baseCustomerFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  scheduled_date: dateSchema,
  scheduled_time: timeSchema,
  notes: z.string().trim().max(500, "Notes must be under 500 characters.").optional().default(""),
};

const orderItemSchema = z.object({
  id: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(25),
});

const tableReservationSchema = z.object({
  ...baseCustomerFields,
  booking_type: z.literal("table_reservation"),
  guest_count: z.number().int().min(1, "At least 1 guest required.").max(30, "For 30+ guests, please use VIP Lounge or Inquiries."),
  seating_area: z.enum(["main_dining", "cocktail_lounge", "terrace"]).default("main_dining"),
  occasion: z.string().trim().max(80).optional().default("Evening Dining"),
  preorder_items: z.array(orderItemSchema).max(20).optional().default([]),
});

const takeawayOrderSchema = z.object({
  ...baseCustomerFields,
  booking_type: z.literal("takeaway_order"),
  fulfillment_mode: z.enum(["pickup", "buea_delivery"]).default("pickup"),
  delivery_address: z.string().trim().max(200).optional().default(""),
  items: z
    .array(orderItemSchema)
    .min(1, "Please add at least one dish or drink to your takeaway order.")
    .max(30),
});

const vipLoungeSchema = z.object({
  ...baseCustomerFields,
  booking_type: z.literal("vip_lounge"),
  package_id: z.string().trim().min(1, "Please select a VIP lounge package."),
  guest_count: z.number().int().min(2, "VIP bookings require at least 2 guests.").max(40),
  occasion: z.string().trim().max(100).optional().default("VIP Lounge Night"),
});

export const createBookingSchema = z.union([
  tableReservationSchema,
  takeawayOrderSchema,
  vipLoungeSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  topic: z
    .enum([
      "Private Dining & Events",
      "Birthday / Celebration",
      "Corporate Dinner",
      "Live Music & Lounge",
      "General Question",
    ])
    .default("Private Dining & Events"),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your inquiry.")
    .max(1200, "Message is too long."),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(12),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
