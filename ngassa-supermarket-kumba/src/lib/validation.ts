import { z } from 'zod';

export const ALLOWED_ORDER_STATUSES = [
  'pending',
  'packing',
  'out_for_delivery',
  'delivered',
  'cancelled',
] as const;

export const ALLOWED_INQUIRY_STATUSES = [
  'new',
  'contacted',
  'resolved',
  'archived',
] as const;

export const createOrderSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(120, 'Name is too long.'),
    customerPhone: z
      .string()
      .trim()
      .min(8, 'Please enter a valid Cameroon phone or WhatsApp number.')
      .max(30, 'Phone number is too long.'),
    customerEmail: z
      .string()
      .trim()
      .email('Please enter a valid email address.')
      .optional()
      .or(z.literal('')),
    fulfillmentType: z.enum(['delivery', 'pickup']),
    deliveryZoneId: z.string().trim().min(1, 'Please select a delivery zone or store pickup.'),
    deliveryAddress: z.string().trim().max(260, 'Address is too long.').optional().default(''),
    notes: z.string().trim().max(500, 'Notes must be 500 characters or fewer.').optional().default(''),
    items: z
      .array(
        z.object({
          productId: z.string().trim().min(1, 'Product ID is required.'),
          qty: z
            .number()
            .int('Quantity must be a whole number.')
            .min(1, 'Minimum quantity is 1.')
            .max(50, 'Maximum quantity per item is 50.'),
        })
      )
      .min(1, 'Your basket is empty. Add at least one item to place an order.')
      .max(30, 'Too many distinct items in a single order.'),
  })
  .superRefine((data, ctx) => {
    if (data.fulfillmentType === 'delivery' && data.deliveryAddress.trim().length < 4) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['deliveryAddress'],
        message: 'Please provide your Kumba street, quarter, or nearest landmark for delivery.',
      });
    }
  });

export const lookupCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, 'Please enter a valid order code (e.g. NGS-2026-1101).')
    .max(32, 'Order code is too long.')
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(120, 'Name is too long.'),
  senderPhone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone or WhatsApp number.')
    .max(30, 'Phone number is too long.'),
  senderEmail: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .trim()
    .min(3, 'Please tell us the event type or inquiry topic.')
    .max(160, 'Subject is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a few details (date, guest count, preferred menu or questions).')
    .max(1500, 'Message is too long.'),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, 'Please enter the Store Portal PIN.')
    .max(20, 'PIN is too long.'),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(4, 'Store PIN is required.').max(20),
    recordType: z.enum(['order', 'inquiry']),
    id: z.string().trim().min(1, 'Record ID is required.'),
    status: z.string().trim().min(1, 'Status is required.'),
  })
  .superRefine((data, ctx) => {
    if (
      data.recordType === 'order' &&
      !(ALLOWED_ORDER_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['status'],
        message: `Invalid order status. Must be one of: ${ALLOWED_ORDER_STATUSES.join(', ')}`,
      });
    }
    if (
      data.recordType === 'inquiry' &&
      !(ALLOWED_INQUIRY_STATUSES as readonly string[]).includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['status'],
        message: `Invalid inquiry status. Must be one of: ${ALLOWED_INQUIRY_STATUSES.join(', ')}`,
      });
    }
  });
