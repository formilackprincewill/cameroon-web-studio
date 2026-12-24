import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "caramel-patisserie-douala",
    business: BUSINESS_INFO.slug,
    brand: BUSINESS_INFO.name,
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
}
