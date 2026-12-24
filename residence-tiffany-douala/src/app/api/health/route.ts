import { NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  return NextResponse.json(
    {
      status: "ok",
      service: "residence-tiffany-douala",
      business: BUSINESS.name,
      business_slug: BUSINESS.slug,
      supabase_configured: supabaseConfigured,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
