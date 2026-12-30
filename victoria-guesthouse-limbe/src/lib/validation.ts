import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    customer_name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(120, "Name is too long."),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone or WhatsApp number.")
      .max(40, "Phone number is too long."),
    customer_email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .optional()
      .or(z.literal("")),
    room_id: z.string().trim().min(1, "Please select a room or suite."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Check-in date must be YYYY-MM-DD."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Check-out date must be YYYY-MM-DD."),
    guest_count: z.coerce
      .number()
      .int()
      .min(1, "At least 1 guest is required.")
      .max(8, "Maximum 8 guests per direct reservation."),
    arrival_time: z
      .string()
      .trim()
      .max(20)
      .optional()
      .default("14:00"),
    airport_pickup: z.boolean().optional().default(false),
    coast_tour: z.boolean().optional().default(false),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.check_in}T00:00:00Z`).getTime();
      const end = new Date(`${data.check_out}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end > start;
    },
    {
      message: "Check-out date must be after check-in date.",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your name or organization contact.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  inquiry_type: z
    .enum([
      "Group Stay",
      "Corporate Retreat",
      "Long-Stay Rate",
      "Event & Custom Request",
    ])
    .default("Group Stay"),
  group_size: z.string().trim().max(40).optional().default(""),
  preferred_dates: z.string().trim().max(80).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your stay or group needs.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Please enter a valid 4+ digit staff PIN.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Staff PIN is required.").max(20),
  record_type: z.enum(["record", "inquiry"]).default("record"),
  id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
  ]),
});
