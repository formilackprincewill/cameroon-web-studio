import { z } from "zod";

const baseCustomerFields = {
  customer_name: z.string().trim().min(2, "Please enter your full name.").max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid Cameroon phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  delivery_mode: z.enum(["pickup", "molyko_ub", "buea_town"]),
  delivery_address: z.string().trim().max(200).optional().or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date (YYYY-MM-DD)."),
  scheduled_time: z.string().trim().min(2, "Please select a preferred time.").max(30),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

const menuOrderSchema = z.object({
  ...baseCustomerFields,
  order_type: z.literal("menu_order"),
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1, "Please add at least one pastry or cake to your order box."),
});

const customCakeSchema = z.object({
  ...baseCustomerFields,
  order_type: z.literal("custom_cake"),
  cake_size: z.string().min(1, "Please select a cake size."),
  cake_flavor: z.string().min(1, "Please select a sponge flavor."),
  cake_frosting: z.string().min(1, "Please select a frosting finish."),
  inscription: z.string().trim().max(80).optional().or(z.literal("")),
  color_theme: z.string().trim().max(80).optional().or(z.literal("")),
  extras: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.number().int().min(1).max(30),
      })
    )
    .optional(),
});

// Use z.union (never z.discriminatedUnion) so .refine() works cleanly in Zod
export const createBookingSchema = z
  .union([menuOrderSchema, customCakeSchema])
  .refine(
    (data) =>
      data.delivery_mode === "pickup" ||
      (data.delivery_address && data.delivery_address.trim().length >= 3),
    {
      message: "Please provide your Molyko / Buea delivery address or landmark.",
      path: ["delivery_address"],
    }
  );

export const createInquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name.").max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Please enter your phone or WhatsApp number.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  event_type: z.string().trim().min(2, "Please choose an occasion.").max(80),
  event_date: z.string().trim().max(30).optional().or(z.literal("")),
  guest_count: z.coerce.number().int().min(10).max(2000).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a bit about your event, flavors, or design inspiration.")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Enter a valid staff PIN.").max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(12),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]),
});
