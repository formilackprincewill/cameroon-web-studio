import { z } from "zod";

export const createBookingSchema = z.object({
  item_id: z.string().min(2, "Veuillez sélectionner un produit ou service."),
  quantity: z.coerce
    .number()
    .int()
    .min(1, "La quantité minimale est 1.")
    .max(20, "Quantité maximale dépassée (20).")
    .default(1),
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
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date de retrait valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez choisir un créneau horaire.")
    .max(20),
  prescription_note: z.string().trim().max(600).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export const createInquirySchema = z.object({
  topic: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un objet.")
    .max(120),
  insurance_provider: z.string().trim().max(120).optional().default(""),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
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
    .min(6, "Veuillez préciser le médicament recherché ou votre demande.")
    .max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Veuillez saisir le code PIN officine.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  record_type: z.enum(["booking", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant d'enregistrement requis."),
  status: z.enum(["pending", "confirmed", "completed", "cancelled", "new", "reviewed", "resolved"]),
});
