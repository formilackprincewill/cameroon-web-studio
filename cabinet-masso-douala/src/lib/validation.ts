import { z } from "zod";
import { TIME_SLOTS } from "./catalog";

const validTimeValues = TIME_SLOTS.map((s) => s.value);

const optionalEmailSchema = z.union([
  z.literal(""),
  z.string().trim().email("Adresse email invalide / Invalid email address"),
]);

export const createRecordSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet / Please enter your full name")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Numéro de téléphone invalide / Invalid phone number")
    .max(30),
  customer_email: optionalEmailSchema.optional().default(""),
  treatment_id: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un soin / Please select a treatment")
    .max(160),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date invalide (AAAA-MM-JJ) / Invalid date (YYYY-MM-DD)"),
  scheduled_time: z
    .string()
    .trim()
    .refine(
      (val) => validTimeValues.includes(val as (typeof validTimeValues)[number]) || /^\d{2}:\d{2}$/.test(val),
      "Créneau horaire invalide / Invalid time slot"
    ),
  urgent: z.boolean().optional().default(false),
  preferred_language: z.enum(["fr", "en"]).optional().default("fr"),
  notes: z.string().trim().max(600).optional().default(""),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Code de référence invalide / Invalid booking code")
    .max(32)
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom / Please enter your name")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Numéro de téléphone requis / Phone number required")
    .max(30),
  customer_email: optionalEmailSchema.optional().default(""),
  subject: z
    .string()
    .trim()
    .min(2, "Veuillez préciser l'objet / Please enter a subject")
    .max(140),
  message: z
    .string()
    .trim()
    .min(6, "Veuillez rédiger votre message / Please write your message")
    .max(1500),
  preferred_language: z.enum(["fr", "en"]).optional().default("fr"),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Code PIN requis / PIN required")
    .max(16),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  record_id: z.union([z.string().trim().min(1), z.number().int().positive()]).optional(),
  booking_code: z.string().trim().min(4).max(32).optional(),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
}).refine(
  (data) => Boolean(data.record_id || data.booking_code),
  "Identifiant de rendez-vous manquant / Missing appointment identifier"
);
