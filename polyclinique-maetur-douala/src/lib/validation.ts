import { z } from "zod";
import { CONSULTATION_SERVICES, INSURANCE_OPTIONS } from "./clinic-data";

const serviceIds = CONSULTATION_SERVICES.map((s) => s.id) as [
  (typeof CONSULTATION_SERVICES)[number]["id"],
  ...(typeof CONSULTATION_SERVICES)[number]["id"][]
];

export const createRecordSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom complet du patient (min. 2 caractères).")
    .max(120, "Nom trop long."),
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
  service_id: z.enum(serviceIds, {
    errorMap: () => ({ message: "Veuillez sélectionner un type de consultation valide." }),
  }),
  department: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un département médical.")
    .max(120),
  insurance: z.enum(INSURANCE_OPTIONS, {
    errorMap: () => ({ message: "Veuillez sélectionner une option d'assurance valide." }),
  }),
  urgent: z.boolean().default(false),
  preferred_language: z.enum(["fr", "en"]).default("fr"),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format de date attendu : AAAA-MM-JJ."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez sélectionner un créneau horaire.")
    .max(30),
  notes: z.string().trim().max(1000, "Message trop long (max. 1000 caractères).").optional().or(z.literal("")),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Code dossier requis.")
    .max(40, "Code dossier invalide.")
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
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
    .min(2, "Veuillez indiquer l'objet de votre demande.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(5, "Veuillez détailler votre demande (min. 5 caractères).")
    .max(2000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant requis."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
    "new",
    "read",
    "replied",
    "archived",
  ]),
});
