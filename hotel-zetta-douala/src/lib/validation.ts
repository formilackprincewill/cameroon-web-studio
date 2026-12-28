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

export const createBookingSchema = z
  .object({
    room_id: z.string().min(2, "Veuillez sélectionner une chambre ou suite."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (AAAA-MM-JJ)."),
    arrival_time: z.string().trim().min(3).max(20).default("14:00"),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 voyageur requis.")
      .max(6, "Maximum 6 voyageurs par réservation."),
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
    airport_pickup: z.boolean().optional().default(false),
    notes: z.string().trim().max(600).optional().default(""),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 60;
    },
    {
      message:
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée (60 nuits max).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un objet de demande.")
    .max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou société.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  company_name: z.string().trim().max(120).optional().default(""),
  estimated_date: z.string().trim().max(30).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Merci de préciser votre besoin (dates, nombre de personnes, etc.).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 caractères minimum).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z.string().trim().min(4, "Référence requise.").max(40),
  status: z.enum(RECORD_STATUSES),
});
