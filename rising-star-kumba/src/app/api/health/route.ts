import { NextResponse } from "next/server";
import { ACADEMY_INFO, BUSINESS_SLUG } from "@/lib/academy";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: BUSINESS_SLUG,
      institution: ACADEMY_INFO.name,
      location: ACADEMY_INFO.locationFull,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
