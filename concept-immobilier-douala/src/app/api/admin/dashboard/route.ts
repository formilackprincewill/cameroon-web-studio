import { NextResponse } from 'next/server';
import { BUSINESS_SLUG, getSupabaseServerClient } from '@/lib/supabase';
import { adminDashboardSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

function isAuthError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes('pin') ||
    lower.includes('unauthorized') ||
    lower.includes('invalid') ||
    lower.includes('forbidden') ||
    lower.includes('denied')
  );
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Valid PIN is required.',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.rpc('admin_get_dashboard', {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      if (isAuthError(error.message)) {
        return NextResponse.json({ error: 'Invalid PIN.' }, { status: 401 });
      }
      return NextResponse.json(
        { error: 'Unable to load agency dashboard.', details: error.message },
        { status: 502 }
      );
    }

    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'Invalid PIN.' }, { status: 401 });
    }

    const payload = data as Record<string, unknown>;
    if (
      payload.authorized === false ||
      payload.ok === false ||
      typeof payload.error === 'string'
    ) {
      return NextResponse.json(
        { error: typeof payload.error === 'string' ? payload.error : 'Invalid PIN.' },
        { status: 401 }
      );
    }

    const records = Array.isArray(payload.records)
      ? payload.records
      : Array.isArray(payload.studio_records)
        ? payload.studio_records
        : [];

    const inquiries = Array.isArray(payload.inquiries)
      ? payload.inquiries
      : Array.isArray(payload.business_inquiries)
        ? payload.business_inquiries
        : [];

    return NextResponse.json(
      {
        ok: true,
        records,
        inquiries,
        stats: payload.stats ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { error: 'Dashboard service error.', details: message },
      { status: 500 }
    );
  }
}
