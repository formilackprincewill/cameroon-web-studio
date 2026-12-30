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

export const STATUS_LABELS_FR: Record<RecordStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  in_progress: "En préparation",
  ready: "Table prête",
  completed: "Terminée",
  cancelled: "Annulée",
};

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro WhatsApp ou téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  zone_id: z.string().trim().min(2, "Veuillez choisir un espace.").max(60),
  package_id: z.string().trim().max(80).optional().or(z.literal("")),
  occasion: z
    .string()
    .trim()
    .min(2, "Veuillez préciser l'occasion.")
    .max(80)
    .default("Soirée Lounge & Cocktails"),
  scheduled_date: z
    .string()
    .trim()
    .min(4, "Veuillez choisir une date.")
    .max(30),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez choisir une heure d'arrivée.")
    .max(20),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 invité.")
    .max(40, "Maximum 40 invités en ligne (contactez-nous pour privatisation)."),
  notes: z.string().trim().max(600).optional().default(""),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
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
    .min(2, "Veuillez sélectionner un type d'événement.")
    .max(80)
    .default("Anniversaire VIP"),
  expected_date: z.string().trim().max(40).optional().default(""),
  expected_guests: z.coerce.number().int().min(1).max(200).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser quelques détails (au moins 10 caractères).")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Code de référence requis.")
    .max(40),
  status: z.enum(RECORD_STATUSES),
});
