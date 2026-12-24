import { NextResponse } from 'next/server';
import { BUSINESS_SLUG, getSupabaseServerClient } from '@/lib/supabase';
import { adminStatusUpdateSchema } from '@/lib/validation';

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

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = adminStatusUpdateSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed for status update.',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.rpc('admin_update_status', {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      if (isAuthError(error.message)) {
        return NextResponse.json({ error: 'Invalid PIN.' }, { status: 401 });
      }
      return NextResponse.json(
        { error: 'Unable to update dossier status.', details: error.message },
        { status: 502 }
      );
    }

    if (data && typeof data === 'object') {
      const payload = data as Record<string, unknown>;
      if (payload.ok === false || payload.authorized === false) {
        return NextResponse.json(
          { error: typeof payload.error === 'string' ? payload.error : 'Unauthorized.' },
          { status: 401 }
        );
      }
    }

    return NextResponse.json(
      { ok: true, id, record_type, status },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { error: 'Status update error.', details: message },
      { status: 500 }
    );
  }
}
