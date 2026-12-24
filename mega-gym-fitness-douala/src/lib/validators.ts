import { z } from "zod";
import {
  VALID_PLAN_TIERS,
  resolvePlanPriceXaf,
  type BillingCycle,
} from "./catalog";

const optionalEmail = z
  .union([z.string().trim().email("Adresse e-mail invalide"), z.literal(""), z.null()])
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalTrimmedString = (maxLen: number) =>
  z
    .union([z.string().trim().max(maxLen), z.null()])
    .optional()
    .transform((val) => (val && val.length > 0 ? val : null));

export const billingCycleEnum = z.enum([
  "single_pass",
  "monthly",
  "quarterly",
  "semi_annual",
  "annual",
]);

export const enrollmentSchema = z
  .object({
    member_name: z
      .string()
      .trim()
      .min(2, "Le nom doit contenir au moins 2 caractères")
      .max(120, "Le nom ne doit pas dépasser 120 caractères"),
    member_phone: z
      .string()
      .trim()
      .min(6, "Numéro de téléphone / WhatsApp requis (min. 6 caractères)")
      .max(40, "Numéro trop long (max. 40 caractères)"),
    member_email: optionalEmail,
    plan_tier: z.enum(VALID_PLAN_TIERS, {
      errorMap: () => ({ message: "Formule d'abonnement invalide" }),
    }),
    billing_cycle: billingCycleEnum,
    start_date: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de début invalide (format AAAA-MM-JJ)")
      .refine((dateStr) => {
        const parsed = new Date(`${dateStr}T00:00:00Z`);
        return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(dateStr);
      }, "Date calendaire invalide"),
    fitness_goal: optionalTrimmedString(120),
    preferred_language: z.enum(["fr", "en"]).default("fr"),
    notes: optionalTrimmedString(600),
  })
  .superRefine((data, ctx) => {
    const price = resolvePlanPriceXaf(data.plan_tier, data.billing_cycle as BillingCycle);
    if (price === null || price <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["billing_cycle"],
        message:
          "La périodicité sélectionnée n'est pas compatible avec cette formule.",
      });
    }
  });

export type EnrollmentInput = z.infer<typeof enrollmentSchema>;

export const inquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom (min. 2 caractères)")
    .max(120, "Nom trop long"),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Veuillez indiquer votre téléphone ou WhatsApp")
    .max(40, "Numéro trop long"),
  sender_email: optionalEmail,
  subject: z
    .string()
    .trim()
    .min(2, "Objet requis (min. 2 caractères)")
    .max(160, "Objet trop long"),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères")
    .max(2000, "Message trop long (max. 2000 caractères)"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Code d'inscription invalide")
    .max(40, "Code d'inscription trop long")
    .transform((v) => v.toUpperCase()),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Code PIN requis")
    .max(20, "Code PIN invalide"),
});

const ENROLLMENT_STATUSES = [
  "pending",
  "confirmed",
  "active",
  "completed",
  "cancelled",
] as const;

const INQUIRY_STATUSES = [
  "new",
  "read",
  "replied",
  "archived",
  "resolved",
] as const;

export const adminStatusSchema = z
  .object({
    pin: z.string().trim().min(4).max(20),
    record_type: z.enum(["booking", "enrollment", "inquiry"]),
    id: z.string().trim().min(1, "ID d'enregistrement requis").max(80),
    status: z.string().trim().min(2).max(30),
  })
  .superRefine((data, ctx) => {
    if (data.record_type === "inquiry") {
      if (!(INQUIRY_STATUSES as readonly string[]).includes(data.status)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["status"],
          message: "Statut de demande invalide",
        });
      }
    } else {
      if (!(ENROLLMENT_STATUSES as readonly string[]).includes(data.status)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["status"],
          message: "Statut d'inscription invalide",
        });
      }
    }
  });
