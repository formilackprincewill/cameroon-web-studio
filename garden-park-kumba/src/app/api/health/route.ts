import { NextResponse } from "next/server";
import { BUSINESS_NAME, BUSINESS_SLUG } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      business_slug: BUSINESS_SLUG,
      business_name: BUSINESS_NAME,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
