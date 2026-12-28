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
  .min(3, "Please select a preferred time.")
  .max(20, "Invalid time format.");

const viewingBookingSchema = z.object({
  booking_type: z.literal("viewing"),
  item_id: z.string().trim().min(2, "Please select a property to view."),
  customer_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  scheduled_date: dateSchema,
  scheduled_time: timeSchema,
  visit_mode: z.enum(["in_person", "whatsapp_video"]).default("in_person"),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

const rentalBookingSchema = z.object({
  booking_type: z.literal("rental"),
  item_id: z.string().trim().min(2, "Please select a vehicle to reserve."),
  customer_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  scheduled_date: dateSchema,
  scheduled_time: timeSchema,
  rental_days: z.coerce.number().int().min(1, "Minimum 1 rental day.").max(60),
  driver_option: z.enum(["with_chauffeur", "self_drive"]).default("with_chauffeur"),
  pickup_location: z
    .string()
    .trim()
    .min(2, "Please specify pickup location.")
    .max(160)
    .default("Molyko–Buea Town Office"),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const createBookingSchema = z.union([
  viewingBookingSchema,
  rentalBookingSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  customer_phone: phoneSchema,
  customer_email: emailSchema,
  topic: z.enum([
    "List My Property (Landlord)",
    "Corporate / NGO Relocation",
    "Land Verification & Purchase",
    "Long-Term Fleet Contract",
    "General Agency Inquiry",
  ]),
  property_location: z.string().trim().max(140).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your staff PIN.").max(20),
  reference_code: z.string().trim().min(4, "Reference code is required."),
  status: z.enum(RECORD_STATUSES),
});
