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
  .min(8, "Please enter a valid Cameroon or international phone number.")
  .max(25, "Phone number is too long.");

const optionalEmailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.")
  .optional()
  .or(z.literal(""));

const baseBookingFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid appointment date."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Please choose a preferred time slot.")
    .max(30),
  vehicle_id: z.string().trim().min(2, "Please select a vehicle or package."),
  payment_preference: z
    .enum(["cash_bank", "installment_plan", "trade_in_topup", "undecided"])
    .default("cash_bank"),
  notes: z.string().trim().max(600).optional().default(""),
};

export const showroomBookingSchema = z.object({
  ...baseBookingFields,
  record_kind: z.enum(["inspection", "test_drive"]),
  bring_mechanic: z.boolean().optional().default(false),
});

export const preOrderBookingSchema = z.object({
  ...baseBookingFields,
  record_kind: z.literal("pre_order"),
  target_budget_xaf: z.coerce
    .number()
    .int()
    .min(4000000, "Minimum import budget is 4,000,000 XAF.")
    .max(150000000, "Budget exceeds online cap; please contact us directly.")
    .optional(),
  sourcing_market: z
    .enum(["USA / Canada", "Dubai (Gulf Spec)", "Europe (Belgium / Germany)", "Any Best Value"])
    .optional()
    .default("USA / Canada"),
});

export const createBookingSchema = z.union([
  showroomBookingSchema,
  preOrderBookingSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: optionalEmailSchema,
  topic: z.enum([
    "Trade-In Valuation",
    "Custom Import Sourcing",
    "Financing & Installments",
    "Fleet / Corporate Order",
    "General Showroom Inquiry",
  ]),
  current_vehicle: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about the vehicle or request.")
    .max(1200),
});

export const adminAuthSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "PIN must be at least 4 characters.")
    .max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
