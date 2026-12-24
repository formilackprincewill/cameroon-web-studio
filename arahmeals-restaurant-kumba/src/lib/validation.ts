import { z } from "zod";

export const orderItemInputSchema = z.object({
  id: z.string().trim().min(1, "Item ID is required"),
  qty: z
    .number()
    .int("Quantity must be a whole number")
    .min(1, "Minimum quantity is 1")
    .max(50, "Maximum quantity per item is 50"),
});

export const createOrderSchema = z
  .object({
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(120, "Name must be 120 characters or fewer."),
    customer_phone: z
      .string()
      .trim()
      .min(6, "Please enter a valid phone or WhatsApp number.")
      .max(40, "Phone number must be 40 characters or fewer."),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(120)
      .optional()
      .or(z.literal("")),
    fulfillment_type: z.enum(["delivery", "pickup"]),
    delivery_zone_id: z.string().trim().optional(),
    delivery_address: z
      .string()
      .trim()
      .max(300, "Address must be 300 characters or fewer.")
      .optional()
      .or(z.literal("")),
    items: z
      .array(orderItemInputSchema)
      .min(1, "Please add at least one dish to your order.")
      .max(25, "Too many distinct line items in a single order."),
    notes: z
      .string()
      .trim()
      .max(500, "Kitchen notes must be 500 characters or fewer.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.fulfillment_type === "delivery") {
      if (!data.delivery_zone_id || data.delivery_zone_id === "pickup-bisec") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["delivery_zone_id"],
          message: "Please select your Kumba delivery neighborhood.",
        });
      }
      if (!data.delivery_address || data.delivery_address.trim().length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["delivery_address"],
          message:
            "Please provide a street address or Kumba landmark for our rider.",
        });
      }
    }
  });

export const lookupOrderSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter a valid order code (e.g., ARM-2026-501).")
    .max(32, "Order code is too long."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Please enter a reachable phone or WhatsApp number.")
    .max(40, "Phone number must be 40 characters or fewer."),
  sender_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120)
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please specify the event type or subject.")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more about your event or inquiry (min 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Kitchen PIN must be at least 4 characters.")
    .max(20, "Invalid PIN length."),
});

export const ALLOWED_BOOKING_STATUSES = [
  "pending",
  "preparing",
  "out_for_delivery",
  "delivered",
  "cancelled",
] as const;

export const ALLOWED_INQUIRY_STATUSES = [
  "new",
  "contacted",
  "in_progress",
  "replied",
  "resolved",
  "archived",
] as const;

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(4).max(20),
    record_type: z.enum(["booking", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required"),
    status: z.string().trim().min(1, "Target status is required"),
  })
  .superRefine((data, ctx) => {
    if (
      data.record_type === "booking" &&
      !(ALLOWED_BOOKING_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid order status. Allowed: ${ALLOWED_BOOKING_STATUSES.join(", ")}`,
      });
    }
    if (
      data.record_type === "inquiry" &&
      !(ALLOWED_INQUIRY_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: `Invalid inquiry status. Allowed: ${ALLOWED_INQUIRY_STATUSES.join(", ")}`,
      });
    }
  });
