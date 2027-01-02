import { z } from "zod";

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120, "Nom trop long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(40, "Numéro trop long."),
  customer_email: z
    .string()
    .trim()
    .email("Adresse email invalide.")
    .optional()
    .or(z.literal("")),
  zone_id: z.string().trim().min(1, "Veuillez choisir un espace rooftop."),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide (format AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir une heure d'arrivée.")
    .max(10),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Au moins 1 convive requis.")
    .max(30, "Pour plus de 30 convives, utilisez le formulaire Privatisation."),
  occasion: z.string().trim().max(100).optional().or(z.literal("")),
  selected_item_ids: z.array(z.string().trim()).max(12).default([]),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou entreprise.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro WhatsApp ou téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse email invalide.")
    .optional()
    .or(z.literal("")),
  event_type: z.string().trim().min(2, "Choisissez un type d'événement.").max(100),
  guest_count: z.coerce.number().int().min(4).max(300).optional(),
  preferred_date: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre projet (au moins 10 caractères).")
    .max(1500),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 caractères minimum).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant requis."),
  status: z.string().trim().min(2, "Statut requis.").max(40),
});
