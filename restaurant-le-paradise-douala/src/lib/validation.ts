import { z } from "zod";

const baseCustomerFields = {
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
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
    .regex(/^\d{2}:\d{2}$/, "Veuillez choisir une heure valide."),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
};

const tableBookingSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("table"),
  guest_count: z.coerce.number().int().min(1).max(20),
  seating_zone: z.string().trim().min(2).max(60),
  occasion: z.string().trim().max(80).optional().or(z.literal("")),
  preselected_item_ids: z.array(z.string()).max(12).optional().default([]),
});

const privateEventBookingSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("event"),
  guest_count: z.coerce.number().int().min(8).max(200),
  package_id: z.string().trim().min(2).max(60),
  event_type: z.string().trim().min(2, "Précisez le type d'événement.").max(100),
});

export const createBookingSchema = z.union([
  tableBookingSchema,
  privateEventBookingSchema,
]);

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
  topic: z.string().trim().min(2).max(80).default("Privatisation & Traiteur"),
  event_date: z.string().trim().max(30).optional().or(z.literal("")),
  guest_estimate: z.string().trim().max(30).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez décrire brièvement votre demande.")
    .max(1200),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
