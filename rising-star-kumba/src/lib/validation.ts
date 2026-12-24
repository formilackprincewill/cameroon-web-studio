import { z } from "zod";
import { ACADEMIC_PROGRAMS } from "./academy";

const programIds = ACADEMIC_PROGRAMS.map((p) => p.id) as [string, ...string[]];
const programTitles = ACADEMIC_PROGRAMS.map((p) => p.title) as [string, ...string[]];

export const programSelectorSchema = z.union([
  z.enum(programIds),
  z.enum(programTitles),
]);

const optionalEmailSchema = z.union([
  z.string().trim().email("Please enter a valid email address."),
  z.literal(""),
  z.undefined(),
  z.null(),
]);

const partySizeSchema = z.union([
  z.number().int().min(1).max(10),
  z
    .string()
    .trim()
    .regex(/^\d+$/)
    .transform((v) => Number(v))
    .refine((v) => v >= 1 && v <= 10, "Number of students/visitors must be between 1 and 10."),
]);

export const createRecordSchema = z.object({
  program: programSelectorSchema,
  parentName: z
    .string()
    .trim()
    .min(2, "Parent or guardian full name is required.")
    .max(120, "Name is too long."),
  studentName: z
    .string()
    .trim()
    .max(120, "Student name is too long.")
    .optional()
    .default(""),
  studentAge: z
    .string()
    .trim()
    .max(40, "Age or grade label is too long.")
    .optional()
    .default(""),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  email: optionalEmailSchema,
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date (YYYY-MM-DD)."),
  preferredTime: z
    .string()
    .trim()
    .min(2, "Please select a preferred time slot.")
    .max(30)
    .optional()
    .default("09:00 AM"),
  partySize: partySizeSchema.optional().default(1),
  notes: z.string().trim().max(1000, "Notes must be under 1000 characters.").optional().default(""),
});

export const createInquirySchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  customerPhone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  customerEmail: optionalEmailSchema,
  subject: z
    .string()
    .trim()
    .min(2, "Please enter a brief subject.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(8, "Please share a few more details in your message.")
    .max(2000, "Message is too long."),
});

export const adminDashboardSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Admin PIN is required.")
    .max(20, "Invalid PIN format."),
});

export const recordStatusSchema = z.union([
  z.literal("pending"),
  z.literal("confirmed"),
  z.literal("completed"),
  z.literal("cancelled"),
]);

export const adminUpdateStatusSchema = z.object({
  pin: z.string().trim().min(4, "Admin PIN is required.").max(20),
  recordId: z.string().trim().min(1, "Record ID is required."),
  status: recordStatusSchema,
});

export type CreateRecordInput = z.infer<typeof createRecordSchema>;
export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type RecordStatus = z.infer<typeof recordStatusSchema>;
