import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusUpdateSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const parsed = adminStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Paramètres de mise à jour invalides.",
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  try {
    const supabase = getSupabaseClient();

    const invokeUpdate = async (recordTypeArg: string) =>
      supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_record_type: recordTypeArg,
        p_id: id,
        p_status: status,
      });

    let effectiveRecordType = record_type;
    let { data, error } = await invokeUpdate(effectiveRecordType);

    // Fallback cleanly between 'booking' and 'appointment' if the RPC uses the alternate enum string
    if (
      (record_type === "booking" || record_type === "appointment") &&
      (error?.message?.toLowerCase().includes("record_type") ||
        error?.message?.toLowerCase().includes("type") ||
        (data &&
          typeof data === "object" &&
          ((data as Record<string, unknown>).ok === false ||
            (data as Record<string, unknown>).updated === false) &&
          !String((data as Record<string, unknown>).error ?? "")
            .toLowerCase()
            .includes("pin")))
    ) {
      effectiveRecordType = record_type === "booking" ? "appointment" : "booking";
      const retry = await invokeUpdate(effectiveRecordType);
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      const msg = error.message.toLowerCase();
      if (
        msg.includes("pin") ||
        msg.includes("unauthorized") ||
        msg.includes("invalid") ||
        msg.includes("forbidden")
      ) {
        return NextResponse.json(
          { error: "Code PIN incorrect. Action non autorisée." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Impossible de mettre à jour le statut.", detail: error.message },
        { status: 500 }
      );
    }

    if (data && typeof data === "object") {
      const payload = data as Record<string, unknown>;
      if (payload.authorized === false || payload.ok === false) {
        const errMsg = String(payload.error ?? "Mise à jour refusée.");
        const isAuth = errMsg.toLowerCase().includes("pin") || payload.authorized === false;
        return NextResponse.json({ error: errMsg }, { status: isAuth ? 401 : 400 });
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id,
        status,
        record_type: effectiveRecordType,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return NextResponse.json(
      { error: "Erreur serveur lors de la mise à jour.", detail: message },
      { status: 500 }
    );
  }
}
