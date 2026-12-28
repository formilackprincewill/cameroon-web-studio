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

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    vehicle_id: z.string().trim().min(2, "Veuillez sélectionner un véhicule ou forfait."),
    pickup_date: z
      .string()
      .trim()
      .regex(isoDateRegex, "Veuillez indiquer une date de prise en charge valide."),
    return_date: z
      .string()
      .trim()
      .regex(isoDateRegex, "Veuillez indiquer une date de retour valide."),
    pickup_time: z
      .string()
      .trim()
      .min(4, "Veuillez indiquer l'heure de prise en charge."),
    pickup_location: z
      .string()
      .trim()
      .min(3, "Veuillez indiquer le lieu de prise en charge."),
    with_chauffeur: z.boolean().default(true),
    flight_number: z.string().trim().max(40).optional().default(""),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez saisir votre nom complet.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(6, "Veuillez saisir un numéro de téléphone valide.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    notes: z.string().trim().max(600).optional().default(""),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.pickup_date}T00:00:00Z`).getTime();
      const end = new Date(`${data.return_date}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end >= start;
    },
    {
      message: "La date de retour doit être postérieure ou égale à la date de départ.",
      path: ["return_date"],
    }
  );

export const createInquirySchema = z.object({
  inquiry_type: z.enum([
    "compte_entreprise",
    "flotte_mariage",
    "delegation_vip",
    "location_longue_duree",
  ]),
  company_or_event: z.string().trim().max(140).optional().default(""),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez saisir un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse e-mail valide.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Merci de détailler brièvement votre besoin (dates, nombre de véhicules, itinéraire).")
    .max(1200),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Le code PIN staff doit contenir au moins 4 chiffres.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN staff requis.").max(20),
  reference_code: z.string().trim().min(4, "Code de réservation requis.").max(40),
  status: z.enum(RECORD_STATUSES),
});
