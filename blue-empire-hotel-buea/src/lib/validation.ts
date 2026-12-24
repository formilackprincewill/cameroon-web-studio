import { z } from "zod";
import { calculateNights, findAuthoritativeSelection } from "./hotel-data";

const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidIsoDate(val: string): boolean {
  if (!ISO_DATE_REGEX.test(val)) return false;
  const [y, m, d] = val.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

const optionalEmail = z
  .union([z.string().trim().email("Please enter a valid email address").max(160), z.literal(""), z.null(), z.undefined()])
  .transform((val) => (val && val.trim().length > 0 ? val.trim() : null));

const optionalShortText = (maxLen: number) =>
  z
    .union([z.string().trim().max(maxLen), z.literal(""), z.null(), z.undefined()])
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : null));

export const createBookingSchema = z
  .object({
    booking_kind: z.enum(["room", "rooftop"]),
    guest_name: z
      .string()
      .trim()
      .min(2, "Guest name must be at least 2 characters.")
      .max(120, "Guest name must be 120 characters or fewer."),
    guest_phone: z
      .string()
      .trim()
      .min(6, "Please provide a valid phone or WhatsApp number.")
      .max(40, "Phone number must be 40 characters or fewer."),
    guest_email: optionalEmail,
    selection_name: z
      .string()
      .trim()
      .min(2, "Please select a room or rooftop experience.")
      .max(160),
    check_in: z
      .string()
      .trim()
      .refine(isValidIsoDate, "Please select a valid check-in / visit date (YYYY-MM-DD)."),
    check_out: z
      .union([z.string().trim(), z.null(), z.undefined()])
      .transform((val) => (val && val.trim().length > 0 ? val.trim() : null)),
    preferred_time: optionalShortText(30),
    guests: z.coerce
      .number()
      .int("Guest count must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(20, "Maximum 20 guests per online reservation."),
    special_requests: optionalShortText(800),
  })
  .superRefine((data, ctx) => {
    const selection = findAuthoritativeSelection(
      data.booking_kind,
      data.selection_name
    );

    if (!selection) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["selection_name"],
        message:
          data.booking_kind === "room"
            ? "Selected room tier is not recognized."
            : "Selected rooftop table option is not recognized.",
      });
    } else if (data.guests > selection.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guests"],
        message: `${selection.name} accommodates up to ${selection.maxGuests} guests.`,
      });
    }

    if (data.booking_kind === "room") {
      if (!data.check_out || !isValidIsoDate(data.check_out)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["check_out"],
          message: "Please select a valid check-out date for room stays.",
        });
      } else {
        const nights = calculateNights(data.check_in, data.check_out);
        if (nights < 1) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["check_out"],
            message: "Check-out date must be at least 1 night after check-in.",
          });
        } else if (nights > 90) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["check_out"],
            message: "Online room stays cannot exceed 90 nights.",
          });
        }
      }
    } else {
      if (!data.preferred_time) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferred_time"],
          message: "Please choose your preferred arrival time for rooftop seating.",
        });
      }
    }
  });

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Please provide a valid phone or WhatsApp number.")
    .max(40),
  sender_email: optionalEmail,
  subject: z
    .string()
    .trim()
    .min(2, "Please choose or enter an inquiry subject.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your request.")
    .max(2000),
});

export const lookupCodeSchema = z
  .string()
  .trim()
  .min(4, "Please enter a valid booking reference code.")
  .max(40, "Booking code is too long.")
  .transform((s) => s.toUpperCase());

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(3, "Please enter the manager PIN.")
    .max(32, "PIN is too long."),
});

export const BOOKING_STATUS_VALUES = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

export const INQUIRY_STATUS_VALUES = [
  "new",
  "read",
  "replied",
  "resolved",
  "archived",
] as const;

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(3, "Manager PIN is required.").max(32),
    record_type: z.enum(["booking", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required.").max(80),
    status: z.string().trim().min(2).max(40),
  })
  .superRefine((data, ctx) => {
    if (
      data.record_type === "booking" &&
      !(BOOKING_STATUS_VALUES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid booking status. Allowed: ${BOOKING_STATUS_VALUES.join(", ")}`,
      });
    }
    if (
      data.record_type === "inquiry" &&
      !(INQUIRY_STATUS_VALUES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid inquiry status. Allowed: ${INQUIRY_STATUS_VALUES.join(", ")}`,
      });
    }
  });
