import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Veuillez saisir un numéro de téléphone valide.")
  .max(30, "Numéro de téléphone trop long.");

const emailOptionalSchema = z
  .string()
  .trim()
  .email("Veuillez saisir une adresse e-mail valide.")
  .optional()
  .or(z.literal(""));

export const createBookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: emailOptionalSchema,
  seating_space: z.enum([
    "poolside_table",
    "cabana_lounge",
    "villa_terrace",
    "sunday_brunch",
  ]),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .min(3, "Veuillez choisir un créneau horaire.")
    .max(20),
  guest_count: z.coerce
    .number()
    .int()
    .min(1, "Minimum 1 convive.")
    .max(40, "Pour plus de 40 invités, utilisez le formulaire de privatisation."),
  occasion: z
    .string()
    .trim()
    .max(80)
    .optional()
    .or(z.literal("")),
  preselected_items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(20),
      })
    )
    .max(15)
    .optional()
    .default([]),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
    .max(100),
  customer_phone: phoneSchema,
  customer_email: emailOptionalSchema,
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un type d'événement.")
    .max(80),
  preferred_date: z.string().trim().max(40).optional().or(z.literal("")),
  guest_estimate: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Veuillez décrire brièvement votre projet (10 caractères minimum).")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez entrer votre code PIN.")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
