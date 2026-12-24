import { NextResponse } from 'next/server';
import { BUSINESS_SLUG } from '@/lib/catalog';
import { getSupabaseClient } from '@/lib/supabase';
import { lookupCodeSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get('code') ?? '';

  const parsed = lookupCodeSchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Please enter a valid order code.',
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc('lookup_booking', {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      console.error('[GET /api/orders/lookup] RPC error:', error);
      return NextResponse.json(
        { ok: false, error: 'Could not look up that order right now.' },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] : data;

    if (!record || (typeof record === 'object' && 'error' in record && record.error)) {
      return NextResponse.json(
        {
          ok: false,
          error: `No Ngassa Supermarket order found for code "${parsed.data.code}". Please double-check your slip or contact us on WhatsApp.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, order: record }, { status: 200 });
  } catch (err) {
    console.error('[GET /api/orders/lookup] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Server error while tracking order.' },
      { status: 500 }
    );
  }
}
