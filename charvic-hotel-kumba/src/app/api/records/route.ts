import { NextResponse } from "next/server";
import { createRecordSchema } from "@/lib/validation";
import {
  SERVER_ROOM_PRICES,
  SERVER_EVENT_PRICES,
  calculateNights,
  generateBookingCode,
} from "@/lib/hotel-data";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed. Please review your reservation details.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const bookingCode = generateBookingCode();

  let totalXaf = 0;
  let nights = 1;
  let endDate: string | null = null;
  let scheduledTime = data.scheduled_time || "14:00";
  let metadata: Record<string, unknown> = {};

  if (data.record_kind === "room") {
    const unitRate = SERVER_ROOM_PRICES[data.selection_title];
    if (!unitRate) {
      return NextResponse.json(
        { error: "Selected room tier is not recognized." },
        { status: 400 }
      );
    }
    nights = calculateNights(data.scheduled_date, data.end_date);
    totalXaf = unitRate * nights;
    endDate = data.end_date;
    scheduledTime = data.scheduled_time || "14:00";
    metadata = {
      nights,
      nightly_rate_xaf: unitRate,
      airport_shuttle: data.airport_shuttle ?? false,
      source: "web_booking_engine",
    };
  } else {
    const packageRate = SERVER_EVENT_PRICES[data.selection_title];
    if (!packageRate) {
      return NextResponse.json(
        { error: "Selected event package is not recognized." },
        { status: 400 }
      );
    }
    totalXaf = packageRate;
    endDate = data.end_date ?? data.scheduled_date;
    scheduledTime = data.scheduled_time;
    metadata = {
      package_rate_xaf: packageRate,
      organization: data.organization || null,
      source: "web_event_engine",
    };
  }

  const recordPayload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: data.record_kind,
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email,
    selection_title: data.selection_title,
    scheduled_date: data.scheduled_date,
    scheduled_time: scheduledTime,
    end_date: endDate,
    quantity_or_guests: data.quantity_or_guests,
    total_xaf: totalXaf,
    metadata,
    notes: data.notes || null,
    status: "pending",
  };

  try {
    const supabase = getSupabaseClient();
    // Universal Supabase Contract: INSERT without .select()
    const { error } = await supabase.from("studio_records").insert(recordPayload);

    if (error) {
      return NextResponse.json(
        {
          error: "Could not save your reservation at this moment. Please try again.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        booking: {
          booking_code: bookingCode,
          record_kind: data.record_kind,
          selection_title: data.selection_title,
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          customer_email: data.customer_email,
          scheduled_date: data.scheduled_date,
          scheduled_time: scheduledTime,
          end_date: endDate,
          quantity_or_guests: data.quantity_or_guests,
          nights: data.record_kind === "room" ? nights : null,
          total_xaf: totalXaf,
          status: "pending",
          notes: data.notes || null,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected server error while creating reservation.",
      },
      { status: 500 }
    );
  }
}
