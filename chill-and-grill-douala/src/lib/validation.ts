import { z } from "zod";

const orderItemSchema = z.object({
  id: z.string().trim().min(1, "Article invalide."),
  quantity: z.number().int().min(1).max(30),
});

const baseCustomerFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir une heure.")
    .max(12),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

export const tableReservationSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("reservation"),
  guest_count: z.number().int().min(1, "Minimum 1 convive.").max(30, "Maximum 30 convives en ligne."),
  seating_zone: z.enum(["terrasse", "lounge", "vip"]),
  items: z.array(orderItemSchema).max(25).optional().default([]),
});

export const takeawayOrderSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("order"),
  pickup_mode: z.enum(["emporter", "livraison_bonamoussadi"]),
  delivery_address: z.string().trim().max(240).optional().or(z.literal("")),
  items: z
    .array(orderItemSchema)
    .min(1, "Veuillez ajouter au moins un plat ou une boisson à votre commande.")
    .max(30),
});

export const createBookingSchema = z.union([
  tableReservationSchema,
  takeawayOrderSchema,
]);

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro WhatsApp / téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  event_type: z.string().trim().min(2, "Choisissez un type d'événement.").max(100),
  guest_count: z.number().int().min(4, "Minimum 4 personnes pour un groupe.").max(250),
  preferred_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Décrivez brièvement votre soirée ou vos besoins (min. 10 caractères).")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 chiffres min.).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z.string().trim().min(4, "Code de référence requis.").max(40),
  status: z.enum(["pending", "confirmed", "preparing", "ready", "completed", "cancelled"]),
});
