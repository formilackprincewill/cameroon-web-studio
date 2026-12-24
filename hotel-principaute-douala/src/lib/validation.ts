import { z } from "zod";
import { ROOM_TIERS } from "./hotel-data";

const roomIds = ROOM_TIERS.map((r) => r.id) as [string, ...string[]];

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

const optionalEmailSchema = z
  .union([z.string().trim().email("Adresse e-mail invalide"), z.literal("")])
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined));

const booleanLikeSchema = z
  .union([
    z.boolean(),
    z.string().transform((v) => v.toLowerCase() === "true" || v === "1"),
  ])
  .optional()
  .default(false);

const guestsSchema = z
  .union([
    z.number().int().min(1).max(6),
    z
      .string()
      .regex(/^\d+$/)
      .transform((v) => Number.parseInt(v, 10))
      .refine((n) => n >= 1 && n <= 6, "Nombre de voyageurs invalide (1 à 6)"),
  ])
  .default(1);

export const createBookingSchema = z
  .object({
    customer_name: z
      .string()
      .trim()
      .min(2, "Veuillez indiquer votre nom complet")
      .max(120),
    customer_phone: z
      .string()
      .trim()
      .min(7, "Veuillez indiquer un numéro de téléphone ou WhatsApp valide")
      .max(30),
    customer_email: optionalEmailSchema,
    room_id: z.enum(roomIds, {
      errorMap: () => ({ message: "Catégorie de chambre non reconnue" }),
    }),
    check_in: z
      .string()
      .regex(dateRegex, "Date d'arrivée invalide (AAAA-MM-JJ)"),
    check_out: z
      .string()
      .regex(dateRegex, "Date de départ invalide (AAAA-MM-JJ)"),
    guests: guestsSchema,
    airport_transfer: booleanLikeSchema,
    flight_number: z
      .union([z.string().trim().max(40), z.literal("")])
      .optional()
      .transform((val) => (val && val.length > 0 ? val : undefined)),
    special_requests: z
      .union([z.string().trim().max(600), z.literal("")])
      .optional()
      .transform((val) => (val && val.length > 0 ? val : undefined)),
    lang: z.union([z.literal("fr"), z.literal("en")]).optional().default("fr"),
    currency: z
      .union([z.literal("XAF"), z.literal("EUR")])
      .optional()
      .default("XAF"),
  })
  .superRefine((data, ctx) => {
    const start = new Date(`${data.check_in}T00:00:00Z`);
    const end = new Date(`${data.check_out}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_in"],
        message: "Dates de séjour invalides",
      });
      return;
    }
    const diffDays = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "La date de départ doit être postérieure à l'arrivée",
      });
    } else if (diffDays > 60) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["check_out"],
        message: "Pour un séjour de plus de 60 nuits, utilisez le formulaire Corporate",
      });
    }
  });

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Code de réservation requis")
    .max(40)
    .transform((v) => v.toUpperCase()),
});

export const createInquirySchema = z.object({
  sender_name: z.string().trim().min(2, "Nom requis").max(120),
  sender_phone: z.string().trim().min(7, "Téléphone requis").max(30),
  sender_email: optionalEmailSchema,
  company_name: z
    .union([z.string().trim().max(120), z.literal("")])
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
  inquiry_type: z
    .union([
      z.literal("corporate"),
      z.literal("group"),
      z.literal("long_stay"),
      z.literal("airport"),
      z.literal("general"),
    ])
    .optional()
    .default("corporate"),
  message: z
    .string()
    .trim()
    .min(8, "Veuillez détailler votre demande (8 caractères min.)")
    .max(1500),
});

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis").max(16),
});

export const adminStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis").max(16),
  record_id: z.string().trim().min(4, "Identifiant de réservation requis"),
  status: z.union([
    z.literal("pending"),
    z.literal("confirmed"),
    z.literal("checked_in"),
    z.literal("completed"),
    z.literal("cancelled"),
  ]),
});
