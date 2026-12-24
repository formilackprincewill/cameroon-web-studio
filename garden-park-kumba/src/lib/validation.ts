import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().min(1, "Menu item ID is required"),
  quantity: z.number().int().min(1).max(50),
});

export const orderRecordSchema = z.object({
  record_kind: z.literal("order"),
  customer_name: z.string().trim().min(2, "Please enter your full name").max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon or WhatsApp phone number")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
  service_mode: z.enum(["takeaway", "garden_table", "delivery"]),
  scheduled_date: z.string().trim().min(4, "Please choose a date"),
  scheduled_time: z.string().trim().min(3, "Please choose a time"),
  guest_count: z.number().int().min(1).max(30).optional().default(2),
  items: z
    .array(orderItemSchema)
    .min(1, "Please select at least one menu item"),
  notes: z.string().trim().max(500).optional().default(""),
});

export const eventRecordSchema = z.object({
  record_kind: z.literal("event"),
  customer_name: z.string().trim().min(2, "Please enter your full name").max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon or WhatsApp phone number")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
  package_id: z.string().min(1).default("garden-party-catering"),
  event_type: z
    .string()
    .trim()
    .min(2, "Please select or enter an event type")
    .max(80),
  scheduled_date: z.string().trim().min(4, "Please choose an event date"),
  scheduled_time: z.string().trim().min(3, "Please choose a start time"),
  guest_count: z.number().int().min(10, "Minimum 10 guests for garden events").max(300),
  notes: z.string().trim().max(800).optional().default(""),
});

export const createRecordSchema = z.union([
  orderRecordSchema,
  eventRecordSchema,
]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const createInquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name").max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
  topic: z.string().trim().min(2).max(80).default("General Dining Inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "PIN is required").max(20),
});

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "PIN is required").max(20),
  reference_code: z.string().trim().min(4, "Reference code is required").max(40),
  status: z.enum(RECORD_STATUSES),
});
