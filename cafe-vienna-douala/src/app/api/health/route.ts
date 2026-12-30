import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      business: BUSINESS_SLUG,
    },
    { status: 200 }
  );
}
