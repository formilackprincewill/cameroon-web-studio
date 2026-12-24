import { z } from "zod";
import { CLINIC_TIME_SLOTS, findTreatmentByNameOrId } from "./clinic-data";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const createAppointmentSchema = z.object({
  patient_name: z
    .string()
    .trim()
    .min(2, "Le nom du patient doit contenir au moins 2 caractères.")
    .max(120, "Le nom est trop long."),
  patient_phone: z
    .string()
    .trim()
    .min(7, "Veuillez saisir un numéro de téléphone ou WhatsApp valide.")
    .max(30, "Numéro de téléphone trop long."),
  patient_email: z
    .union([
      z.string().trim().email("Adresse e-mail invalide.").max(160),
      z.literal(""),
      z.null(),
      z.undefined(),
    ])
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : null)),
  patient_type: z.enum(["adult", "child"], {
    errorMap: () => ({ message: "Type de patient invalide (adult ou child)." }),
  }),
  treatment_name: z
    .string()
    .trim()
    .refine((val) => Boolean(findTreatmentByNameOrId(val)), {
      message: "Veuillez sélectionner un soin valide dans le catalogue du cabinet.",
    }),
  preferred_date: z
    .string()
    .trim()
    .regex(dateRegex, "Date invalide (format attendu AAAA-MM-JJ).")
    .refine(
      (val) => {
        const parsed = new Date(`${val}T00:00:00Z`);
        return !Number.isNaN(parsed.getTime());
      },
      { message: "Date calendaire invalide." }
    ),
  preferred_time: z.enum(CLINIC_TIME_SLOTS, {
    errorMap: () => ({
      message: "Veuillez choisir un créneau horaire proposé par le cabinet.",
    }),
  }),
  is_urgent: z.boolean().optional().default(false),
  preferred_language: z.enum(["fr", "en"]).optional().default("fr"),
  notes: z
    .union([z.string().trim().max(1000), z.literal(""), z.null(), z.undefined()])
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : null)),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const lookupCodeSchema = z
  .string()
  .trim()
  .min(4, "Veuillez saisir votre référence de rendez-vous (ex: CDA-2026-1201).")
  .max(40, "Référence trop longue.")
  .transform((val) => val.toUpperCase());

export const createInquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom complet.")
    .max(120),
  sender_phone: z
    .string()
    .trim()
    .min(7, "Veuillez indiquer votre numéro de téléphone / WhatsApp.")
    .max(30),
  sender_email: z
    .union([
      z.string().trim().email("Adresse e-mail invalide.").max(160),
      z.literal(""),
      z.null(),
      z.undefined(),
    ])
    .transform((val) => (val && val.trim().length > 0 ? val.trim() : null)),
  subject: z
    .string()
    .trim()
    .min(2, "Veuillez préciser l'objet de votre message.")
    .max(160),
  message: z
    .string()
    .trim()
    .min(8, "Votre message doit contenir au moins 8 caractères.")
    .max(2000),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Code PIN requis.")
    .max(20, "Code PIN invalide."),
});

export const adminStatusUpdateSchema = z
  .object({
    pin: z.string().trim().min(4, "Code PIN requis.").max(20),
    record_type: z.enum(["booking", "appointment", "inquiry"]),
    id: z.union([z.string().trim().min(1), z.number().int().positive()]).transform(String),
    status: z.enum([
      "pending",
      "confirmed",
      "completed",
      "cancelled",
      "new",
      "read",
      "replied",
      "resolved",
      "archived",
    ]),
  })
  .superRefine((data, ctx) => {
    const appointmentStatuses = ["pending", "confirmed", "completed", "cancelled"];
    const inquiryStatuses = ["new", "read", "replied", "resolved", "archived"];
    if (
      (data.record_type === "booking" || data.record_type === "appointment") &&
      !appointmentStatuses.includes(data.status)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Statut de rendez-vous invalide.",
      });
    }
    if (data.record_type === "inquiry" && !inquiryStatuses.includes(data.status)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Statut de message invalide.",
      });
    }
  });
