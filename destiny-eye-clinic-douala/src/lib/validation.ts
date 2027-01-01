import { z } from "zod";

export const createBookingSchema = z.object({
  service_id: z.string().min(2, "Veuillez sélectionner un soin ou équipement."),
  visit_reason: z
    .string()
    .min(2, "Veuillez sélectionner le motif de votre visite.")
    .default("consultation_medicale"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone camerounais valide.")
    .max(30),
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
  has_prescription: z.boolean().optional().default(false),
  insurance_provider: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export const createInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .min(2, "Veuillez préciser l'objet de votre demande.")
    .max(120),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet ou entreprise.")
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
  insurance_provider: z.string().trim().max(120).optional().default(""),
  prescription_details: z.string().trim().max(250).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire brièvement votre besoin (minimum 8 caractères).")
    .max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().uuid("Identifiant de dossier invalide."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "ready",
    "completed",
    "cancelled",
    "new",
    "reviewed",
    "contacted",
    "resolved",
  ]),
});
