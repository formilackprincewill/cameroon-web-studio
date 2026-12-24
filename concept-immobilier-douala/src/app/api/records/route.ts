import { randomInt } from 'node:crypto';
import { NextResponse } from 'next/server';
import {
  BUSINESS_SLUG,
  buildWhatsAppLink,
  getSupabaseServerClient,
} from '@/lib/supabase';
import { recordCreateSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

function generateBookingCode(): string {
  const digits = randomInt(1000, 10000);
  return `CID-2026-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const parsed = recordCreateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed. Please verify all required fields.',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const booking_code = generateBookingCode();

  try {
    const supabase = getSupabaseServerClient();

    const { error } = await supabase.from('studio_records').insert({
      business_slug: BUSINESS_SLUG,
      booking_code,
      record_kind: data.record_kind,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email,
      selection_title: data.selection_title,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      end_date: null,
      quantity_or_guests: data.quantity_or_guests,
      total_xaf: 0,
      metadata: {
        service: data.metadata.service,
        origin: data.metadata.origin,
        budget_xaf: data.metadata.budget_xaf,
        property: data.metadata.property,
        preferred_language: data.metadata.preferred_language,
      },
      notes: data.notes ?? '',
      status: 'pending',
    });

    if (error) {
      return NextResponse.json(
        {
          error: 'Unable to save dossier to database.',
          details: error.message,
        },
        { status: 502 }
      );
    }

    const isEn = data.metadata.preferred_language === 'en';
    const waText = isEn
      ? `Hello Concept Immobilier & Design, I just opened dossier ${booking_code} (${data.record_kind === 'viewing' ? 'Private Viewing' : 'Property / Design Mandate'}) for "${data.selection_title}" on ${data.scheduled_date} at ${data.scheduled_time}. Name: ${data.customer_name}.`
      : `Bonjour Concept Immobilier & Design, je viens d'ouvrir le dossier ${booking_code} (${data.record_kind === 'viewing' ? 'Visite Privée' : 'Gestion / Design'}) pour « ${data.selection_title} » le ${data.scheduled_date} à ${data.scheduled_time}. Nom : ${data.customer_name}.`;

    return NextResponse.json(
      {
        ok: true,
        booking_code,
        record_kind: data.record_kind,
        selection_title: data.selection_title,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        status: 'pending',
        whatsapp_url: buildWhatsAppLink(waText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { error: 'Server error while creating dossier.', details: message },
      { status: 500 }
    );
  }
}
