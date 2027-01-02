import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    room_id: z.string().trim().min(1, "Veuillez choisir une catégorie de chambre."),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120, "Le nom est trop long."),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
      .max(40, "Le numéro de téléphone est trop long."),
    customer_email: z
      .string()
      .trim()
      .email("Veuillez saisir une adresse e-mail valide.")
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
    guest_count: z.coerce
      .number()
      .int()
      .min(1, "Au moins 1 occupant est requis.")
      .max(6, "Maximum 6 occupants par suite."),
    include_breakfast: z.boolean().default(false),
    include_transfer: z.boolean().default(false),
    arrival_time: z
      .string()
      .trim()
      .max(20)
      .optional()
      .or(z.literal("")),
    notes: z
      .string()
      .trim()
      .max(600, "Les demandes particulières ne peuvent dépasser 600 caractères.")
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

export const createInquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou organisation.")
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
  event_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un motif de séjour.")
    .max(120),
  rooms_needed: z.coerce.number().int().min(1).max(80).optional(),
  preferred_date: z.string().trim().max(40).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Merci de préciser votre besoin (au moins 10 caractères).")
    .max(1500),
});

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Le code PIN staff est requis (4 caractères minimum).")
    .max(20),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN staff requis.").max(20),
  record_type: z.enum(["record", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant requis."),
  status: z.string().trim().min(2, "Statut requis.").max(40),
});
