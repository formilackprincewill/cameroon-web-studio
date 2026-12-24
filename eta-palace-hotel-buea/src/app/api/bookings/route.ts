import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase";
import { findCatalogItem, generateBookingCode } from "@/lib/catalog";
import { createBookingSchema } from "@/lib/validation";

function addDaysIso(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function diffDaysIso(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00Z`).getTime();
  const end = new Date(`${endIso}T00:00:00Z`).getTime();
  return Math.round((end - start) / 86400000);
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createBookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed. Please review your reservation details.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const catalogItem = findCatalogItem(input.booking_kind, input.selection_name);

  if (!catalogItem) {
    return NextResponse.json(
      {
        error:
          "Selected room tier or conference package is not recognized in our official tariff schedule.",
      },
      { status: 400 }
    );
  }

  if (input.guests > catalogItem.maxGuests) {
    return NextResponse.json(
      {
        error: `Selected option supports up to ${catalogItem.maxGuests} guest(s).`,
        details: {
          guests: [
            `Maximum capacity for ${catalogItem.name} is ${catalogItem.maxGuests}.`,
          ],
        },
      },
      { status: 400 }
    );
  }

  let nightsOrDays = input.nights_or_days ?? 1;
  let resolvedCheckOut: string | null = null;

  if (input.booking_kind === "room") {
    if (input.check_out && input.check_out.length > 0) {
      const diff = diffDaysIso(input.check_in, input.check_out);
      if (diff < 1 || diff > 90) {
        return NextResponse.json(
          {
            error: "Room stay duration must be between 1 and 90 nights.",
            details: {
              check_out: ["Stay duration must be between 1 and 90 nights."],
            },
          },
          { status: 400 }
        );
      }
      nightsOrDays = diff;
      resolvedCheckOut = input.check_out;
    } else {
      nightsOrDays = Math.min(90, Math.max(1, nightsOrDays));
      resolvedCheckOut = addDaysIso(input.check_in, nightsOrDays);
    }
  } else {
    if (input.check_out && input.check_out.length > 0) {
      const diff = diffDaysIso(input.check_in, input.check_out);
      const inclusiveDays = diff + 1;
      if (inclusiveDays < 1 || inclusiveDays > 90) {
        return NextResponse.json(
          {
            error: "Conference/event duration must be between 1 and 90 days.",
          },
          { status: 400 }
        );
      }
      nightsOrDays = inclusiveDays;
      resolvedCheckOut = input.check_out;
    } else {
      nightsOrDays = Math.min(90, Math.max(1, nightsOrDays));
      resolvedCheckOut =
        nightsOrDays > 1 ? addDaysIso(input.check_in, nightsOrDays - 1) : null;
    }
  }

  const unitPriceXaf = catalogItem.unitPriceXaf;
  const totalXaf = unitPriceXaf * nightsOrDays;

  let supabase;
  try {
    supabase = createServerSupabaseClient();
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Database service unavailable.",
      },
      { status: 503 }
    );
  }

  // Insert-only RLS for anon: never chain .select() after .insert()
  let lastError: string | null = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const bookingCode = generateBookingCode();
    const record = {
      booking_code: bookingCode,
      booking_kind: input.booking_kind,
      guest_name: input.guest_name,
      guest_phone: input.guest_phone,
      guest_email: input.guest_email ? input.guest_email : null,
      organization: input.organization ? input.organization : null,
      selection_name: catalogItem.name,
      unit_price_xaf: unitPriceXaf,
      check_in: input.check_in,
      check_out: resolvedCheckOut,
      nights_or_days: nightsOrDays,
      guests: input.guests,
      total_xaf: totalXaf,
      preferred_language: input.preferred_language,
      special_requests: input.special_requests ? input.special_requests : null,
      status: "pending" as const,
    };

    const { error } = await supabase
      .from("eta_palace_bookings")
      .insert(record);

    if (!error) {
      return NextResponse.json(
        {
          ok: true,
          booking: record,
        },
        { status: 201 }
      );
    }

    lastError = error.message;
    // Retry only if unique booking_code collision (PostgreSQL 23505)
    if (error.code !== "23505") {
      break;
    }
  }

  return NextResponse.json(
    {
      error: "Unable to record reservation at this time.",
      details: lastError,
    },
    { status: 500 }
  );
}
