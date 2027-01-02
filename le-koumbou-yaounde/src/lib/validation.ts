import { z } from "zod";

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
    .max(40),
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
    .min(4, "Veuillez choisir une heure d'arrivée.")
    .max(16),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Au moins 1 convive requis.")
    .max(60, "Pour plus de 60 personnes, utilisez le formulaire Privatisation."),
  seating_zone: z.string().trim().min(2).max(80).default("allee-bambou"),
  selected_item_id: z.string().trim().max(80).optional().or(z.literal("")),
  quantity: z.coerce.number().int().min(1).max(20).default(1),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un objet.")
    .max(120),
  event_date: z.string().trim().max(30).optional().or(z.literal("")),
  guest_estimate: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire brièvement votre besoin (8 caractères min.).")
    .max(1500),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN doit comporter au moins 4 chiffres.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  record_type: z.enum(["record", "inquiry"]).default("record"),
  id: z.string().trim().min(1, "Identifiant requis.").optional(),
  reference_code: z.string().trim().min(4).max(40).optional(),
  status: z.enum([
    "pending",
    "confirmed",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
  ]),
});
