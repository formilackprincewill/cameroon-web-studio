import { z } from "zod";
import { findServiceById } from "@/lib/catalog";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const STUDIO_RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "checked_in",
  "completed",
  "delivered",
  "cancelled",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
] as const;

const baseCustomerFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be under 120 characters."),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp or phone number.")
    .max(30, "Phone number is too long."),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .regex(dateRegex, "Appointment date must be in YYYY-MM-DD format."),
  scheduled_time: z
    .string()
    .regex(timeRegex, "Appointment time must be in HH:MM format."),
  quantity_or_guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(6, "For groups larger than 6, please use the Salon Inquiry form.")
    .default(1),
  stylist_preference: z
    .enum(["Any Available Specialist", "Senior Braider", "Nail Technician", "Esthetician", "Master Barber"])
    .optional(),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be under 1000 characters.")
    .optional(),
};

const singleAppointmentSchema = z
  .object({
    record_kind: z.literal("appointment"),
    service_id: z.string().trim().min(1, "Please select a beauty service."),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    if (!findServiceById(data.service_id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["service_id"],
        message: "Selected service does not exist in the Banaah Beauty Lounge menu.",
      });
    }
  });

const multiServicePackageSchema = z
  .object({
    record_kind: z.literal("package"),
    service_ids: z
      .array(z.string().trim().min(1))
      .min(1, "Please select at least one service for your session.")
      .max(6, "You can combine up to 6 services per booking."),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    for (const id of data.service_ids) {
      if (!findServiceById(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["service_ids"],
          message: `Unknown service selected: ${id}`,
        });
      }
    }
  });

// Use z.union (never z.discriminatedUnion with superRefine)
export const createRecordSchema = z.union([
  singleAppointmentSchema,
  multiServicePackageSchema,
]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Enter a valid Banaah booking code (e.g. BBL-2026-2801).")
    .max(32, "Booking code is too long.")
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name must be under 120 characters."),
  sender_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp or phone number.")
    .max(30, "Phone number is too long."),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter an inquiry topic.")
    .max(140, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your question or beauty request.")
    .max(2000, "Message must be under 2000 characters."),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter your Salon Portal PIN.").max(20),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(4, "Salon Portal PIN is required.").max(20),
    record_type: z.enum(["record", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required."),
    status: z.string().trim().min(1, "Status is required."),
  })
  .superRefine((data, ctx) => {
    if (
      data.record_type === "record" &&
      !(STUDIO_RECORD_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid appointment status. Allowed: ${STUDIO_RECORD_STATUSES.join(", ")}.`,
      });
    }
    if (
      data.record_type === "inquiry" &&
      !(INQUIRY_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid inquiry status. Allowed: ${INQUIRY_STATUSES.join(", ")}.`,
      });
    }
  });
