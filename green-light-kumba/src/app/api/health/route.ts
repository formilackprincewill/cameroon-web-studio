import { NextResponse } from "next/server";
import { BUSINESS_PROFILE, BUSINESS_SLUG, DIVISIONS, SERVICES } from "@/lib/business";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: BUSINESS_SLUG,
      brand: BUSINESS_PROFILE.name,
      location: BUSINESS_PROFILE.addressFull,
      divisionsCount: DIVISIONS.length,
      servicesCount: SERVICES.length,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
