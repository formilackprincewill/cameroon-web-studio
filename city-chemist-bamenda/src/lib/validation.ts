import { z } from "zod";

export const createOrderSchema = z.object({
  item_id: z.string().trim().min(1, "Please select a catalog pack or prescription service."),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Minimum quantity is 1.")
    .max(20, "For bulk orders above 20 units, please use the Corporate Inquiry form."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter the patient or customer full name.")
    .max(120, "Name is too long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid pickup date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred pickup window.")
    .max(60),
  fulfillment_mode: z
    .enum(["counter_pickup", "representative_pickup", "bamenda_dispatch"])
    .default("counter_pickup"),
  has_prescription: z.boolean().default(false),
  prescription_details: z.string().trim().max(500).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(4, "Please enter a valid order code (e.g. CCP-2027-8901).")
    .max(40, "Order code is too long."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number.")
    .max(30),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Please choose an inquiry topic.").max(140),
  message: z
    .string()
    .trim()
    .min(8, "Please include medication names, dosage, or your inquiry details.")
    .max(1500),
});

export const adminGetSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Please enter a valid 4+ digit Staff Portal PIN.")
    .max(20),
});

export const adminPatchSchema = z.object({
  pin: z.string().trim().min(4, "Valid Staff Portal PIN required.").max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required."),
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
