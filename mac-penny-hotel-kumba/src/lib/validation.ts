import { z } from "zod";
import { calculateNights, getRoomByIdOrName } from "./rooms";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const bookingSchema = z
  .object({
    room_type: z
      .string()
      .trim()
      .min(1, "Please select a room tier.")
      .refine((val) => Boolean(getRoomByIdOrName(val)), {
        message: "Selected room tier is invalid.",
      }),
    check_in: z
      .string()
      .trim()
      .regex(isoDateRegex, "Check-in date must be in YYYY-MM-DD format."),
    check_out: z
      .string()
      .trim()
      .regex(isoDateRegex, "Check-out date must be in YYYY-MM-DD format."),
    guests: z.coerce
      .number()
      .int("Number of guests must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(4, "Maximum occupancy per room is 4 guests."),
    guest_name: z
      .string()
      .trim()
      .min(2, "Please enter the guest full name (at least 2 characters).")
      .max(120, "Guest name is too long."),
    guest_phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone or WhatsApp number.")
      .max(30, "Phone number is too long."),
    guest_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    special_requests: z
      .string()
      .trim()
      .max(800, "Special requests must be under 800 characters.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Check-out date must be at least 1 night after check-in.",
      });
    }
    if (nights > 60) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message:
          "For stays longer than 60 nights, please use our Group & Extended Stay Inquiry form.",
      });
    }

    const room = getRoomByIdOrName(data.room_type);
    if (room && data.guests > room.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guests"],
        message: `${room.name} accommodates up to ${room.maxGuests} guest${room.maxGuests > 1 ? "s" : ""}. Please choose a Mini Suite or Executive Suite for larger parties.`,
      });
    }
  });

export type BookingInput = z.infer<typeof bookingSchema>;

export const inquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  sender_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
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
    .min(2, "Please enter a subject.")
    .max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your stay or group inquiry.")
    .max(1500, "Message is too long."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const lookupSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter a valid booking code (e.g., MPH-2026-201).")
    .max(40, "Booking code is too long.")
    .transform((v) => v.toUpperCase()),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(3, "Please enter the Front-Desk PIN.")
    .max(20, "PIN is too long."),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(3, "Front-Desk PIN is required.").max(20),
  record_type: z.enum(["booking", "inquiry"]),
  id: z.union([z.string().trim().min(1), z.number()]).transform((v) => String(v)),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
    "new",
    "replied",
    "archived",
  ]),
});
