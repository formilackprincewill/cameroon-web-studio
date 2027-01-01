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
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(7, "Veuillez saisir un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  zone_id: z.string().trim().min(1, "Veuillez choisir un espace."),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de réservation invalide."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Heure de réservation invalide.")
    .max(10),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 personne.")
    .max(40, "Maximum 40 personnes en réservation directe."),
  selected_item_ids: z.array(z.string().trim()).max(12).default([]),
  occasion: z.string().trim().max(80).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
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
    .min(7, "Veuillez indiquer un numéro joignable.")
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
    .min(2, "Veuillez sélectionner un type d'événement.")
    .max(80),
  guest_count: z.coerce.number().int().min(1).max(300).optional(),
  preferred_date: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire brièvement votre demande.")
    .max(1000),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Le code PIN doit contenir au moins 4 caractères.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  record_type: z.enum(["record", "inquiry"]).default("record"),
  id: z.string().trim().optional(),
  reference_code: z.string().trim().optional(),
  status: z.enum(RECORD_STATUSES),
});
