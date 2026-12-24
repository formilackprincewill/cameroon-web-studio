import { NextResponse } from 'next/server';
import { BUSINESS_SLUG } from '@/lib/catalog';
import { getSupabaseClient } from '@/lib/supabase';
import { createInquirySchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Please check the catering inquiry fields.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseClient();

    // IMPORTANT: public.business_inquiries has INSERT-only RLS — NEVER chain .select()
    const { error } = await supabase.from('business_inquiries').insert({
      business_slug: BUSINESS_SLUG,
      sender_name: data.senderName,
      sender_phone: data.senderPhone,
      sender_email: data.senderEmail ? data.senderEmail : null,
      subject: data.subject,
      message: data.message,
      status: 'new',
    });

    if (error) {
      console.error('[POST /api/inquiries] Supabase insert error:', error);
      return NextResponse.json(
        {
          ok: false,
          error:
            'Could not submit your inquiry right now. Please reach us directly on WhatsApp (+237 6 79 95 39 00).',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        inquiry: {
          business_slug: BUSINESS_SLUG,
          sender_name: data.senderName,
          sender_phone: data.senderPhone,
          sender_email: data.senderEmail || null,
          subject: data.subject,
          message: data.message,
          status: 'new',
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/inquiries] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Server error while saving inquiry.' },
      { status: 500 }
    );
  }
}
