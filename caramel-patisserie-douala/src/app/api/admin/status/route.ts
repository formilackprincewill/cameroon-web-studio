import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthError(message?: string): boolean {
  if (!message) return false;
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("access denied")
  );
}

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Paramètres de mise à jour invalides / Invalid status update payload.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: BUSINESS_INFO.slug,
    p_pin: pin,
    p_record_type: record_type,
    p_id: id,
    p_status: status,
  });

  if (error) {
    if (isAuthError(error.message)) {
      return NextResponse.json(
        { error: "Code PIN incorrect / Invalid PIN." },
        { status: 401 }
      );
    }
    console.error("[PATCH /api/admin/status] RPC error:", error);
    return NextResponse.json(
      { error: "Impossible de mettre à jour le statut / Status update failed." },
      { status: 500 }
    );
  }

  if (data && typeof data === "object" && !Array.isArray(data)) {
    const obj = data as Record<string, unknown>;
    if (
      ("authorized" in obj && obj.authorized === false) ||
      ("ok" in obj && obj.ok === false) ||
      ("success" in obj && obj.success === false)
    ) {
      return NextResponse.json(
        {
          error:
            typeof obj.error === "string"
              ? obj.error
              : "Action non autorisée / Unauthorized status update.",
        },
        { status: 401 }
      );
    }
  }

  return NextResponse.json({
    success: true,
    record_type,
    id,
    status,
    result: data ?? null,
  });
}
