import { z } from "zod";

export const appointmentSchema = z.object({
  service_id: z.string().min(1, "Veuillez sélectionner un service médical."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120, "Le nom est trop long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(30, "Numéro de téléphone trop long."),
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
    .max(10),
  patient_category: z.enum(["adulte", "enfant", "maternite", "entreprise"]).default("adulte"),
  insurance_provider: z.string().trim().max(100).optional().or(z.literal("")),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const inquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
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
  subject: z
    .string()
    .trim()
    .min(2, "Veuillez préciser l'objet de votre demande.")
    .max(150),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez détailler votre demande (au moins 8 caractères).")
    .max(2000),
});

export const adminAuthSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN doit contenir au moins 4 chiffres.")
    .max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  record_type: z.enum(["record", "inquiry"]).default("record"),
  id: z.string().trim().min(1).optional(),
  reference_code: z.string().trim().min(1).optional(),
  status: z.enum([
    "pending",
    "confirmed",
    "completed",
    "cancelled",
    "new",
    "in_progress",
    "resolved",
  ]),
});
