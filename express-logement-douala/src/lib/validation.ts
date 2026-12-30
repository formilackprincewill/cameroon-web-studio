import { z } from "zod";
import { calculateNights } from "./catalog";

export const RECORD_STATUSES = [
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
] as const;

export type RecordStatus = (typeof RECORD_STATUSES)[number];

export const DISTRICT_IDS = ["bali", "bonapriso", "akwa"] as const;

export const INQUIRY_TOPICS = [
  "Relocation Corporate",
  "Séjour Mensuel / Longue Durée",
  "Séjour Diaspora",
  "Partenariat Entreprise",
] as const;

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    district: z.enum(DISTRICT_IDS),
    apartment_id: z.string().min(2, "Veuillez sélectionner un logement."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (AAAA-MM-JJ)."),
    arrival_time: z
      .string()
      .min(3, "Veuillez indiquer une heure d'arrivée estimée.")
      .max(20),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 occupant requis.")
      .max(8, "Maximum 8 occupants par logement."),
    airport_pickup: z.boolean().default(false),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez renseigner votre nom complet.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez renseigner un numéro WhatsApp / téléphone valide.")
      .max(40),
    customer_email: z
      .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
      .optional(),
    notes: z.string().trim().max(600).optional(),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 180;
    },
    {
      message:
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée (180 nuits max).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  topic: z.enum(INQUIRY_TOPICS),
  preferred_district: z.enum(["bali", "bonapriso", "akwa", "indifferent"]).default("bonapriso"),
  company_or_origin: z.string().trim().max(120).optional(),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez renseigner un numéro de téléphone ou WhatsApp.")
    .max(40),
  customer_email: z
    .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, "Veuillez préciser votre besoin (durée, nombre de chambres, dates).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN staff doit contenir au moins 4 caractères.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
