import { NextResponse } from "next/server";
import { BUSINESS_SLUG, isSupabaseConfigured } from "@/lib/supabase";
import { HOTEL_PROFILE } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: HOTEL_PROFILE.name,
      business_slug: BUSINESS_SLUG,
      location: `${HOTEL_PROFILE.address}, ${HOTEL_PROFILE.region}`,
      database_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
