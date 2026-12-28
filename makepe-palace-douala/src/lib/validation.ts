import { z } from "zod";
import { calculateNights } from "@/lib/catalog";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const bookingSchema = z
  .object({
    room_id: z.string().min(2, "Veuillez sélectionner une chambre."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (AAAA-MM-JJ)."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 voyageur requis.")
      .max(6, "Maximum 6 voyageurs par réservation."),
    arrival_time: z
      .string()
      .trim()
      .min(3, "Veuillez indiquer une heure d'arrivée estimée.")
      .max(20)
      .default("14:00"),
    airport_transfer: z.boolean().optional().default(false),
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
    notes: z.string().trim().max(500).optional().default(""),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 60;
    },
    {
      message:
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée (max 60 nuits).",
      path: ["check_out"],
    }
  );

export const inquirySchema = z.object({
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner le type d'événement.")
    .max(120),
  event_date: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default(""),
  expected_guests: z.coerce
    .number()
    .int()
    .min(1, "Veuillez indiquer un nombre d'invités estimé.")
    .max(1000)
    .optional()
    .default(30),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou entreprise.")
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
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre besoin (au moins 10 caractères).")
    .max(1500),
});

export const adminAuthSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir le code PIN personnel (4 chiffres minimum).")
    .max(20),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Code de réservation requis.")
    .max(40),
  status: z.enum(RECORD_STATUSES),
});
