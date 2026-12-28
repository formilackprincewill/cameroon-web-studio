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

export const SEATING_SPACE_IDS = [
  "salle_gastronomique",
  "terrasse_bastos",
  "salon_vip_cave",
  "lounge_cocktails",
] as const;

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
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
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir un horaire de service.")
    .max(20),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 convive.")
    .max(40, "Pour plus de 40 convives, utilisez le formulaire Privatisation."),
  seating_space: z.enum(SEATING_SPACE_IDS),
  occasion: z.string().trim().max(100).optional().default("Dîner Gastronomique"),
  selected_items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .max(20)
    .optional()
    .default([]),
  notes: z.string().trim().max(600).optional().default(""),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou organisation.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro joignable.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez préciser le type d'événement.")
    .max(120),
  guest_estimate: z.coerce.number().int().min(10).max(400).optional(),
  preferred_date: z.string().trim().max(30).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Veuillez détailler votre demande (au moins 10 caractères).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 chiffres minimum).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
