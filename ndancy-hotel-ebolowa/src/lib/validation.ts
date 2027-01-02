import { z } from "zod";
import { ROOM_CATEGORIES } from "@/lib/hotel-data";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const validRoomIds = new Set(ROOM_CATEGORIES.map((r) => r.id));

export const createBookingSchema = z
  .object({
    room_id: z
      .string()
      .trim()
      .refine((id) => validRoomIds.has(id), {
        message: "Veuillez sélectionner une catégorie de chambre valide.",
      }),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet (minimum 2 caractères).")
      .max(120, "Le nom ne doit pas dépasser 120 caractères."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
      .max(32, "Le numéro de téléphone est trop long."),
    customer_email: z
      .string()
      .trim()
      .email("L'adresse e-mail saisie n'est pas valide.")
      .optional()
      .or(z.literal("")),
    check_in: z
      .string()
      .trim()
      .regex(isoDateRegex, "Date d'arrivée invalide (format AAAA-MM-JJ)."),
    check_out: z
      .string()
      .trim()
      .regex(isoDateRegex, "Date de départ invalide (format AAAA-MM-JJ)."),
    guests: z.coerce
      .number()
      .int("Le nombre de personnes doit être un entier.")
      .min(1, "Au moins 1 personne est requise.")
      .max(6, "Pour plus de 6 personnes, contactez la réception."),
    include_breakfast: z.boolean().default(false),
    include_meeting_room: z.boolean().default(false),
    notes: z
      .string()
      .trim()
      .max(600, "Les précisions ne doivent pas dépasser 600 caractères.")
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.check_in}T00:00:00Z`).getTime();
      const end = new Date(`${data.check_out}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end > start;
    },
    {
      message: "La date de départ doit être postérieure à la date d'arrivée.",
      path: ["check_out"],
    }
  );

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "Saisissez un code de réservation valide (ex. NHE-2027-9401).")
    .max(32, "Code de réservation trop long.")
    .regex(/^[A-Z0-9-]+$/, "Le code ne doit contenir que des lettres, chiffres et tirets."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet.")
    .max(120, "Le nom est trop long."),
  sender_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
    .max(32, "Le numéro de téléphone est trop long."),
  sender_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  organization: z
    .string()
    .trim()
    .max(140, "Le nom de l'organisation est trop long.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Veuillez sélectionner ou préciser l'objet de votre demande.")
    .max(140, "L'objet est trop long."),
  message: z
    .string()
    .trim()
    .min(10, "Merci de détailler votre demande (au moins 10 caractères).")
    .max(1500, "Le message ne doit pas dépasser 1500 caractères."),
});

export const adminGetSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir le code PIN staff (4 chiffres minimum).")
    .max(20, "Code PIN invalide."),
});

export const adminPatchSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN staff requis.").max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant d'enregistrement requis."),
  status: z.enum([
    "pending",
    "confirmed",
    "completed",
    "cancelled",
    "new",
    "replied",
    "archived",
  ]),
});
