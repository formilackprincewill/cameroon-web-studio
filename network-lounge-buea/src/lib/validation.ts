import { z } from "zod";
import { MENU_BY_ID, VIP_TABLE_BY_ID } from "./catalog";

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Please enter a valid Cameroon or international phone number.")
  .max(25, "Phone number is too long.")
  .regex(/^[+0-9()\-\s]+$/, "Phone number may only contain digits, spaces, and +, -, ( ).");

const optionalEmailSchema = z
  .union([z.string().trim().email("Please enter a valid email address."), z.literal("")])
  .optional()
  .transform((v) => (v && v.length > 0 ? v : null));

const dateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format.");

const orderItemInputSchema = z.object({
  id: z.string().trim().min(1),
  quantity: z.number().int().min(1).max(25),
});

export const orderRecordInputSchema = z
  .object({
    recordKind: z.literal("order"),
    customerName: z.string().trim().min(2, "Full name is required.").max(100),
    customerPhone: phoneSchema,
    customerEmail: optionalEmailSchema,
    fulfillmentMode: z.enum(["delivery", "takeout"]),
    deliveryArea: z.string().trim().max(120).optional().default(""),
    deliveryAddress: z.string().trim().max(240).optional().default(""),
    scheduledDate: dateSchema,
    scheduledTime: z.string().trim().min(2, "Preferred time is required.").max(40),
    items: z
      .array(orderItemInputSchema)
      .min(1, "Please add at least one grill item or drink to your order.")
      .max(20),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((val, ctx) => {
    for (const item of val.items) {
      if (!MENU_BY_ID.has(item.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Unknown menu item: ${item.id}`,
          path: ["items"],
        });
      }
    }
    if (val.fulfillmentMode === "delivery" && val.deliveryAddress.trim().length < 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please provide a delivery landmark or street in Molyko / Buea.",
        path: ["deliveryAddress"],
      });
    }
  });

export const tableRecordInputSchema = z
  .object({
    recordKind: z.literal("table"),
    customerName: z.string().trim().min(2, "Full name is required.").max(100),
    customerPhone: phoneSchema,
    customerEmail: optionalEmailSchema,
    tablePackageId: z.string().trim().min(1, "Please select a VIP lounge table tier."),
    guests: z.number().int().min(1, "At least 1 guest is required.").max(20, "For parties over 20, please use the Private Events form."),
    scheduledDate: dateSchema,
    scheduledTime: z.string().trim().min(2, "Arrival time is required.").max(40),
    occasion: z.string().trim().max(80).optional().default("Evening Lounge & Grill"),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((val, ctx) => {
    if (!VIP_TABLE_BY_ID.has(val.tablePackageId)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Unknown VIP table tier: ${val.tablePackageId}`,
        path: ["tablePackageId"],
      });
    }
  });

export const createRecordSchema = z.union([
  orderRecordInputSchema,
  tableRecordInputSchema,
]);

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const createInquirySchema = z.object({
  customerName: z.string().trim().min(2, "Your name is required.").max(100),
  customerPhone: phoneSchema,
  customerEmail: optionalEmailSchema,
  eventType: z.string().trim().min(2, "Please select an event or inquiry type.").max(80),
  preferredDate: z.string().trim().max(40).optional().default(""),
  expectedGuests: z.union([z.number().int().min(1).max(300), z.null()]).optional(),
  message: z.string().trim().min(10, "Please share a few details about your inquiry or private event.").max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "Please enter a valid booking code (e.g. NET-2026-1601).")
    .max(32, "Booking code is too long.")
    .regex(/^[A-Z0-9-]+$/, "Booking code may only contain letters, numbers, and hyphens."),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "PIN is required.").max(16),
});

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "delivered",
  "cancelled",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "contacted",
  "in_progress",
  "resolved",
  "archived",
  "cancelled",
] as const;

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "PIN is required.").max(16),
  recordType: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Record ID is required."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "delivered",
    "cancelled",
    "new",
    "contacted",
    "resolved",
    "archived",
  ]),
});

export interface AuthoritativeRecordComputation {
  recordKind: "order" | "table";
  selectionTitle: string;
  quantityOrGuests: number;
  totalXaf: number;
  metadata: Record<string, unknown>;
}

export function computeAuthoritativeRecord(
  input: CreateRecordInput
): AuthoritativeRecordComputation {
  if (input.recordKind === "order") {
    const mergedMap = new Map<string, number>();
    for (const entry of input.items) {
      mergedMap.set(entry.id, (mergedMap.get(entry.id) ?? 0) + entry.quantity);
    }

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_price_xaf: number;
      line_total_xaf: number;
    }> = [];

    let totalXaf = 0;
    let totalQuantity = 0;

    for (const [id, quantity] of mergedMap.entries()) {
      const item = MENU_BY_ID.get(id);
      if (!item) {
        throw new Error(`Invalid menu item: ${id}`);
      }
      const lineTotal = item.priceXaf * quantity;
      totalXaf += lineTotal;
      totalQuantity += quantity;
      resolvedItems.push({
        id: item.id,
        name: item.name,
        quantity,
        unit_price_xaf: item.priceXaf,
        line_total_xaf: lineTotal,
      });
    }

    const summaryParts = resolvedItems
      .slice(0, 2)
      .map((i) => `${i.quantity}x ${i.name}`);
    const extraCount = resolvedItems.length - 2;
    const selectionTitle =
      extraCount > 0
        ? `${summaryParts.join(", ")} +${extraCount} more`
        : summaryParts.join(", ");

    return {
      recordKind: "order",
      selectionTitle,
      quantityOrGuests: totalQuantity,
      totalXaf,
      metadata: {
        fulfillment_mode: input.fulfillmentMode,
        delivery_area:
          input.fulfillmentMode === "delivery"
            ? input.deliveryArea || "Molyko, Buea"
            : "Chief Street Pickup",
        delivery_address:
          input.fulfillmentMode === "delivery"
            ? input.deliveryAddress.trim()
            : "Network Restaurant & Lounge, Chief Street",
        items: resolvedItems,
      },
    };
  }

  const pkg = VIP_TABLE_BY_ID.get(input.tablePackageId);
  if (!pkg) {
    throw new Error(`Invalid VIP table package: ${input.tablePackageId}`);
  }

  return {
    recordKind: "table",
    selectionTitle: pkg.name,
    quantityOrGuests: input.guests,
    totalXaf: pkg.creditXaf,
    metadata: {
      table_package_id: pkg.id,
      guests_range: pkg.guestsRange,
      credit_label: pkg.creditLabel,
      occasion: input.occasion || "Evening Lounge & Grill",
    },
  };
}
