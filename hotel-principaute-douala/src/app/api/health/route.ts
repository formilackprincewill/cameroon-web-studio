import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      business: BUSINESS_SLUG,
      hotel: "Hôtel La Principauté Bonapriso",
      location: "Rue Koloko, Bonapriso, Douala, Cameroon",
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
