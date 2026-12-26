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

const treatmentSelectionSchema = z.object({
  id: z.string().min(2).max(80),
  quantity: z.number().int().min(1).max(6).default(1),
});

export const createBookingSchema = z.object({
  booking_kind: z.enum(["treatment", "consultation"]).default("treatment"),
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
  scheduled_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(20),
  skin_concern: z.string().trim().max(160).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
  treatments: z
    .array(treatmentSelectionSchema)
    .min(1, "Veuillez sélectionner au moins un soin ou une consultation.")
    .max(8),
});

export const createInquirySchema = z.object({
  topic: z.enum([
    "Préparation Mariée & Cortège",
    "Abonnement & Cure VIP",
    "Consultation Dermatologique",
    "Coffret Cadeau & Privatisation",
  ]),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer votre numéro WhatsApp ou téléphone.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  preferred_date: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Merci de préciser votre demande en quelques mots.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN doit contenir au moins 4 chiffres.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(RECORD_STATUSES),
});
