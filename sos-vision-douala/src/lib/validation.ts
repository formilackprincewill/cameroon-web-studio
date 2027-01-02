import { z } from "zod";

export const createBookingSchema = z.object({
  service_id: z.string().min(2, "Veuillez sélectionner une prestation optique."),
  visit_type: z
    .enum([
      "examen_vue",
      "essayage_montures",
      "examen_et_essayage",
      "adaptation_lentilles",
      "atelier_ajustage",
    ])
    .default("examen_et_essayage"),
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
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(20),
  has_prescription: z.boolean().optional().default(false),
  insurance_provider: z.string().trim().max(100).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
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
    .string()
    .trim()
    .min(2, "Veuillez indiquer l'objet de votre demande.")
    .max(100),
  insurance_provider: z.string().trim().max(100).optional().or(z.literal("")),
  prescription_details: z.string().trim().max(300).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(6, "Veuillez détailler brièvement votre besoin optique.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().uuid("Identifiant de dossier invalide."),
  status: z
    .string()
    .trim()
    .min(2)
    .max(40),
});
