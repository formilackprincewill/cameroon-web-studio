import { NextResponse } from "next/server";
import { BUSINESS_SLUG, EUR_TO_XAF_RATE } from "@/lib/apartments";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "rovie-estates-buea",
      business_slug: BUSINESS_SLUG,
      supabase_configured: isSupabaseConfigured(),
      eur_to_xaf_rate: EUR_TO_XAF_RATE,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
