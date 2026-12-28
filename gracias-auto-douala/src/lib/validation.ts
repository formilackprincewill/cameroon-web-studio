import { z } from "zod";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createBookingSchema = z
  .object({
    vehicle_id: z.string().min(2, "Veuillez sélectionner un véhicule."),
    driver_option: z.enum(["avec_chauffeur", "sans_chauffeur"]),
    pickup_date: z
      .string()
      .regex(dateRegex, "Date de prise en charge invalide (AAAA-MM-JJ)."),
    return_date: z
      .string()
      .regex(dateRegex, "Date de retour invalide (AAAA-MM-JJ)."),
    pickup_time: z
      .string()
      .min(3, "Veuillez indiquer l'heure de prise en charge.")
      .max(20),
    pickup_location: z
      .string()
      .min(3, "Veuillez sélectionner un lieu de prise en charge.")
      .max(200),
    flight_number: z.string().max(40).optional().or(z.literal("")),
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet.")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(8, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
      .max(40),
    customer_email: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .optional()
      .or(z.literal("")),
    notes: z.string().max(600).optional().or(z.literal("")),
  })
  .refine(
    (data) => {
      const start = new Date(`${data.pickup_date}T00:00:00Z`).getTime();
      const end = new Date(`${data.return_date}T00:00:00Z`).getTime();
      return !Number.isNaN(start) && !Number.isNaN(end) && end >= start;
    },
    {
      message:
        "La date de retour doit être identique ou postérieure à la date de départ.",
      path: ["return_date"],
    }
  );

export const createInquirySchema = z.object({
  inquiry_type: z.enum([
    "lld_entreprise",
    "flotte_mariage",
    "protocole_aeroport",
    "autre",
  ]),
  company_or_event: z.string().trim().max(140).optional().or(z.literal("")),
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone valide.")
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
    .min(10, "Merci de préciser votre besoin (dates, nombre de véhicules, etc.).")
    .max(1200),
});

export const adminAuthSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(12),
});

export const adminStatusUpdateSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN invalide.").max(12),
  reference_code: z.string().trim().min(4, "Référence invalide.").max(40),
  status: z.enum([
    "pending",
    "confirmed",
    "in_progress",
    "completed",
    "cancelled",
  ]),
});
