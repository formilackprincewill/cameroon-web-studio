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
  treatment_id: z.string().min(2, "Veuillez sélectionner un soin."),
  priority_mode: z.enum(["standard", "diplomatic", "urgent"]).default("standard"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
    .max(32),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(20),
  insurance_provider: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .min(3, "Veuillez choisir l'objet de votre demande.")
    .max(140),
  organization: z.string().trim().max(140).optional().default(""),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone valide.")
    .max(32),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez préciser votre demande (au moins 8 caractères).")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminAuthSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN doit comporter au moins 4 caractères.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
