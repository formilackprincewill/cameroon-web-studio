import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().min(2, "Item ID is required"),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Quantity must be at least 1")
    .max(100, "Maximum 100 units per line item"),
});

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120),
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
  delivery_zone: z.enum([
    "kumba_pickup",
    "kumba_delivery",
    "buea_limbe",
    "douala",
  ]),
  delivery_address: z
    .string()
    .trim()
    .min(3, "Please enter a pickup note or delivery address")
    .max(240),
  recipient_name: z.string().trim().max(120).optional().or(z.literal("")),
  recipient_phone: z.string().trim().max(30).optional().or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid preferred date"),
  scheduled_time: z
    .string()
    .trim()
    .min(2, "Please select a preferred time window")
    .max(40),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z
    .array(orderItemSchema)
    .min(1, "Please add at least one food item to your order")
    .max(25),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or organization")
    .max(120),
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
  topic: z.enum([
    "Wholesale & Retail Restock",
    "Diaspora Family Supply Plan",
    "Corporate / NGO / School Supply",
    "Export & Vacuum-Packed Agro Goods",
    "General Supply Inquiry",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your supply requirements")
    .max(1200),
});

export const adminAuthSchema = z.object({
  pin: z.string().trim().min(4, "PIN must be at least 4 characters").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "PIN is required").max(20),
  reference_code: z.string().trim().min(4, "Reference code is required").max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type AdminUpdateStatusInput = z.infer<typeof adminUpdateStatusSchema>;
