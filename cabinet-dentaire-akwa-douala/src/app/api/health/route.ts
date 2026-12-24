import { NextResponse } from "next/server";
import { BUSINESS_SLUG, CLINIC_INFO } from "@/lib/clinic-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      business: BUSINESS_SLUG,
      clinic: CLINIC_INFO.name,
      doctor: CLINIC_INFO.doctor,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
