import { NextResponse } from "next/server";
import { BUSINESS_SLUG, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "reine-blanche-douala",
      business: BUSINESS_SLUG,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
