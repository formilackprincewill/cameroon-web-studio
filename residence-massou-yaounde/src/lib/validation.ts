import { z } from "zod";
import { computeNightsBetween } from "@/lib/catalog";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    suite_id: z.string().min(2, "Veuillez sélectionner un appartement ou une suite."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (format AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (format AAAA-MM-JJ)."),
    arrival_time: z
      .string()
      .min(3)
      .max(20)
      .optional()
      .default("14:00"),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 voyageur requis.")
      .max(8, "Pour plus de 8 personnes, utilisez le formulaire diplomatique."),
    addons: z.array(z.string()).optional().default([]),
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
    notes: z.string().trim().max(800).optional().default(""),
  })
  .refine(
    (data) => {
      const nights = computeNightsBetween(data.check_in, data.check_out);
      return nights >= 1 && nights <= 180;
    },
    {
      message:
        "La date de départ doit être postérieure à la date d'arrivée (1 à 180 nuits).",
      path: ["check_out"],
    }
  );

export const createInquirySchema = z.object({
  organization: z.string().trim().max(140).optional().default(""),
  topic: z.string().trim().min(2, "Veuillez choisir l'objet de votre demande.").max(120),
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
  message: z
    .string()
    .trim()
    .min(10, "Veuillez détailler votre demande (au moins 10 caractères).")
    .max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Veuillez saisir le code PIN du personnel.").max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z.string().trim().min(4, "Code de référence requis.").max(40),
  status: z.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type AdminStatusValue = z.infer<typeof adminUpdateStatusSchema>["status"];
