import { z } from "zod";

export const createBookingSchema = z.object({
  treatment_id: z.string().min(2, "Veuillez sélectionner un motif de soin."),
  patient_type: z
    .enum(["nouveau", "suivi", "enfant", "urgence"])
    .default("nouveau"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez renseigner un numéro de téléphone valide.")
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
    .min(4, "Veuillez sélectionner un créneau horaire.")
    .max(20),
  insurance_provider: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export const createInquirySchema = z.object({
  topic: z.string().trim().min(2, "Veuillez choisir un objet.").max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer votre numéro de téléphone.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire brièvement votre demande ou urgence.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
  ]),
});
