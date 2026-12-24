import { NextRequest, NextResponse } from 'next/server';
import { BUSINESS_SLUG, getSupabaseServerClient } from '@/lib/supabase';
import { bookingCodeSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const rawCode = request.nextUrl.searchParams.get('code') ?? '';
  const parsedCode = bookingCodeSchema.safeParse(rawCode);

  if (!parsedCode.success) {
    return NextResponse.json(
      {
        found: false,
        error: parsedCode.error.issues[0]?.message ?? 'Invalid booking code format.',
      },
      { status: 400 }
    );
  }

  const code = parsedCode.data;

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.rpc('lookup_booking', {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      return NextResponse.json(
        {
          found: false,
          error: 'Unable to reach dossier registry.',
          details: error.message,
        },
        { status: 502 }
      );
    }

    let record: Record<string, unknown> | null = null;
    if (Array.isArray(data)) {
      record = (data[0] as Record<string, unknown> | undefined) ?? null;
    } else if (data && typeof data === 'object') {
      const obj = data as Record<string, unknown>;
      if (obj.found === false) {
        record = null;
      } else if (obj.record && typeof obj.record === 'object') {
        record = obj.record as Record<string, unknown>;
      } else if (obj.booking_code || obj.id) {
        record = obj;
      }
    }

    if (!record) {
      return NextResponse.json(
        { found: false, error: 'Dossier not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ found: true, record }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { found: false, error: 'Lookup service error.', details: message },
      { status: 500 }
    );
  }
}
