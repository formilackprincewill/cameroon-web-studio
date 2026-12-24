import { NextResponse } from "next/server";
import { BUSINESS_SLUG, OPTIC_INFO } from "@/lib/optic-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    business: BUSINESS_SLUG,
    center: OPTIC_INFO.name,
    location: OPTIC_INFO.locationBadge,
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
}
