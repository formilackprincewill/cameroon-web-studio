import { z } from "zod";

const cartLineSchema = z.object({
  id: z.string().min(1, "Article invalide."),
  quantity: z
    .number()
    .int()
    .min(1, "La quantité minimale est 1.")
    .max(50, "La quantité maximale par article est 50."),
});

const baseBookingFields = {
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
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date valide."),
  scheduled_time: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/, "Veuillez choisir une heure valide."),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

const tableReservationSchema = z.object({
  ...baseBookingFields,
  record_kind: z.literal("reservation"),
  guest_count: z
    .number()
    .int()
    .min(1, "Au moins 1 convive.")
    .max(30, "Pour plus de 30 personnes, utilisez le formulaire Traiteur."),
  seating_area: z
    .enum(["salle_viennoise", "terrasse_jardin", "coin_cafe"])
    .default("salle_viennoise"),
  items: z.array(cartLineSchema).max(30).optional().default([]),
});

const takeawayOrderSchema = z.object({
  ...baseBookingFields,
  record_kind: z.literal("takeaway"),
  pickup_mode: z
    .enum(["retrait_comptoir", "livraison_bonamoussadi"])
    .default("retrait_comptoir"),
  items: z
    .array(cartLineSchema)
    .min(1, "Ajoutez au moins un article de la carte à votre commande.")
    .max(30),
});

export const createBookingSchema = z.union([
  tableReservationSchema,
  takeawayOrderSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou entreprise.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  inquiry_type: z.enum([
    "Petit-Déjeuner d'Entreprise",
    "Gâteau d'Anniversaire sur Mesure",
    "Traiteur & Cocktail",
    "Autre Demande",
  ]),
  event_date: z.string().trim().max(40).optional().or(z.literal("")),
  guest_estimate: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Décrivez brièvement votre besoin (au moins 10 caractères).")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis (4 chiffres minimum).").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z.string().trim().min(4, "Code de référence requis.").max(40),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
