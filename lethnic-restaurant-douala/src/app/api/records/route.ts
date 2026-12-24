import { NextResponse } from "next/server";
import {
  BUSINESS_PROFILE,
  computeServerTotalXaf,
  createRecordSchema,
  findCatalogItem,
  formatXaf,
  generateBookingRef,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const item = findCatalogItem(data.record_kind, data.item_id);
  if (!item) {
    return NextResponse.json(
      { ok: false, error: "Unknown menu or reservation item." },
      { status: 400 }
    );
  }

  if (data.quantity < item.minQuantity || data.quantity > item.maxQuantity) {
    return NextResponse.json(
      {
        ok: false,
        error: `Quantity must be between ${item.minQuantity} and ${item.maxQuantity}.`,
      },
      { status: 400 }
    );
  }

  const totalXaf = computeServerTotalXaf(item, data.quantity);
  const referenceCode = generateBookingRef();
  const lang = data.lang ?? "fr";
  const itemTitle = lang === "en" ? item.titleEn : item.titleFr;

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: data.record_kind,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      item_title: itemTitle,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      quantity: data.quantity,
      total_xaf: totalXaf,
      status: "pending",
      notes: data.notes || null,
      metadata: {
        item_id: item.id,
        unit_price_xaf: item.priceXaf,
        per_guest: Boolean(item.perGuest),
        lang,
      },
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Database insert failed.", message: error.message },
        { status: 500 }
      );
    }

    const whatsappText =
      lang === "en"
        ? `Hello L'Ethnic Restaurant Bonapriso! I just submitted a ${
            data.record_kind === "table" ? "table reservation" : "takeaway order"
          }.\nRef: ${referenceCode}\nSelection: ${itemTitle}\nDate: ${
            data.scheduled_date
          } at ${data.scheduled_time}\nGuests/Qty: ${
            data.quantity
          }\nTotal: ${formatXaf(totalXaf, "en")}\nName: ${data.customer_name}`
        : `Bonjour L'Ethnic Restaurant Bonapriso ! Je viens d'enregistrer une ${
            data.record_kind === "table" ? "réservation de table" : "commande à emporter"
          }.\nRéf : ${referenceCode}\nChoix : ${itemTitle}\nDate : ${
            data.scheduled_date
          } à ${data.scheduled_time}\nConvives/Qté : ${
            data.quantity
          }\nTotal : ${formatXaf(totalXaf, "fr")}\nNom : ${data.customer_name}`;

    const whatsappUrl = `${BUSINESS_PROFILE.whatsappUrl}?text=${encodeURIComponent(
      whatsappText
    )}`;

    return NextResponse.json(
      {
        ok: true,
        record: {
          reference_code: referenceCode,
          record_kind: data.record_kind,
          item_title: itemTitle,
          scheduled_date: data.scheduled_date,
          scheduled_time: data.scheduled_time,
          quantity: data.quantity,
          total_xaf: totalXaf,
          status: "pending",
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          whatsapp_url: whatsappUrl,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
