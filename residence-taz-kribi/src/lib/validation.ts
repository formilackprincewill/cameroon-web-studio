import { z } from "zod";
import { calculateNights } from "@/lib/catalog";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().min(2, "Veuillez sélectionner un hébergement."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Veuillez indiquer une date d'arrivée valide."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Veuillez indiquer une date de départ valide."),
    adults: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 adulte est requis.")
      .max(8, "Maximum 8 adultes par réservation en ligne."),
    children: z.coerce.number().int().min(0).max(6).default(0),
    arrival_time: z.string().min(3).max(20).default("14:00"),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    special_requests: z.string().trim().max(500).optional().default(""),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 30;
    },
    {
      message:
        "La date de départ doit être postérieure à la date d'arrivée (entre 1 et 30 nuits).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  topic: z.string().trim().min(3, "Veuillez choisir un objet.").max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Veuillez indiquer un numéro joignable.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  event_date: z.string().trim().max(40).optional().default(""),
  guest_count: z.coerce.number().int().min(0).max(500).optional().default(0),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire votre demande (au moins 8 caractères).")
    .max(1200),
});

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(16),
  reference_code: z.string().trim().min(4, "Code de référence invalide.").max(40),
  status: z.enum(RECORD_STATUSES),
});
