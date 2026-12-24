import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "polyclinique-maetur-douala",
      business_slug: BUSINESS_SLUG,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
