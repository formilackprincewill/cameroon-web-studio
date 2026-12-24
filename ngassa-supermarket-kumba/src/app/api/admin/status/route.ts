import { NextResponse } from 'next/server';
import { BUSINESS_SLUG } from '@/lib/catalog';
import { getSupabaseClient } from '@/lib/supabase';
import { adminUpdateStatusSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Invalid status update payload.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const { pin, recordType, id, status } = parsed.data;

  try {
    const supabase = getSupabaseClient();

    // Map recordType: 'order' -> 'booking' fallback if RPC expects 'booking' or 'order'
    const primaryRecordType = recordType === 'order' ? 'booking' : 'inquiry';
    let rpcResult = await supabase.rpc('admin_update_status', {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: recordType,
      p_id: id,
      p_status: status,
    });

    // If RPC rejects 'order' with an unknown record_type error, retry with 'booking'
    const firstErrMsg = (rpcResult.error?.message ?? '').toLowerCase();
    const firstDataErr =
      rpcResult.data &&
      typeof rpcResult.data === 'object' &&
      'error' in rpcResult.data &&
      typeof (rpcResult.data as { error?: unknown }).error === 'string'
        ? ((rpcResult.data as { error: string }).error || '').toLowerCase()
        : '';

    if (
      recordType === 'order' &&
      (firstErrMsg.includes('record_type') ||
        firstErrMsg.includes('unknown') ||
        firstDataErr.includes('record_type') ||
        firstDataErr.includes('unknown'))
    ) {
      rpcResult = await supabase.rpc('admin_update_status', {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_record_type: primaryRecordType,
        p_id: id,
        p_status: status,
      });
    }

    if (rpcResult.error) {
      const msg = rpcResult.error.message || '';
      if (
        msg.toLowerCase().includes('invalid') ||
        msg.toLowerCase().includes('pin') ||
        msg.toLowerCase().includes('unauthorized')
      ) {
        return NextResponse.json(
          { ok: false, error: 'Unauthorized: invalid Store Portal PIN.' },
          { status: 401 }
        );
      }
      console.error('[PATCH /api/admin/status] RPC error:', rpcResult.error);
      return NextResponse.json(
        { ok: false, error: msg || 'Failed to update status.' },
        { status: 500 }
      );
    }

    if (
      rpcResult.data &&
      typeof rpcResult.data === 'object' &&
      'error' in rpcResult.data &&
      (rpcResult.data as { error?: unknown }).error
    ) {
      const errText = String((rpcResult.data as { error?: unknown }).error);
      const isAuth =
        errText.toLowerCase().includes('pin') ||
        errText.toLowerCase().includes('unauthorized');
      return NextResponse.json(
        { ok: false, error: errText },
        { status: isAuth ? 401 : 400 }
      );
    }

    return NextResponse.json(
      { ok: true, id, recordType, status, result: rpcResult.data },
      { status: 200 }
    );
  } catch (err) {
    console.error('[PATCH /api/admin/status] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Server error while updating status.' },
      { status: 500 }
    );
  }
}
