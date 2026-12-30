import { z } from "zod";

export const createBookingSchema = z.object({
  experience_id: z.string().min(2, "Veuillez choisir une expérience."),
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
  scheduled_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Veuillez choisir un horaire valide."),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 convive.")
    .max(40, "Pour plus de 40 personnes, utilisez le formulaire de privatisation."),
  selected_items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .optional()
    .default([]),
  notes: z.string().trim().max(500).optional().default(""),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou organisation.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro WhatsApp ou téléphone.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  topic: z.string().trim().min(2, "Veuillez sélectionner un objet.").max(120),
  preferred_date: z.string().trim().max(40).optional().default(""),
  estimated_guests: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre demande (au moins 10 caractères).")
    .max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 chiffres minimum).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z.string().trim().min(4, "Code de référence requis.").max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
