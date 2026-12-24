import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "miya-beauty-spa-buea",
      business: BUSINESS_INFO.name,
      business_slug: BUSINESS_INFO.businessSlug,
      location: "Molyko, Buea, Cameroon",
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
