import { z } from "zod";
import {
  calculateNights,
  findBanquetById,
  findRoomById,
} from "@/lib/catalog";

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

export type StudioRecordStatus = (typeof STUDIO_RECORD_STATUSES)[number];

export const INQUIRY_STATUSES = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

const baseCustomerFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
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
  notes: z.string().trim().max(1000, "Notes must be under 1000 characters.").optional(),
};

const roomReservationSchema = z
  .object({
    record_kind: z.literal("room"),
    offering_id: z.string().trim().min(1, "Please select a room category."),
    scheduled_date: z
      .string()
      .regex(dateRegex, "Check-in date must be YYYY-MM-DD."),
    end_date: z
      .string()
      .regex(dateRegex, "Check-out date must be YYYY-MM-DD."),
    scheduled_time: z
      .string()
      .regex(timeRegex, "Arrival time must be HH:MM.")
      .optional(),
    quantity_or_guests: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(16, "For more than 16 guests, please contact reception directly."),
    room_count: z.coerce
      .number()
      .int()
      .min(1, "Select at least 1 room.")
      .max(6, "Maximum 6 rooms per online reservation.")
      .default(1),
    kitchen_request: z.string().trim().max(300).optional(),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    const room = findRoomById(data.offering_id);
    if (!room) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["offering_id"],
        message: "Selected room category is not available.",
      });
    }

    const nights = calculateNights(data.scheduled_date, data.end_date);
    if (nights < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["end_date"],
        message: "Check-out date must be at least 1 night after check-in.",
      });
    } else if (nights > 60) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["end_date"],
        message: "Online stays are limited to 60 nights. Contact reception for extended leases.",
      });
    }

    if (room && data.quantity_or_guests > room.maxGuests * data.room_count) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity_or_guests"],
        message: `${data.room_count} × ${room.title} accommodates up to ${
          room.maxGuests * data.room_count
        } guests.`,
      });
    }
  });

const banquetReservationSchema = z
  .object({
    record_kind: z.literal("banquet"),
    offering_id: z.string().trim().min(1, "Please select a banquet package."),
    scheduled_date: z
      .string()
      .regex(dateRegex, "Event date must be YYYY-MM-DD."),
    end_date: z
      .string()
      .regex(dateRegex, "End date must be YYYY-MM-DD.")
      .optional()
      .or(z.literal("")),
    scheduled_time: z
      .string()
      .regex(timeRegex, "Event start time must be HH:MM.")
      .default("10:00"),
    quantity_or_guests: z.coerce
      .number()
      .int()
      .min(10, "Banquet events require at least 10 guests.")
      .max(250, "Maximum hall capacity is 250 guests."),
    event_type: z
      .string()
      .trim()
      .min(2, "Please specify the event type.")
      .max(80)
      .default("Corporate Seminar"),
    catering_preference: z.string().trim().max(300).optional(),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    const pkg = findBanquetById(data.offering_id);
    if (!pkg) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["offering_id"],
        message: "Selected banquet package is not available.",
      });
      return;
    }

    if (data.quantity_or_guests > pkg.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity_or_guests"],
        message: `${pkg.title} accommodates up to ${pkg.maxGuests} guests.`,
      });
    }

    if (data.end_date) {
      const span = calculateNights(data.scheduled_date, data.end_date);
      if (span < 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["end_date"],
          message: "Event end date cannot be earlier than the event date.",
        });
      }
    }
  });

export const createRecordSchema = z.union([
  roomReservationSchema,
  banquetReservationSchema,
]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Enter a valid Capitol Hotel booking code (e.g. CAP-2026-1301).")
    .max(32, "Booking code is too long.")
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please provide a valid phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject.")
    .max(140),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your inquiry.")
    .max(2000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Enter your admin PIN.").max(20),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(4, "Admin PIN is required.").max(20),
    record_type: z.enum(["record", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required."),
    status: z.string().trim().min(1, "Target status is required."),
  })
  .superRefine((data, ctx) => {
    if (
      data.record_type === "record" &&
      !(STUDIO_RECORD_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid reservation status. Must be one of: ${STUDIO_RECORD_STATUSES.join(", ")}.`,
      });
    }
    if (
      data.record_type === "inquiry" &&
      !(INQUIRY_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid inquiry status. Must be one of: ${INQUIRY_STATUSES.join(", ")}.`,
      });
    }
  });
