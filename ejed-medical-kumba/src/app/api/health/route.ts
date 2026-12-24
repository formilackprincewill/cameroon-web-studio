import { NextResponse } from "next/server";
import { EJED_INSTITUTION } from "@/lib/ejed-data";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "ejed-medical-kumba",
      institution: `${EJED_INSTITUTION.foundationName} (${EJED_INSTITUTION.clinicName} & ${EJED_INSTITUTION.instituteAcronym})`,
      business_slug: EJED_INSTITUTION.businessSlug,
      location: EJED_INSTITUTION.locationShort,
      database_configured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
