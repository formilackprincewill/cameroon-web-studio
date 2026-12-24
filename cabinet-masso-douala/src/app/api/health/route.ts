import { NextResponse } from "next/server";
import { BUSINESS_SLUG, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "cabinet-masso-douala",
      business_slug: BUSINESS_SLUG,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
