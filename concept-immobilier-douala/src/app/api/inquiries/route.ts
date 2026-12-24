import { NextResponse } from 'next/server';
import { BUSINESS_SLUG, getSupabaseServerClient } from '@/lib/supabase';
import { inquiryCreateSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let rawBody: Record<string, unknown>;
  try {
    const json = await request.json();
    if (!json || typeof json !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }
    rawBody = json as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const normalized = {
    customer_name: rawBody.customer_name ?? rawBody.name ?? rawBody.full_name,
    customer_phone: rawBody.customer_phone ?? rawBody.phone,
    customer_email: rawBody.customer_email ?? rawBody.email,
    subject: rawBody.subject,
    message: rawBody.message,
  };

  const parsed = inquiryCreateSchema.safeParse(normalized);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed. Please check all required fields.',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseServerClient();

    const { error } = await supabase.from('business_inquiries').insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email,
      subject: data.subject,
      message: data.message,
      status: 'new',
    });

    if (error) {
      return NextResponse.json(
        { error: 'Unable to submit inquiry.', details: error.message },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, status: 'new' }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { error: 'Server error while sending inquiry.', details: message },
      { status: 500 }
    );
  }
}
