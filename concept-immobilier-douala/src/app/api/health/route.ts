import { NextResponse } from 'next/server';
import { BUSINESS_CONTACT, BUSINESS_SLUG, isSupabaseConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      business: BUSINESS_CONTACT.name,
      business_slug: BUSINESS_SLUG,
      accreditation: BUSINESS_CONTACT.accreditation,
      location: BUSINESS_CONTACT.address,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
