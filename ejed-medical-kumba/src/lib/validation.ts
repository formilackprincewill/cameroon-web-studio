import { z } from "zod";
import {
  ACADEMIC_QUALIFICATIONS,
  APPOINTMENT_TIME_SLOTS,
  CLINIC_DEPARTMENTS,
  EHIMBS_PROGRAMS,
  INTAKE_TERMS,
} from "./ejed-data";

const clinicDepartmentNames = new Set(CLINIC_DEPARTMENTS.map((d) => d.name));
const ehimbsProgramNames = new Set(EHIMBS_PROGRAMS.map((p) => p.name));
const validTimeSlots = new Set<string>(APPOINTMENT_TIME_SLOTS);
const validQualifications = new Set<string>(ACADEMIC_QUALIFICATIONS);
const validIntakeTerms = new Set<string>(INTAKE_TERMS);

const optionalEmailSchema = z
  .string()
  .trim()
  .max(160, "Email address is too long.")
  .refine(
    (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    "Please enter a valid email address."
  )
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

const optionalNotesSchema = z
  .string()
  .trim()
  .max(1000, "Notes must be 1,000 characters or fewer.")
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null));

export const submissionSchema = z
  .object({
    submission_kind: z.enum(["appointment", "admission"]),
    applicant_name: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters.")
      .max(120, "Full name must be 120 characters or fewer."),
    applicant_phone: z
      .string()
      .trim()
      .min(6, "Phone / WhatsApp number must be at least 6 characters.")
      .max(40, "Phone / WhatsApp number must be 40 characters or fewer."),
    applicant_email: optionalEmailSchema,
    department_or_program: z
      .string()
      .trim()
      .min(2, "Please select a clinical department or HND program."),
    preferred_date: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    preferred_time: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    academic_qualification: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    intake_term: z
      .string()
      .trim()
      .optional()
      .transform((val) => (val && val.length > 0 ? val : null)),
    notes: optionalNotesSchema,
  })
  .superRefine((data, ctx) => {
    if (data.submission_kind === "appointment") {
      if (!clinicDepartmentNames.has(data.department_or_program)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["department_or_program"],
          message: "Please select a valid Ejed Clinic department.",
        });
      }
      if (!data.preferred_date || !/^\d{4}-\d{2}-\d{2}$/.test(data.preferred_date)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferred_date"],
          message: "Please select a preferred appointment date (YYYY-MM-DD).",
        });
      }
      if (!data.preferred_time || !validTimeSlots.has(data.preferred_time)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["preferred_time"],
          message: "Please select a valid clinic time slot.",
        });
      }
    } else {
      if (!ehimbsProgramNames.has(data.department_or_program)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["department_or_program"],
          message: "Please select a valid MINESUP-authorized EHIMBS HND program.",
        });
      }
      if (
        !data.academic_qualification ||
        !validQualifications.has(data.academic_qualification)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["academic_qualification"],
          message: "Please select your highest academic qualification.",
        });
      }
      if (!data.intake_term || !validIntakeTerms.has(data.intake_term)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["intake_term"],
          message: "Please select an academic intake term.",
        });
      }
    }
  });

export const lookupQuerySchema = z.object({
  code: z
    .string()
    .trim()
    .min(4, "Please enter a valid reference code (e.g., EJED-2026-801).")
    .max(40, "Reference code is too long.")
    .transform((val) => val.toUpperCase()),
});

export const inquirySchema = z.object({
  sender_name: z
    .string()
    .trim()
    .min(2, "Your name must be at least 2 characters.")
    .max(120, "Your name must be 120 characters or fewer."),
  sender_phone: z
    .string()
    .trim()
    .min(6, "Phone / WhatsApp number must be at least 6 characters.")
    .max(40, "Phone / WhatsApp number must be 40 characters or fewer."),
  sender_email: optionalEmailSchema,
  subject: z
    .string()
    .trim()
    .min(2, "Please provide a brief subject.")
    .max(140, "Subject must be 140 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(5, "Please enter a message of at least 5 characters.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

export const adminPinSchema = z.object({
  pin: z
    .string()
    .trim()
    .min(4, "Staff PIN must be at least 4 characters.")
    .max(20, "Staff PIN is too long."),
});

export const adminUpdateStatusSchema = z
  .object({
    pin: z
      .string()
      .trim()
      .min(4, "Staff PIN is required.")
      .max(20, "Staff PIN is too long."),
    record_type: z.enum(["booking", "submission", "inquiry"]),
    id: z.string().trim().min(1, "Record ID is required."),
    status: z.string().trim().min(2, "Status is required."),
  })
  .superRefine((data, ctx) => {
    const allowedBooking = new Set([
      "pending",
      "confirmed",
      "in_review",
      "completed",
      "cancelled",
    ]);
    const allowedInquiry = new Set([
      "new",
      "read",
      "replied",
      "resolved",
      "archived",
    ]);

    if (data.record_type === "inquiry") {
      if (!allowedInquiry.has(data.status)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["status"],
          message: "Invalid inquiry status.",
        });
      }
    } else if (!allowedBooking.has(data.status)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["status"],
        message: "Invalid appointment or admission status.",
      });
    }
  });
