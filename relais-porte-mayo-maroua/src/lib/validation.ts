import { z } from "zod";

export const createBookingSchema = z
  .object({
    tier_id: z.string().min(1, "Veuillez sélectionner une catégorie de chambre."),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez renseigner votre nom complet.")
      .max(120, "Le nom est trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez renseigner un numéro de téléphone valide.")
      .max(30, "Numéro de téléphone invalide."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    check_in: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date d'arrivée valide."),
    check_out: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Veuillez choisir une date de départ valide."),
    arrival_time: z
      .string()
      .regex(/^\d{2}:\d{2}$/, "Veuillez choisir une heure d'arrivée estimée.")
      .default("14:00"),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Minimum 1 personne.")
      .max(6, "Maximum 6 personnes par réservation.")
      .default(1),
    include_airport_transfer: z.boolean().default(false),
    include_terroir_dinner: z.boolean().default(false),
    organization: z.string().trim().max(120).optional().default(""),
    notes: z.string().trim().max(600).optional().default(""),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.check_in}T00:00:00Z`).getTime();
      const end = new Date(`${data.check_out}T00:00:00Z`).getTime();
      return end > start;
    },
    {
      message: "La date de départ doit être postérieure à la date d'arrivée.",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez renseigner un numéro de téléphone valide.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  topic: z
    .enum([
      "Mission ONG & Hébergement Longue Durée",
      "Séminaire, Atelier & Restauration",
      "Excursion Paysage de Rhumsiki",
      "Safari Parc National de Waza",
      "Transfert Aéroport Maroua-Salak & Logistique",
    ])
    .default("Mission ONG & Hébergement Longue Durée"),
  organization: z.string().trim().max(120).optional().default(""),
  group_size: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Veuillez détailler votre besoin (minimum 10 caractères).")
    .max(1200, "Votre message est trop long."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir votre code PIN personnel.")
    .max(12),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(12),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant du dossier manquant."),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
  ]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type AdminUpdateStatusInput = z.infer<typeof adminUpdateStatusSchema>;
