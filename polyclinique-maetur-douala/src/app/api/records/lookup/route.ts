import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import type { StudioRecord } from "@/lib/types";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function extractRecord(data: unknown): StudioRecord | null {
  if (!data) return null;
  if (Array.isArray(data)) {
    const first = data[0];
    return first && typeof first === "object" ? (first as StudioRecord) : null;
  }
  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if ("found" in obj && obj.found === false) return null;
    if ("record" in obj && obj.record && typeof obj.record === "object") {
      return obj.record as StudioRecord;
    }
    if ("booking_code" in obj) {
      return obj as unknown as StudioRecord;
    }
  }
  return null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = lookupQuerySchema.safeParse({
      code: searchParams.get("code") ?? "",
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          found: false,
          error: "Code dossier PRM requis.",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      return NextResponse.json(
        {
          found: false,
          error: "Erreur lors de la recherche du rendez-vous.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    const record = extractRecord(data);
    if (!record) {
      return NextResponse.json(
        { found: false, error: "Aucun rendez-vous trouvé pour ce code." },
        { status: 404 }
      );
    }

    return NextResponse.json({ found: true, record }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ found: false, error: message }, { status: 500 });
  }
}
