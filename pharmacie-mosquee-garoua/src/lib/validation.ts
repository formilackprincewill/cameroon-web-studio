import { z } from "zod";

export const createBookingSchema = z.object({
  item_id: z.string().trim().min(2, "Veuillez sélectionner un article."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "Quantité minimale : 1.")
    .max(20, "Quantité maximale : 20."),
  pickup_mode: z
    .enum(["retrait_express", "preparation_ordonnance", "conseil_comptoir"])
    .default("retrait_express"),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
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
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de retrait invalide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez choisir un créneau horaire.")
    .max(20),
  prescription_note: z.string().trim().max(500).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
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
    .min(2, "Veuillez sélectionner un motif.")
    .max(120),
  insurance_provider: z
    .string()
    .trim()
    .max(120)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(6, "Veuillez préciser le médicament recherché ou votre question.")
    .max(1000),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant manquant."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "ready",
    "completed",
    "cancelled",
    "new",
    "replied",
    "resolved",
  ]),
});
