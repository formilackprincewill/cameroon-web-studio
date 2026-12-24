import { NextResponse } from "next/server";
import { BUSINESS_SLUG, LOUNGE_PROFILE } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: LOUNGE_PROFILE.name,
      business_slug: BUSINESS_SLUG,
      location: LOUNGE_PROFILE.locationShort,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
