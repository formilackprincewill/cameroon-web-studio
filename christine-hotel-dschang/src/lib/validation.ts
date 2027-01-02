import { z } from "zod";
import { ROOM_TIERS } from "./hotel-data";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const validRoomIds = new Set(ROOM_TIERS.map((r) => r.id));

export const createBookingSchema = z
  .object({
    room_id: z
      .string()
      .min(1, "Veuillez sélectionner une chambre ou une suite.")
      .refine((id) => validRoomIds.has(id), {
        message: "Catégorie de chambre invalide.",
      }),
    check_in: z
      .string()
      .regex(isoDateRegex, "La date d'arrivée doit être au format AAAA-MM-JJ."),
    check_out: z
      .string()
      .regex(isoDateRegex, "La date de départ doit être au format AAAA-MM-JJ."),
    guest_count: z.coerce
      .number()
      .int()
      .min(1, "Indiquez au moins 1 occupant.")
      .max(6, "Maximum 6 occupants par réservation directe."),
    include_breakfast: z.boolean().default(false),
    include_excursion: z.boolean().default(false),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120, "Nom trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(6, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
      .max(40, "Numéro de téléphone trop long."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    arrival_time: z.string().trim().max(20).optional().default("14:00"),
    notes: z.string().trim().max(600, "Remarque trop longue.").optional().default(""),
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

export const createInquirySchema = z.object({
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un motif de demande.")
    .max(100),
  rooms_needed: z.coerce
    .number()
    .int()
    .min(1, "Indiquez au moins 1 chambre.")
    .max(60, "Maximum 60 chambres par demande.")
    .optional(),
  preferred_date: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default(""),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom ou organisation.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer un numéro de téléphone ou WhatsApp.")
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
    .min(10, "Veuillez détailler votre besoin (au moins 10 caractères).")
    .max(1200, "Message trop long."),
});

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir le code PIN équipe.")
    .max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4).max(16),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().uuid("Identifiant d'enregistrement invalide."),
  status: z.enum([
    "pending",
    "confirmed",
    "checked_in",
    "completed",
    "cancelled",
    "new",
    "contacted",
    "resolved",
  ]),
});
