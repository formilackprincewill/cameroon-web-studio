import { z } from "zod";

export const appointmentSchema = z.object({
  treatment_id: z.string().trim().min(2, "Veuillez sélectionner un soin."),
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
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(16),
  patient_type: z.enum(["adulte", "enfant"]).optional().default("adulte"),
  insurance_provider: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export const inquirySchema = z.object({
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
  topic: z
    .enum([
      "Prise en charge assurance",
      "Demande de devis prothèse / implant",
      "Urgence dentaire",
      "Orthodontie enfant / adulte",
      "Autre renseignement",
    ])
    .optional()
    .default("Prise en charge assurance"),
  insurance_name: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez préciser votre demande (8 caractères minimum).")
    .max(1200),
});

export const adminAuthSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir un code PIN valide (4 chiffres minimum).")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  record_type: z.enum(["record", "inquiry"]).optional().default("record"),
  id: z.string().trim().min(1).optional(),
  reference_code: z.string().trim().min(4).optional(),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
