import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/apartments";
import { createSupabaseServerClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isUnauthorizedMessage(msg: string): boolean {
  const lower = msg.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("wrong pin") ||
    lower.includes("access denied")
  );
}

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid status update payload.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      if (isUnauthorizedMessage(error.message)) {
        return NextResponse.json(
          { error: "Invalid manager PIN." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Could not update record status.", detail: error.message },
        { status: 500 }
      );
    }

    if (data && typeof data === "object") {
      const obj = data as Record<string, unknown>;
      if (
        obj.ok === false ||
        obj.authorized === false ||
        (typeof obj.error === "string" && obj.error.length > 0)
      ) {
        const msg =
          typeof obj.error === "string" ? obj.error : "Update rejected.";
        return NextResponse.json(
          { error: msg },
          { status: isUnauthorizedMessage(msg) ? 401 : 400 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        record_type,
        id,
        status,
        result: data ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { error: "Status update service error.", detail: message },
      { status: 500 }
    );
  }
}
