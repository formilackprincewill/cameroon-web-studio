import { z } from "zod";
import { findCatalogItem, findDeliveryZone } from "./catalog";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export const createOrderSchema = z
  .object({
    customer_name: z
      .string()
      .trim()
      .min(2, "Le nom doit contenir au moins 2 caractères / Name must be at least 2 characters.")
      .max(120, "Le nom ne peut dépasser 120 caractères / Name cannot exceed 120 characters."),
    customer_phone: z
      .string()
      .trim()
      .min(6, "Veuillez saisir un numéro de téléphone valide / Please enter a valid phone number.")
      .max(40, "Le numéro de téléphone est trop long / Phone number is too long."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse email invalide / Invalid email address.")
      .max(120)
      .optional()
      .or(z.literal("")),
    order_type: z.enum(["pastry_box", "custom_cake", "catering"]),
    product_name: z.string().trim().min(2).max(180),
    flavor_or_menu: z.string().trim().max(180).optional().or(z.literal("")),
    servings_or_qty: z.coerce
      .number()
      .int("La quantité doit être un entier / Quantity must be a whole number.")
      .min(1, "La quantité minimale est 1 / Minimum quantity is 1.")
      .max(500, "La quantité maximale est 500 / Maximum quantity is 500."),
    inscription: z.string().trim().max(140).optional().or(z.literal("")),
    event_date: z
      .string()
      .trim()
      .regex(DATE_REGEX, "Format de date invalide (YYYY-MM-DD) / Invalid date format (YYYY-MM-DD)."),
    fulfillment_type: z.enum(["pickup", "delivery"]),
    delivery_zone: z.string().trim().max(120).optional().or(z.literal("")),
    preferred_language: z.enum(["fr", "en"]).default("fr"),
    notes: z.string().trim().max(600).optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const catalogItem = findCatalogItem(data.product_name, data.order_type);
    if (!catalogItem) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["product_name"],
        message:
          "Produit introuvable dans la carte Caramel / Selected product is not in the Caramel catalog.",
      });
    } else {
      if (data.servings_or_qty < catalogItem.minQty) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["servings_or_qty"],
          message:
            data.order_type === "catering"
              ? `Le service traiteur requiert au minimum ${catalogItem.minQty} invités / Catering requires at least ${catalogItem.minQty} guests.`
              : `Quantité minimale : ${catalogItem.minQty} / Minimum quantity is ${catalogItem.minQty}.`,
        });
      }
      if (data.servings_or_qty > catalogItem.maxQty) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["servings_or_qty"],
          message: `Quantité maximale : ${catalogItem.maxQty} / Maximum quantity is ${catalogItem.maxQty}.`,
        });
      }
    }

    if (data.fulfillment_type === "delivery") {
      const zone = findDeliveryZone(data.delivery_zone);
      if (!zone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["delivery_zone"],
          message:
            "Veuillez sélectionner une zone de livraison à Douala / Please select a Douala delivery zone.",
        });
      }
    }
  });

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom / Please provide your name.")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer votre numéro / Please provide your phone number.")
    .max(40),
  sender_email: z
    .string()
    .trim()
    .email("Adresse email invalide / Invalid email address.")
    .max(120)
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Veuillez préciser le sujet / Please enter a subject.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères / Message must be at least 10 characters.")
    .max(2000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const lookupCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Veuillez saisir votre code commande (ex: CAR-2026-601) / Please enter your booking code.")
    .max(40),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(3, "Code PIN requis / PIN is required.").max(20),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z.string().trim().min(3).max(20),
    record_type: z.enum(["booking", "inquiry"]),
    id: z.string().trim().min(1),
    status: z.string().trim().min(2).max(40),
  })
  .superRefine((data, ctx) => {
    const allowedBookingStatuses = [
      "pending",
      "confirmed",
      "in_kitchen",
      "ready",
      "delivered",
      "cancelled",
    ];
    const allowedInquiryStatuses = ["new", "read", "replied", "archived"];

    if (
      data.record_type === "booking" &&
      !allowedBookingStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Statut de commande invalide / Invalid order status.",
      });
    }

    if (
      data.record_type === "inquiry" &&
      !allowedInquiryStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Statut de message invalide / Invalid inquiry status.",
      });
    }
  });
