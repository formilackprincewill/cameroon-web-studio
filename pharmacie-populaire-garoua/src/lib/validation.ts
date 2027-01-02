import { z } from "zod";

export const createBookingSchema = z.object({
  item_id: z.string().min(2, "Veuillez sélectionner un article ou service."),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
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
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de retrait invalide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez choisir un créneau horaire.")
    .max(20, "Créneau horaire invalide."),
  quantity: z.coerce.number().int().min(1).max(20).default(1),
  pickup_mode: z
    .enum(["retrait_express", "preparation_ordonnance", "conseil_comptoir"])
    .default("retrait_express"),
  prescription_note: z.string().trim().max(600).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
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
    .min(8, "Veuillez indiquer un numéro de téléphone joignable.")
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
    .min(2, "Veuillez choisir un objet de demande.")
    .max(120),
  insurance_provider: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(6, "Veuillez préciser le médicament recherché ou votre question.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(12),
  record_type: z.enum(["booking", "inquiry"]),
  id: z.string().uuid("Identifiant d'enregistrement invalide."),
  status: z.enum([
    "pending",
    "confirmed",
    "completed",
    "cancelled",
    "new",
    "replied",
    "resolved",
  ]),
});
