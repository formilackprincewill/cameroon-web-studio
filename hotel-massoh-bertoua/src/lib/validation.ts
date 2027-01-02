import { z } from "zod";
import { ROOM_TIERS } from "@/lib/hotel-data";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const validRoomIds = ROOM_TIERS.map((r) => r.id);

export const createBookingSchema = z
  .object({
    room_id: z
      .string()
      .min(1, "Veuillez sélectionner une catégorie de chambre.")
      .refine((id) => validRoomIds.includes(id), {
        message: "Catégorie de chambre invalide.",
      }),
    check_in: z
      .string()
      .regex(isoDateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)."),
    check_out: z
      .string()
      .regex(isoDateRegex, "Date de départ invalide (AAAA-MM-JJ)."),
    guests: z.coerce
      .number()
      .int("Le nombre de personnes doit être un entier.")
      .min(1, "Au moins 1 occupant est requis.")
      .max(8, "Pour plus de 8 personnes, utilisez le formulaire groupes & missions."),
    include_breakfast: z.boolean().default(false),
    include_meeting_room: z.boolean().default(false),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120, "Le nom complet est trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
      .max(32, "Numéro de téléphone trop long."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    notes: z
      .string()
      .trim()
      .max(600, "Vos précisions ne doivent pas dépasser 600 caractères.")
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.check_in}T00:00:00Z`);
      const end = new Date(`${data.check_out}T00:00:00Z`);
      return end.getTime() > start.getTime();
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
    .min(5, "Saisissez un code de réservation valide (ex. HMA-2027-9101).")
    .max(32, "Code de réservation trop long."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120, "Nom trop long."),
  sender_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone joignable.")
    .max(32, "Numéro trop long."),
  sender_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  organization: z
    .string()
    .trim()
    .max(120, "Nom d'organisation trop long.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Veuillez choisir ou préciser l'objet de votre demande.")
    .max(160, "Objet trop long."),
  message: z
    .string()
    .trim()
    .min(10, "Merci de détailler votre besoin (dates, effectif, équipements...).")
    .max(1500, "Message trop long."),
});

export const adminGetSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN staff doit contenir au moins 4 chiffres.")
    .max(12, "Code PIN invalide."),
});

export const adminPatchSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Code PIN requis.")
    .max(12, "Code PIN invalide."),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant de dossier requis."),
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
