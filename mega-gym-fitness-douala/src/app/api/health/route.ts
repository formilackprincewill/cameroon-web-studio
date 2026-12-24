import { NextResponse } from "next/server";
import { BUSINESS_SLUG, CLUB_PROFILE } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "mega-gym-fitness-douala",
      business_slug: BUSINESS_SLUG,
      business_name: CLUB_PROFILE.name,
      location: CLUB_PROFILE.shortLocation,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
