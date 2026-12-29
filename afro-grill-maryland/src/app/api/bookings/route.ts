import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatUsd,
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
          error: "Please check your order or event catering details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    let totalUsd = 0;
    let summary = "";
    let details: Record<string, unknown> = {};

    if (data.record_kind === "order") {
      const resolvedItems: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_usd: number;
        subtotal_usd: number;
      }> = [];

      for (const line of data.items) {
        const menuItem = getMenuItemById(line.id);
        if (!menuItem || menuItem.recordKind !== "order") {
          return NextResponse.json(
            {
              ok: false,
              error: `Unknown menu or catering item: ${line.id}`,
            },
            { status: 400 }
          );
        }
        const subtotal = menuItem.priceUsd * line.quantity;
        totalUsd += subtotal;
        resolvedItems.push({
          id: menuItem.id,
          name: menuItem.name,
          quantity: line.quantity,
          unit_usd: menuItem.priceUsd,
          subtotal_usd: subtotal,
        });
      }

      const modeLabel =
        data.service_mode === "dine_in"
          ? `Dine-In Table (${data.guest_count} Guests)`
          : data.service_mode === "catering_pickup"
            ? "Catering Tray Pickup (Laurel, MD)"
            : "Laurel Takeout Pickup";

      const itemSummary = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${modeLabel} · ${itemSummary}`;
      details = {
        currency: "USD",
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

      // Base package covers up to 50 guests ($950); additional guests billed at $18/guest.
      const extraGuests = Math.max(0, data.guest_count - 50);
      totalUsd = pkg.priceUsd + extraGuests * 18;
      summary = `${data.event_type} · ${pkg.name} (${data.guest_count} Guests · ${data.event_location})`;
      details = {
        currency: "USD",
        package_id: pkg.id,
        package_name: pkg.name,
        base_price_usd: pkg.priceUsd,
        event_type: data.event_type,
        event_location: data.event_location,
        guest_count: data.guest_count,
        extra_guests: extraGuests,
        notes: data.notes || "",
      };
    }

    const totalInt = Math.round(totalUsd);
    const supabase = getSupabaseClient();

    // Note: integer USD amount is stored in studio_records.total_xaf per shared schema.
    // Do NOT chain .select() after .insert() (RLS anon insert-only policy).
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
      total_xaf: totalInt,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your order right now. Please try again or text/WhatsApp us at +1 (240) 543-4765.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} Laurel!`,
      `Ref: ${referenceCode}`,
      `Name: ${data.customer_name}`,
      `Type: ${data.record_kind === "event" ? "DMV Event Catering" : "Takeout / Table / Tray Order"}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Summary: ${summary}`,
      `Estimated Total: ${formatUsd(totalInt)}`,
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
        total_usd: totalInt,
        total_xaf: totalInt,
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
