import { z } from "zod";
import { ROOM_TIERS } from "@/lib/hotel-data";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const validRoomIds = new Set(ROOM_TIERS.map((r) => r.id));

export const createBookingSchema = z
  .object({
    room_id: z
      .string()
      .trim()
      .refine((id) => validRoomIds.has(id), {
        message: "Veuillez sélectionner une catégorie de chambre valide.",
      }),
    check_in: z
      .string()
      .trim()
      .regex(dateRegex, "Veuillez choisir une date d'arrivée valide."),
    check_out: z
      .string()
      .trim()
      .regex(dateRegex, "Veuillez choisir une date de départ valide."),
    guests: z.coerce
      .number()
      .int("Le nombre de personnes doit être un entier.")
      .min(1, "Au moins 1 personne est requise.")
      .max(6, "Pour plus de 6 personnes, utilisez le formulaire Séminaires & Groupes."),
    include_breakfast: z.boolean().optional().default(false),
    include_conference: z.boolean().optional().default(false),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120, "Le nom est trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide.")
      .max(30, "Le numéro de téléphone est trop long."),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    notes: z
      .string()
      .trim()
      .max(600, "Les demandes spéciales ne doivent pas dépasser 600 caractères.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const start = new Date(`${data.check_in}T00:00:00Z`);
    const end = new Date(`${data.check_out}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Dates de séjour invalides.",
      });
      return;
    }
    if (end <= start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "La date de départ doit être postérieure à la date d'arrivée.",
      });
      return;
    }
    const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    if (nights > 90) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Pour un séjour de plus de 90 nuits, contactez notre service Longs Séjours.",
      });
    }
  });

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, "Veuillez saisir un code de réservation valide (ex. BHE-2027-8801).")
    .max(32, "Code de réservation trop long.")
    .regex(/^[A-Z0-9-]+$/, "Le code ne doit contenir que des lettres, chiffres et tirets."),
});

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez renseigner votre nom complet.")
    .max(120, "Le nom est trop long."),
  organization: z
    .string()
    .trim()
    .max(140, "Le nom de l'organisation est trop long.")
    .optional()
    .or(z.literal("")),
  sender_phone: z
    .string()
    .trim()
    .min(8, "Veuillez indiquer un numéro de téléphone joignable.")
    .max(30, "Numéro trop long."),
  sender_email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse e-mail valide.")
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
    .min(10, "Merci de détailler votre besoin (dates, effectif, salle, etc.).")
    .max(2000, "Le message ne doit pas dépasser 2000 caractères."),
});

export const adminGetSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Veuillez saisir le code PIN du portail staff.")
    .max(16, "Code PIN invalide."),
});

export const adminPatchSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Code PIN requis.")
    .max(16, "Code PIN invalide."),
  record_type: z.enum(["booking", "record", "inquiry"], {
    errorMap: () => ({ message: "Type d'enregistrement invalide." }),
  }),
  id: z.string().trim().min(1, "Identifiant de dossier requis."),
  status: z.enum(
    ["pending", "confirmed", "completed", "cancelled", "new", "replied", "archived"],
    {
      errorMap: () => ({ message: "Statut non reconnu." }),
    }
  ),
});
