import { NextResponse } from 'next/server';
import { BUSINESS_SLUG } from '@/lib/catalog';
import { getSupabaseClient } from '@/lib/supabase';
import { adminDashboardSchema } from '@/lib/validation';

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

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Store PIN is required.',
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc('admin_get_dashboard', {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message || '';
      if (
        msg.toLowerCase().includes('invalid') ||
        msg.toLowerCase().includes('pin') ||
        msg.toLowerCase().includes('unauthorized') ||
        error.code === '42501'
      ) {
        return NextResponse.json(
          { ok: false, error: 'Invalid Store Portal PIN. Please try again.' },
          { status: 401 }
        );
      }
      console.error('[POST /api/admin/dashboard] RPC error:', error);
      return NextResponse.json(
        { ok: false, error: 'Failed to load store dashboard.' },
        { status: 500 }
      );
    }

    if (!data || (typeof data === 'object' && 'error' in data && data.error)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            (typeof data === 'object' && data && 'error' in data && String(data.error)) ||
            'Invalid Store Portal PIN.',
        },
        { status: 401 }
      );
    }

    // Normalize returned object across possible RPC key shapes
    const payload = data as Record<string, unknown>;
    const rawOrders =
      payload.orders ?? payload.bookings ?? payload.records ?? payload.supermarket_orders ?? [];
    const rawInquiries = payload.inquiries ?? [];

    return NextResponse.json(
      {
        ok: true,
        orders: Array.isArray(rawOrders) ? rawOrders : [],
        inquiries: Array.isArray(rawInquiries) ? rawInquiries : [],
        rawSummary: payload.summary ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[POST /api/admin/dashboard] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Server error while authenticating Store Portal.' },
      { status: 500 }
    );
  }
}
