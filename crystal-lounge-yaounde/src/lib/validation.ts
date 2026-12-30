import { z } from "zod";

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
    .max(30),
  customer_email: z
    .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
    .optional(),
  zone_id: z.enum([
    "carre_vip",
    "terrasse_crystal",
    "salon_prive",
    "bar_comptoir",
  ]),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 convive.")
    .max(80, "Pour plus de 80 convives, utilisez le formulaire Soirée Privée."),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Sélectionnez une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Sélectionnez une heure d'arrivée.")
    .max(20),
  selected_item_ids: z.array(z.string().min(1)).max(12).optional().default([]),
  occasion: z.string().trim().max(80).optional().default("Soirée Lounge"),
  notes: z.string().trim().max(500).optional().default(""),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
    .max(100),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(30),
  customer_email: z
    .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
    .optional(),
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez choisir un type d'événement.")
    .max(80),
  guest_count: z.coerce.number().int().min(4).max(200).optional(),
  preferred_date: z.string().trim().max(30).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Décrivez brièvement votre soirée ou vos souhaits.")
    .max(1000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN staff requis.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
