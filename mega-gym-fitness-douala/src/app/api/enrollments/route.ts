import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import { resolvePlanPriceXaf, type BillingCycle } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { enrollmentSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

function generateBookingCode(): string {
  const num = randomInt(1000, 10000);
  return `MGF-2026-${num}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = enrollmentSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstMessage =
      parsed.error.issues[0]?.message ?? "Données d'inscription invalides.";
    return NextResponse.json(
      {
        ok: false,
        error: firstMessage,
        details: fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const totalXaf = resolvePlanPriceXaf(
    input.plan_tier,
    input.billing_cycle as BillingCycle
  );

  if (totalXaf === null || totalXaf <= 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Impossible de déterminer le tarif officiel pour cette formule.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Configuration Supabase manquante sur le serveur." },
      { status: 503 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    let bookingCode = generateBookingCode();
    let lastError: { message: string; code?: string } | null = null;

    // Retry up to 3 times on unique booking_code collision (Postgres 23505)
    for (let attempt = 0; attempt < 3; attempt++) {
      // IMPORTANT: INSERT-only RLS for anon — NEVER chain .select() after .insert()
      const { error } = await supabase.from("gym_enrollments").insert({
        booking_code: bookingCode,
        member_name: input.member_name,
        member_phone: input.member_phone,
        member_email: input.member_email,
        plan_tier: input.plan_tier,
        billing_cycle: input.billing_cycle,
        start_date: input.start_date,
        fitness_goal: input.fitness_goal,
        total_xaf: totalXaf,
        preferred_language: input.preferred_language,
        notes: input.notes,
        status: "pending",
      });

      if (!error) {
        return NextResponse.json(
          {
            ok: true,
            enrollment: {
              booking_code: bookingCode,
              member_name: input.member_name,
              member_phone: input.member_phone,
              member_email: input.member_email,
              plan_tier: input.plan_tier,
              billing_cycle: input.billing_cycle,
              start_date: input.start_date,
              fitness_goal: input.fitness_goal,
              total_xaf: totalXaf,
              preferred_language: input.preferred_language,
              notes: input.notes,
              status: "pending",
            },
          },
          { status: 201 }
        );
      }

      lastError = error;
      if (error.code === "23505") {
        bookingCode = generateBookingCode();
        continue;
      }
      break;
    }

    console.error("[POST /api/enrollments] Supabase insert error:", lastError);
    return NextResponse.json(
      {
        ok: false,
        error:
          "L'enregistrement de votre inscription a échoué. Veuillez réessayer ou contacter le club.",
      },
      { status: 502 }
    );
  } catch (err) {
    console.error("[POST /api/enrollments] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Erreur interne lors du traitement de votre inscription.",
      },
      { status: 500 }
    );
  }
}
