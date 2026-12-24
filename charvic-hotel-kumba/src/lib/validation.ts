import { z } from "zod";
import { ROOM_TIERS, EVENT_PACKAGES } from "./hotel-data";

const roomTitles = ROOM_TIERS.map((r) => r.title) as [string, ...string[]];
const eventTitles = EVENT_PACKAGES.map((e) => e.title) as [string, ...string[]];

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const roomBookingSchema = z
  .object({
    record_kind: z.literal("room"),
    selection_title: z.enum(roomTitles, {
      errorMap: () => ({ message: "Please select a valid Charvic room or suite tier." }),
    }),
    customer_name: z.string().trim().min(2, "Guest full name is required.").max(120),
    customer_phone: z.string().trim().min(7, "A valid phone number is required.").max(30),
    customer_email: z.string().trim().email("A valid email address is required.").max(140),
    scheduled_date: z.string().regex(isoDateRegex, "Check-in date must be YYYY-MM-DD."),
    end_date: z.string().regex(isoDateRegex, "Check-out date must be YYYY-MM-DD."),
    scheduled_time: z.string().trim().min(3).max(20).optional().default("14:00"),
    quantity_or_guests: z.coerce.number().int().min(1, "At least 1 guest required.").max(10),
    airport_shuttle: z.boolean().optional().default(false),
    notes: z.string().trim().max(600).optional().default(""),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.scheduled_date}T00:00:00Z`).getTime();
      const end = new Date(`${data.end_date}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end > start;
    },
    {
      message: "Check-out date must be after check-in date.",
      path: ["end_date"],
    }
  );

export const eventBookingSchema = z.object({
  record_kind: z.literal("event"),
  selection_title: z.enum(eventTitles, {
    errorMap: () => ({ message: "Please select a valid Charvic event package." }),
  }),
  customer_name: z.string().trim().min(2, "Organizer full name is required.").max(120),
  customer_phone: z.string().trim().min(7, "A valid phone number is required.").max(30),
  customer_email: z.string().trim().email("A valid email address is required.").max(140),
  scheduled_date: z.string().regex(isoDateRegex, "Event date must be YYYY-MM-DD."),
  end_date: z.string().regex(isoDateRegex).optional().nullable(),
  scheduled_time: z.string().trim().min(3, "Preferred start time is required.").max(20),
  quantity_or_guests: z.coerce
    .number()
    .int()
    .min(10, "Event bookings require at least 10 guests.")
    .max(500),
  organization: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(800).optional().default(""),
});

// Use z.union (never z.discriminatedUnion with refined schemas)
export const createRecordSchema = z.union([roomBookingSchema, eventBookingSchema]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(5, "Booking code is required.")
    .max(32)
    .transform((val) => val.toUpperCase()),
});

export const inquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Your name is required.").max(120),
  customer_phone: z.string().trim().min(7, "A valid phone number is required.").max(30),
  customer_email: z.string().trim().email("A valid email address is required.").max(140),
  subject: z.string().trim().min(3, "Please provide a brief subject.").max(140),
  message: z.string().trim().min(10, "Please share at least 10 characters in your message.").max(1200),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(16),
});

export const adminStatusUpdateSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(16),
  record_id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum(["pending", "confirmed", "checked_in", "completed", "cancelled"]),
});
