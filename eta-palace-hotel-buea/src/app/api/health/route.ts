import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseConfig } from "@/lib/supabase";

export async function GET() {
  const { configured } = getSupabaseConfig();

  return NextResponse.json(
    {
      status: "ok",
      service: "eta-palace-hotel-buea",
      business_slug: BUSINESS_SLUG,
      supabase_configured: configured,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
