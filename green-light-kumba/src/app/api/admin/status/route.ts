import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/business";
import { createSupabaseServerClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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

  const parsed = adminUpdateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid status update payload.",
      },
      { status: 400 }
    );
  }

  const { pin, recordType, id, status } = parsed.data;

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: recordType,
      p_id: id,
      p_status: status,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      if (
        msg.includes("invalid pin") ||
        msg.includes("unauthorized") ||
        msg.includes("access denied")
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid Operations PIN." },
          { status: 401 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error: "Could not update status.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    if (data && typeof data === "object" && !Array.isArray(data)) {
      const obj = data as Record<string, unknown>;
      if (obj.ok === false || obj.authorized === false) {
        return NextResponse.json(
          {
            ok: false,
            error:
              typeof obj.error === "string"
                ? obj.error
                : "Status update was rejected.",
          },
          { status: obj.authorized === false ? 401 : 400 }
        );
      }
    }

    return NextResponse.json(
      { ok: true, id, recordType, status },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Connection failed.";
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to Operations Portal.",
        details: message,
      },
      { status: 500 }
    );
  }
}
