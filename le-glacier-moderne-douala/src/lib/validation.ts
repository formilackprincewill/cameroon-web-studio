import { z } from "zod";

export const branchEnum = z.enum(["akwa", "bonapriso", "bonamoussadi"]);

export const recordStatusEnum = z.enum([
  "pending",
  "confirmed",
  "in_progress",
  "ready",
  "completed",
  "cancelled",
]);

export type RecordStatus = z.infer<typeof recordStatusEnum>;

const baseCustomerFields = {
  branch: branchEnum,
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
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
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date souhaitée invalide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(4, "Veuillez choisir un créneau horaire.")
    .max(20),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
};

const orderBookingSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("order"),
  fulfillment_mode: z.enum(["pickup", "delivery", "dine_in"]),
  inscription: z.string().trim().max(120).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        quantity: z.number().int().min(1).max(30),
      })
    )
    .min(1, "Ajoutez au moins un article de la carte à votre commande."),
});

const tableReservationSchema = z.object({
  ...baseCustomerFields,
  record_kind: z.literal("reservation"),
  guest_count: z
    .number()
    .int()
    .min(1, "Minimum 1 convive.")
    .max(40, "Pour plus de 40 convives, utilisez notre formulaire Événements."),
  seating_preference: z.enum(["salon", "terrasse", "famille"]),
  occasion: z.string().trim().max(100).optional().or(z.literal("")),
});

export const createBookingSchema = z.union([
  orderBookingSchema,
  tableReservationSchema,
]);

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom.")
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
  branch: branchEnum.optional().default("bonapriso"),
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un type d'événement.")
    .max(80),
  guest_estimate: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Décrivez brièvement votre projet ou vos souhaits (min. 10 caractères).")
    .max(1200),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Le code PIN doit contenir au moins 4 chiffres.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(20),
  reference_code: z.string().trim().min(4).max(40),
  status: recordStatusEnum,
});
