import { z } from "zod";

export const createBookingSchema = z.object({
  zone_id: z.string().min(2, "Veuillez sélectionner un espace."),
  package_id: z.string().optional().default(""),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 personne.")
    .max(60, "Maximum 60 personnes en ligne."),
  scheduled_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(20),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  occasion: z.string().trim().max(80).optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
});

export const createInquirySchema = z.object({
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez préciser le type d'événement.")
    .max(80),
  estimated_guests: z.coerce
    .number()
    .int()
    .min(2, "Minimum 2 invités.")
    .max(200, "Maximum 200 invités.")
    .optional()
    .default(15),
  preferred_date: z.string().trim().max(30).optional().default(""),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer votre numéro de téléphone / WhatsApp.")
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
    .min(8, "Décrivez brièvement votre demande (au moins 8 caractères).")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
  ]),
});
