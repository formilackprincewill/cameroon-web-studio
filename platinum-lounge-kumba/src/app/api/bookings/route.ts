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
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your VIP reservation or grill order details.",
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
              error: `Unknown menu item: ${line.id}`,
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
        data.service_mode === "lounge_table"
          ? "Lounge Table Service"
          : data.service_mode === "kumba_delivery"
            ? "Kumba Night Delivery"
            : "VIP Express Pickup";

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
      const booth = getMenuItemById(data.booth_id);
      if (!booth || booth.recordKind !== "vip_booth") {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown VIP booth package: ${data.booth_id}`,
          },
          { status: 400 }
        );
      }

      totalXaf = booth.priceXaf;
      summary = `${booth.name} · ${data.occasion} (${data.guest_count} Guests)`;
      recordDetails = {
        booth_id: booth.id,
        booth_name: booth.name,
        occasion: data.occasion,
        guest_count: data.guest_count,
        package_price_xaf: booth.priceXaf,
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
          error:
            "Unable to save your reservation right now. Please try again or reach our VIP host on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Ref: ${referenceCode}`,
      `Guest: ${data.customer_name}`,
      `Type: ${data.record_kind === "vip_booth" ? "VIP Booth Reservation" : "Grill / Bottle Order"}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Details: ${summary}`,
      `Estimated Total: ${formatXaf(totalXaf)}`,
      data.notes ? `Special Request: ${data.notes}` : "",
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
