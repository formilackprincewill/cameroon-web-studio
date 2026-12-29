import { z } from "zod";
import { calculateNights } from "./hotel";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().min(1, "Veuillez sélectionner une chambre ou une suite."),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (AAAA-MM-JJ)."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 voyageur requis.")
      .max(4, "Maximum 4 voyageurs par suite."),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120, "Nom trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
      .max(30, "Numéro de téléphone trop long."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    airport_transfer: z.boolean().optional().default(false),
    special_requests: z
      .string()
      .trim()
      .max(600, "Demande particulière trop longue (600 caractères max).")
      .optional()
      .default(""),
  })
  .refine(
    (data) => {
      const nights = calculateNights(data.check_in, data.check_out);
      return nights >= 1 && nights <= 60;
    },
    {
      message:
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée (60 nuits max).",
      path: ["check_out"],
    }
  );

export const INQUIRY_TOPICS = [
  "Séminaire & Salle de Réunion",
  "Transfert Aéroport International de Douala",
  "Séjour Longue Durée / Expatrié",
  "Événement Privé & Lounge Bar",
] as const;

export const createInquirySchema = z.object({
  topic: z.enum(INQUIRY_TOPICS, {
    errorMap: () => ({ message: "Veuillez choisir un objet de demande." }),
  }),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro joignable.")
    .max(30),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  company_name: z.string().trim().max(120).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre besoin (dates, nombre de personnes, etc.).")
    .max(1200),
});

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir un code PIN valide (4 chiffres minimum).")
    .max(20),
});

export const adminStatusUpdateSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(20),
  reference_code: z
    .string()
    .trim()
    .min(4, "Code de référence requis.")
    .max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
  ]),
});
