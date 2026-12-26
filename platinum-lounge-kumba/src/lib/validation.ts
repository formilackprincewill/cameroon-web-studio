import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().min(2),
  quantity: z.number().int().min(1).max(20),
});

const baseCustomerSchema = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid Cameroon phone or WhatsApp number.")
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
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose an arrival or delivery time.")
    .max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

const grillOrderSchema = z.object({
  record_kind: z.literal("order"),
  ...baseCustomerSchema,
  service_mode: z.enum(["lounge_table", "vip_pickup", "kumba_delivery"]),
  guest_count: z.number().int().min(1).max(30),
  items: z
    .array(orderItemSchema)
    .min(1, "Please select at least one grill, cocktail, or bottle item."),
});

const vipBoothBookingSchema = z.object({
  record_kind: z.literal("vip_booth"),
  ...baseCustomerSchema,
  booth_id: z.string().min(2, "Please select a VIP booth package."),
  occasion: z
    .string()
    .trim()
    .min(2, "Please specify the occasion (e.g. Birthday, VIP Night Out).")
    .max(80),
  guest_count: z.number().int().min(1).max(50),
});

export const createBookingSchema = z.union([
  grillOrderSchema,
  vipBoothBookingSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter your phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  event_type: z
    .string()
    .trim()
    .min(2, "Please select an inquiry topic.")
    .max(80),
  estimated_guests: z.number().int().min(1).max(300).optional(),
  preferred_date: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your party or request.")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "PIN must be at least 4 characters.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "preparing",
    "completed",
    "cancelled",
  ]),
});
