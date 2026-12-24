import { NextResponse } from "next/server";
import { BUSINESS_SLUG, isSupabaseConfigured } from "@/lib/supabase";
import { BUSINESS_PROFILE } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      status: "healthy",
      service: "elongo-gardens-kumba",
      business: BUSINESS_PROFILE.name,
      business_slug: BUSINESS_SLUG,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
