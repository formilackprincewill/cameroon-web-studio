import { z } from "zod";
import { BOOKING_STATUSES, EVENT_OFFERINGS, ROOM_OFFERINGS } from "@/lib/hotel-data";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

const roomIds = ROOM_OFFERINGS.map((r) => r.id) as [string, ...string[]];
const eventIds = EVENT_OFFERINGS.map((e) => e.id) as [string, ...string[]];

const baseCustomerFields = {
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter the guest's full name.")
    .max(120, "Name is too long."),
  customerPhone: z
    .string()
    .trim()
    .min(6, "Please provide a valid phone or WhatsApp number.")
    .max(40, "Phone number is too long."),
  customerEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(600, "Notes must be under 600 characters.").optional(),
};

export const roomBookingSchema = z
  .object({
    recordKind: z.literal("room"),
    itemId: z.enum(roomIds, {
      errorMap: () => ({ message: "Please select a valid room or suite." }),
    }),
    checkInDate: z.string().regex(dateRegex, "Check-in date must be YYYY-MM-DD."),
    checkOutDate: z.string().regex(dateRegex, "Check-out date must be YYYY-MM-DD."),
    guests: z.coerce.number().int().min(1, "At least 1 guest is required.").max(6, "Max 6 guests per room."),
    ...baseCustomerFields,
  })
  .refine(
    (data) => {
      const start = new Date(`${data.checkInDate}T00:00:00Z`).getTime();
      const end = new Date(`${data.checkOutDate}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end > start;
    },
    {
      message: "Check-out date must be after check-in date.",
      path: ["checkOutDate"],
    }
  );

export const eventBookingSchema = z.object({
  recordKind: z.literal("event"),
  itemId: z.enum(eventIds, {
    errorMap: () => ({ message: "Please select a valid conference or cabaret package." }),
  }),
  eventDate: z.string().regex(dateRegex, "Event date must be YYYY-MM-DD."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Quantity must be at least 1.")
    .max(14, "Maximum 14 days or tables per online request."),
  guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(250, "Please contact reception directly for groups over 250."),
  ...baseCustomerFields,
});

export const createRecordSchema = z.union([roomBookingSchema, eventBookingSchema]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z.string().trim().min(6, "Please provide a valid phone number.").max(40),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(2, "Please enter a subject.").max(140),
  message: z.string().trim().min(5, "Please include a short message.").max(1500),
});

export const lookupQuerySchema = z.object({
  ref: z
    .string()
    .trim()
    .min(4, "Enter a valid booking reference (e.g. MLH-2026-2301).")
    .max(40),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(20),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(20),
  referenceCode: z.string().trim().min(4, "Booking reference is required.").max(40),
  status: z.enum(BOOKING_STATUSES),
});
