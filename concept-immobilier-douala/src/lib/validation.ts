import { z } from 'zod';

export const recordCreateSchema = z.object({
  record_kind: z.enum(['viewing', 'management']),
  customer_name: z.string().trim().min(2, 'Nom complet requis (min. 2 caractères)').max(120),
  customer_phone: z.string().trim().min(6, 'Numéro de téléphone / WhatsApp requis').max(40),
  customer_email: z.string().trim().email('Adresse email valide requise').max(160),
  selection_title: z.string().trim().min(2, 'Bien ou service requis').max(200),
  scheduled_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date invalide (AAAA-MM-JJ)'),
  scheduled_time: z.string().trim().min(2, 'Créneau horaire requis').max(40),
  quantity_or_guests: z.coerce.number().int().min(1).max(20).default(1),
  metadata: z.object({
    service: z.string().trim().min(2).max(120),
    origin: z.string().trim().min(2).max(120),
    budget_xaf: z.coerce.number().min(0).max(50_000_000_000).default(0),
    property: z.string().trim().max(200).default(''),
    preferred_language: z.enum(['fr', 'en']).default('fr'),
  }),
  notes: z.string().trim().max(1500).optional().default(''),
});

export type RecordCreateInput = z.infer<typeof recordCreateSchema>;

export const inquiryCreateSchema = z.object({
  customer_name: z.string().trim().min(2, 'Nom complet requis').max(120),
  customer_phone: z.string().trim().min(6, 'Téléphone ou WhatsApp requis').max(40),
  customer_email: z.string().trim().email('Adresse email valide requise').max(160),
  subject: z.string().trim().min(2, 'Objet requis').max(160),
  message: z.string().trim().min(5, 'Message trop court (min. 5 caractères)').max(2000),
});

export type InquiryCreateInput = z.infer<typeof inquiryCreateSchema>;

export const adminDashboardSchema = z.object({
  pin: z.string().trim().min(4, 'Code PIN requis').max(20),
});

export const adminStatusUpdateSchema = z.object({
  pin: z.string().trim().min(4, 'Code PIN requis').max(20),
  record_type: z.enum(['record', 'inquiry']),
  id: z.string().trim().min(1, 'Identifiant requis').max(120),
  status: z.enum([
    'pending',
    'confirmed',
    'in_progress',
    'completed',
    'cancelled',
    'new',
    'contacted',
    'resolved',
    'read',
    'replied',
    'archived',
  ]),
});

export const bookingCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^CID-\d{4}-[A-Z0-9]{3,8}$/, 'Format de code dossier invalide (ex. CID-2026-1801)');
