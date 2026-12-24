import { NextResponse } from "next/server";
import { BUSINESS_INFO, BUSINESS_SLUG } from "@/lib/menu";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: BUSINESS_SLUG,
      business: BUSINESS_INFO.name,
      location: "Bisec Junction, Buea Road, Kumba, Cameroon",
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
