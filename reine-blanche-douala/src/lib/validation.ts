import { z } from "zod";
import { CATALOG_SERVICES } from "./catalog";

const serviceIds = CATALOG_SERVICES.map((s) => s.id) as [string, ...string[]];

export const quantityUnionSchema = z
  .union([
    z.number().int().min(1).max(20),
    z
      .string()
      .trim()
      .regex(/^\d+$/)
      .transform((v) => Number.parseInt(v, 10))
      .pipe(z.number().int().min(1).max(20)),
  ])
  .optional()
  .default(1);

export const createRecordSchema = z.object({
  serviceId: z.enum(serviceIds, {
    errorMap: () => ({ message: "Veuillez sélectionner une prestation valide." }),
  }),
  customerName: z.string().trim().min(2, "Le nom complet est requis.").max(120),
  customerPhone: z
    .string()
    .trim()
    .min(8, "Un numéro WhatsApp ou téléphone valide est requis.")
    .max(30),
  customerEmail: z
    .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
    .optional(),
  scheduledDate: z
    .union([
      z
        .string()
        .trim()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Format de date invalide (AAAA-MM-JJ)."),
      z.literal(""),
    ])
    .optional(),
  scheduledTime: z.string().trim().max(20).optional(),
  quantity: quantityUnionSchema,
  deliveryZone: z.string().trim().max(120).optional(),
  clientProfile: z
    .enum(["adult", "child", "duo", "student"])
    .optional()
    .default("adult"),
  notes: z.string().trim().max(600).optional(),
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;

export const lookupQuerySchema = z.object({
  ref: z
    .string()
    .trim()
    .min(5, "Référence trop courte.")
    .max(40, "Référence trop longue."),
});

export const createInquirySchema = z.object({
  senderName: z.string().trim().min(2, "Votre nom est requis.").max(120),
  senderPhone: z
    .string()
    .trim()
    .min(8, "Votre numéro de téléphone est requis.")
    .max(30),
  senderEmail: z
    .union([z.string().trim().email("Adresse e-mail invalide."), z.literal("")])
    .optional(),
  subject: z.string().trim().min(2, "L'objet est requis.").max(140),
  message: z
    .string()
    .trim()
    .min(5, "Merci de préciser votre message (5 caractères min.).")
    .max(1200),
});

export const adminPinSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
});

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(16),
  id: z.union([z.string().trim().min(1), z.number().int().positive()]),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});
