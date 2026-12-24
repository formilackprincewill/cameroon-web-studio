import { NextResponse } from "next/server";
import { BUSINESS_SLUG, HOTEL_INFO, ROOM_CATALOG } from "@/lib/rooms";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "mac-penny-hotel-kumba",
      business: HOTEL_INFO.name,
      business_slug: BUSINESS_SLUG,
      location: `${HOTEL_INFO.landmark}, ${HOTEL_INFO.city}`,
      room_tiers: ROOM_CATALOG.length,
      supabase_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
