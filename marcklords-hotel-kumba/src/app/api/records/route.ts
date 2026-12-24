import { NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  OFFERING_BY_ID,
  buildWhatsAppUrl,
  computeNights,
  formatXaf,
  generateReferenceCode,
} from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid reservation payload.",
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const offering = OFFERING_BY_ID[input.itemId];

  if (!offering || offering.kind !== input.recordKind) {
    return NextResponse.json(
      { ok: false, error: "Selected offering does not match reservation type." },
      { status: 400 }
    );
  }

  const referenceCode = generateReferenceCode();
  const quantity =
    input.recordKind === "room"
      ? computeNights(input.checkInDate, input.checkOutDate)
      : input.quantity;

  const unitPriceXaf = offering.priceXaf;
  const totalXaf = unitPriceXaf * quantity;
  const checkInDate = input.recordKind === "room" ? input.checkInDate : input.eventDate;
  const checkOutDate = input.recordKind === "room" ? input.checkOutDate : null;

  const insertPayload = {
    business_slug: BUSINESS_SLUG,
    reference_code: referenceCode,
    record_kind: input.recordKind,
    customer_name: input.customerName,
    customer_phone: input.customerPhone,
    customer_email: input.customerEmail ? input.customerEmail : null,
    item_name: offering.name,
    quantity,
    guests: input.guests,
    check_in_date: checkInDate,
    check_out_date: checkOutDate,
    unit_price_xaf: unitPriceXaf,
    total_xaf: totalXaf,
    status: "pending",
    notes: input.notes ? input.notes : null,
    metadata: {
      item_id: offering.id,
      unit_label: offering.unitLabel,
      source: "marcklords-web",
    },
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(insertPayload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not save reservation at this time. Please contact reception via WhatsApp.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    const scheduleSummary =
      input.recordKind === "room"
        ? `Check-in: ${checkInDate} | Check-out: ${checkOutDate} (${quantity} night${quantity > 1 ? "s" : ""})`
        : `Date: ${checkInDate} (${quantity} ${offering.unitLabel}${quantity > 1 ? "s" : ""})`;

    const whatsappMessage = [
      `Hello Marcklords Hotel Reception,`,
      `I just submitted a reservation online:`,
      `Ref: ${referenceCode}`,
      `Guest: ${input.customerName} (${input.customerPhone})`,
      `Selection: ${offering.name}`,
      scheduleSummary,
      `Guests: ${input.guests}`,
      `Estimated Total: ${formatXaf(totalXaf)}`,
      input.notes ? `Notes: ${input.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        record: {
          referenceCode,
          recordKind: input.recordKind,
          itemId: offering.id,
          itemName: offering.name,
          unitLabel: offering.unitLabel,
          quantity,
          guests: input.guests,
          checkInDate,
          checkOutDate,
          unitPriceXaf,
          totalXaf,
          customerName: input.customerName,
          customerPhone: input.customerPhone,
          status: "pending",
          whatsappUrl: buildWhatsAppUrl(whatsappMessage),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
