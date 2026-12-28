import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      business: BUSINESS_SLUG,
      status: "operational",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
