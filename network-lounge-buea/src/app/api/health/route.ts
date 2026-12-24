import { NextResponse } from "next/server";
import { BUSINESS_INFO, BUSINESS_SLUG } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: BUSINESS_INFO.name,
      businessSlug: BUSINESS_SLUG,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
