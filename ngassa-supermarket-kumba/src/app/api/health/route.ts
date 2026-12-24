import { NextResponse } from 'next/server';
import { BUSINESS_PROFILE, BUSINESS_SLUG } from '@/lib/catalog';
import { isSupabaseConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: 'ngassa-supermarket-kumba',
      business: BUSINESS_PROFILE.name,
      business_slug: BUSINESS_SLUG,
      location: BUSINESS_PROFILE.addressShort,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
