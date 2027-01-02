import { z } from "zod";

export const createBookingSchema = z.object({
  service_id: z.string().min(2, "Veuillez sélectionner une prestation médicale."),
  consultation_mode: z
    .enum([
      "consultation_cabinet",
      "bilan_preventif",
      "suivi_assurance",
      "visite_entreprise",
    ])
    .default("consultation_cabinet"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom complet du patient.")
    .max(120, "Le nom est trop long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(30, "Le numéro de téléphone est trop long."),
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
    .max(10),
  insurance_provider: z.string().trim().max(120).optional().or(z.literal("")),
  patient_age_group: z
    .enum(["adulte", "enfant", "senior"])
    .default("adulte"),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
  topic: z
    .enum([
      "Prise en charge Assurance / Mutuelle",
      "Convention Santé Entreprise",
      "Demande de Devis / Hospitalisation",
      "Information Médicale & Orientation",
    ])
    .default("Prise en charge Assurance / Mutuelle"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  organization: z.string().trim().max(140).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez détailler votre demande (au moins 8 caractères).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().min(1),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
  ]),
});
