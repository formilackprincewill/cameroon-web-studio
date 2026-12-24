import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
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
          error: "Please check your order or event details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    let totalXaf = 0;
    let summary = "";
    let recordDetails: Record<string, unknown> = {};

    if (data.record_kind === "order") {
      const resolvedItems: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
      }> = [];

      for (const line of data.items) {
        const menuItem = getMenuItemById(line.id);
        if (!menuItem || menuItem.recordKind !== "order") {
          return NextResponse.json(
            {
              ok: false,
              error: `Unknown dining menu item: ${line.id}`,
            },
            { status: 400 }
          );
        }
        const subtotal = menuItem.priceXaf * line.quantity;
        totalXaf += subtotal;
        resolvedItems.push({
          id: menuItem.id,
          name: menuItem.name,
          quantity: line.quantity,
          unit_xaf: menuItem.priceXaf,
          subtotal_xaf: subtotal,
        });
      }

      const modeLabel =
        data.service_mode === "garden_table"
          ? "Al Fresco Garden Table"
          : data.service_mode === "delivery"
            ? "Kumba Town Delivery"
            : "Takeaway Pickup";

      const itemSummary = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${modeLabel} · ${itemSummary}`;
      recordDetails = {
        service_mode: data.service_mode,
        service_mode_label: modeLabel,
        guest_count: data.guest_count,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const pkg = getMenuItemById(data.package_id);
      if (!pkg || pkg.recordKind !== "event") {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown event catering package: ${data.package_id}`,
          },
          { status: 400 }
        );
      }

      // Server-authoritative pricing: base package covers up to 40 guests (120,000 XAF);
      // additional guests above 40 are billed at 3,000 XAF/guest.
      const extraGuests = Math.max(0, data.guest_count - 40);
      totalXaf = pkg.priceXaf + extraGuests * 3000;
      summary = `${data.event_type} · ${pkg.name} (${data.guest_count} Guests)`;
      recordDetails = {
        package_id: pkg.id,
        package_name: pkg.name,
        base_price_xaf: pkg.priceXaf,
        event_type: data.event_type,
        guest_count: data.guest_count,
        extra_guests: extraGuests,
        notes: data.notes || "",
      };
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: data.record_kind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not save your booking right now. Please try again or contact us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Ref: ${referenceCode}`,
      `Name: ${data.customer_name}`,
      `Type: ${data.record_kind === "event" ? "Garden Event & Catering" : "Dining / Takeaway Order"}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Summary: ${summary}`,
      `Total: ${formatXaf(totalXaf)}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: data.record_kind,
        status: "pending",
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
