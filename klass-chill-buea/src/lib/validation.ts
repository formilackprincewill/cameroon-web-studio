import { z } from "zod";
import {
  findDeliveryZoneById,
  findMenuItemById,
  findTableById,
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
  notes: z
    .string()
    .trim()
    .max(1000, "Notes must be under 1000 characters.")
    .optional(),
};

const tableReservationSchema = z
  .object({
    record_kind: z.literal("table"),
    offering_id: z.string().trim().min(1, "Please choose a lounge table."),
    scheduled_date: z
      .string()
      .regex(dateRegex, "Reservation date must be YYYY-MM-DD."),
    scheduled_time: z
      .string()
      .regex(timeRegex, "Arrival time must be HH:MM.")
      .default("19:00"),
    quantity_or_guests: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(20, "For parties over 20 guests, please use the Private Events form."),
    vibe_preference: z
      .enum(["Karaoke Stage", "VR Gaming", "Board Games & Chill", "Birthday Setup"])
      .optional(),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    const table = findTableById(data.offering_id);
    if (!table) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["offering_id"],
        message: "Selected VIP table or booth package does not exist.",
      });
      return;
    }

    if (data.quantity_or_guests > table.maxGuests) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity_or_guests"],
        message: `${table.name} seats up to ${table.maxGuests} guests.`,
      });
    }
  });

const foodOrderItemSchema = z.object({
  id: z.string().trim().min(1, "Item ID is required."),
  qty: z.coerce
    .number()
    .int()
    .min(1, "Minimum quantity is 1.")
    .max(30, "Maximum quantity per item is 30."),
});

const foodOrderSchema = z
  .object({
    record_kind: z.literal("order"),
    items: z
      .array(foodOrderItemSchema)
      .min(1, "Please add at least one grill, dish, or cocktail to your order."),
    fulfillment_type: z.enum(["pickup", "delivery"]).default("pickup"),
    delivery_zone_id: z.string().trim().min(1, "Please select pickup or a Buea delivery area."),
    delivery_address: z.string().trim().max(260).optional(),
    scheduled_date: z
      .string()
      .regex(dateRegex, "Order date must be YYYY-MM-DD."),
    scheduled_time: z
      .string()
      .regex(timeRegex, "Preferred time must be HH:MM.")
      .default("18:30"),
    ...baseCustomerFields,
  })
  .superRefine((data, ctx) => {
    for (const item of data.items) {
      if (!findMenuItemById(item.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["items"],
          message: `Unknown menu item selected: ${item.id}`,
        });
      }
    }

    const zone = findDeliveryZoneById(data.delivery_zone_id);
    if (!zone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["delivery_zone_id"],
        message: "Selected fulfillment zone is not valid.",
      });
      return;
    }

    if (zone.fulfillmentType !== data.fulfillment_type) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["delivery_zone_id"],
        message: "Selected delivery zone does not match fulfillment method.",
      });
    }

    if (
      data.fulfillment_type === "delivery" &&
      (!data.delivery_address || data.delivery_address.trim().length < 4)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["delivery_address"],
        message: "Please provide a Buea landmark or street address for delivery.",
      });
    }
  });

// Use z.union (never z.discriminatedUnion with superRefine/effects)
export const createRecordSchema = z.union([
  tableReservationSchema,
  foodOrderSchema,
]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Enter a valid Klass Chill code (e.g. KLC-2026-2201).")
    .max(32, "Tracking code is too long.")
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid WhatsApp or phone number.")
    .max(30),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please choose or enter an event subject.")
    .max(140),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few details about your event or group inquiry.")
    .max(2000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Enter your Lounge Portal PIN.").max(20),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(4, "Lounge Portal PIN is required.").max(20),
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
        message: `Invalid record status. Must be one of: ${STUDIO_RECORD_STATUSES.join(", ")}.`,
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
