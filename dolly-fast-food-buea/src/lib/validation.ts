import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().min(1, "Item ID is required"),
  quantity: z.number().int().min(1).max(30),
});

const baseOrderSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon phone/WhatsApp number")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  scheduled_time: z
    .string()
    .trim()
    .min(2, "Please choose a preferred time")
    .max(30),
  items: z
    .array(orderItemSchema)
    .min(1, "Please add at least one item to your order"),
  notes: z.string().trim().max(400).optional().or(z.literal("")),
});

const deliveryOrderSchema = baseOrderSchema.extend({
  fulfillment_mode: z.literal("delivery"),
  delivery_zone_id: z.string().min(1, "Please select a Buea delivery zone"),
  delivery_address: z
    .string()
    .trim()
    .min(4, "Please enter your street, hostel, or landmark in Buea")
    .max(220),
});

const pickupOrderSchema = baseOrderSchema.extend({
  fulfillment_mode: z.literal("pickup"),
  delivery_zone_id: z.string().optional().or(z.literal("")),
  delivery_address: z.string().optional().or(z.literal("")),
});

export const createBookingSchema = z.union([
  deliveryOrderSchema,
  pickupOrderSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or organization")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  event_type: z
    .string()
    .trim()
    .min(2, "Please choose an event or catering type")
    .max(80),
  guest_count: z.coerce.number().int().min(10).max(2000).optional(),
  event_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your bulk order or campus event")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Enter a valid staff PIN").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Enter a valid staff PIN").max(20),
  reference_code: z.string().trim().min(4, "Reference code is required").max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
