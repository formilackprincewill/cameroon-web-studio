import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("denied")
  );
}

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Invalid status update payload.",
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      if (isAuthError(error.message)) {
        return NextResponse.json(
          { ok: false, error: "Invalid Resort Admin PIN." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Could not update status in Supabase.",
          details: error.message,
        },
        { status: 502 }
      );
    }

    if (data && typeof data === "object") {
      const payload = data as Record<string, unknown>;
      if (payload.ok === false || payload.error) {
        return NextResponse.json(
          {
            ok: false,
            error:
              typeof payload.error === "string"
                ? payload.error
                : "Status update was rejected.",
          },
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id,
        record_type,
        status,
        result: data ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        error: "Admin status service is temporarily unavailable.",
        details: message,
      },
      { status: 503 }
    );
  }
}
