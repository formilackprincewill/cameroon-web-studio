import { z } from "zod";

export const createBookingSchema = z.object({
  service_id: z.string().min(1, "Veuillez sélectionner une prestation ou un pack."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120, "Le nom est trop long."),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez renseigner un numéro de téléphone valide.")
    .max(30, "Numéro de téléphone invalide."),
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
    .regex(/^\d{2}:\d{2}$/, "Veuillez choisir un créneau horaire valide."),
  visit_type: z
    .enum([
      "examen_vue",
      "essayage_montures",
      "examen_et_essayage",
      "adaptation_lentilles",
      "atelier_ajustage",
    ])
    .default("examen_vue"),
  has_prescription: z.boolean().default(false),
  insurance_provider: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez renseigner un numéro de téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  topic: z
    .enum([
      "Devis Ordonnance",
      "Prise en Charge Mutuelle / Assurance",
      "Disponibilité Monture & Solaires",
      "Conseil Verres & Lentilles",
    ])
    .default("Devis Ordonnance"),
  insurance_provider: z.string().trim().max(100).optional().default(""),
  prescription_details: z.string().trim().max(300).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez préciser votre demande (minimum 8 caractères).")
    .max(1200, "Votre message est trop long."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir votre code PIN à 4 chiffres.")
    .max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(12),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant du dossier manquant."),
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

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type AdminUpdateStatusInput = z.infer<typeof adminUpdateStatusSchema>;
