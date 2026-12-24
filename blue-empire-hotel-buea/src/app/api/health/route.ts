import { NextResponse } from "next/server";
import { BUSINESS_SLUG, HOTEL_INFO } from "@/lib/hotel-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "blue-empire-hotel-buea",
      business: BUSINESS_SLUG,
      hotel: HOTEL_INFO.name,
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
