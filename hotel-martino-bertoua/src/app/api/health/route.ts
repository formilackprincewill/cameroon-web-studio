import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/supabase";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      business: BUSINESS_SLUG,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
