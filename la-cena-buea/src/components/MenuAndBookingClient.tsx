"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  VIP_LOUNGE_PACKAGES,
  formatXaf,
  type MenuCategoryId,
} from "@/lib/menu";

type BookingTab = "table_reservation" | "takeaway_order" | "vip_lounge";

interface BookingConfirmation {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function MenuAndBookingClient() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("grills");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bookingTab, setBookingTab] = useState<BookingTab>("table_reservation");

  // Shared form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [notes, setNotes] = useState("");

  // Table reservation fields
  const [guestCount, setGuestCount] = useState(2);
  const [seatingArea, setSeatingArea] = useState<
    "main_dining" | "cocktail_lounge" | "terrace"
  >("main_dining");
  const [occasion, setOccasion] = useState("Evening Dining");

  // Takeaway fields
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "pickup" | "buea_delivery"
  >("pickup");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // VIP Lounge fields
  const [vipPackageId, setVipPackageId] = useState(VIP_LOUNGE_PACKAGES[0].id);
  const [vipGuests, setVipGuests] = useState(6);
  const [vipOccasion, setVipOccasion] = useState("VIP Lounge Night");

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleMenuItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory),
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (!item) return null;
        return {
          ...item,
          quantity,
          subtotal: item.priceXaf * quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const cartItemCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.quantity, 0),
    [cartLines]
  );

  const cartSubtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.subtotal, 0),
    [cartLines]
  );

  const selectedVipPackage = useMemo(
    () =>
      VIP_LOUNGE_PACKAGES.find((p) => p.id === vipPackageId) ??
      VIP_LOUNGE_PACKAGES[0],
    [vipPackageId]
  );

  const estimatedTotal = useMemo(() => {
    if (bookingTab === "takeaway_order") {
      return cartSubtotal + (fulfillmentMode === "buea_delivery" ? 1500 : 0);
    }
    if (bookingTab === "vip_lounge") {
      return selectedVipPackage.priceXaf;
    }
    return cartSubtotal;
  }, [bookingTab, cartSubtotal, fulfillmentMode, selectedVipPackage]);

  function updateQty(itemId: string, delta: number) {
    setCart((prev) => {
      const next = (prev[itemId] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: Math.min(25, next) };
    });
  }

  function jumpToTakeaway() {
    setBookingTab("takeaway_order");
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setConfirmation(null);

    if (bookingTab === "takeaway_order" && cartLines.length === 0) {
      setError(
        "Please add at least one dish or cocktail from the menu above before placing a takeaway order."
      );
      return;
    }

    setSubmitting(true);
    try {
      let payload: Record<string, unknown>;

      if (bookingTab === "table_reservation") {
        payload = {
          booking_type: "table_reservation",
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: Number(guestCount),
          seating_area: seatingArea,
          occasion,
          preorder_items: cartLines.map((l) => ({
            id: l.id,
            quantity: l.quantity,
          })),
          notes,
        };
      } else if (bookingTab === "takeaway_order") {
        payload = {
          booking_type: "takeaway_order",
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          fulfillment_mode: fulfillmentMode,
          delivery_address: deliveryAddress,
          items: cartLines.map((l) => ({ id: l.id, quantity: l.quantity })),
          notes,
        };
      } else {
        payload = {
          booking_type: "vip_lounge",
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          package_id: vipPackageId,
          guest_count: Number(vipGuests),
          occasion: vipOccasion,
          notes,
        };
      }

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || "Could not complete your booking. Please try again."
        );
        return;
      }

      setConfirmation(data as BookingConfirmation);
      if (bookingTab === "takeaway_order") {
        setCart({});
      }
      setNotes("");
    } catch {
      setError("Network error while sending your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* INTERACTIVE MENU SECTION */}
      <section
        id="menu"
        className="relative border-t border-[#D4A359]/15 bg-[#110C0E] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A359]">
                Evening Carte &amp; Cellar
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium text-[#FAF6F0] sm:text-5xl">
                Curated for the{" "}
                <span className="italic text-[#D4A359]">Table &amp; Glass</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B9AEA0] sm:text-base">
                Browse our four signature chapters. Tap{" "}
                <strong className="font-medium text-[#FAF6F0]">+ Add</strong> on
                any dish or bottle to build a takeaway order or pre-order for
                your reserved table.
              </p>
            </div>

            {cartItemCount > 0 && (
              <button
                type="button"
                onClick={jumpToTakeaway}
                className="inline-flex items-center gap-3 self-start rounded-full border border-[#D4A359]/60 bg-[#1C1518] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-lg transition-all hover:bg-[#D4A359] hover:text-[#0D0A0B] md:self-auto"
              >
                <ShoppingBag className="h-4 w-4 text-[#D4A359]" />
                <span>
                  {cartItemCount} {cartItemCount === 1 ? "Item" : "Items"} ·{" "}
                  {formatXaf(cartSubtotal)}
                </span>
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#FAF6F0]/10 pb-6">
            {MENU_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "bg-[#D4A359] text-[#0D0A0B] shadow-md shadow-[#D4A359]/20"
                      : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0] hover:border-[#D4A359]/50 hover:text-[#FAF6F0]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <p className="mt-6 text-sm italic text-[#D4A359]/90">
              {activeCategoryMeta.subtitle}
            </p>
          )}

          {/* Menu Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleMenuItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-6 transition-all hover:border-[#D4A359]/45"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-xl font-medium text-[#FAF6F0]">
                            {item.name}
                          </h3>
                          {item.tag && (
                            <span className="rounded-full border border-[#D4A359]/40 bg-[#D4A359]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E8C78B]">
                              {item.tag}
                            </span>
                          )}
                          {item.spicy && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#C85A32]/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F0916E]">
                              <Flame className="h-3 w-3" />
                              Spiced
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="shrink-0 font-semibold text-[#D4A359]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#B9AEA0]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#FAF6F0]/10 pt-4">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8D8276]">
                      {item.serves ? `Ideal for ${item.serves}` : "Prepared Fresh"}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A359]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C78B] transition-colors hover:bg-[#D4A359] hover:text-[#0D0A0B]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A359] bg-[#0D0A0B] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#FAF6F0] hover:bg-[#D4A359]/20"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-semibold text-[#D4A359]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#FAF6F0] hover:bg-[#D4A359]/20"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE RESERVATION / TAKEAWAY / VIP LOUNGE BOOKING SECTION */}
      <section
        id="reserve"
        className="relative border-t border-[#D4A359]/15 bg-[#0D0A0B] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A359]">
              Instant Concierge Booking
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[#FAF6F0] sm:text-5xl">
              Reserve Your Evening or{" "}
              <span className="italic text-[#D4A359]">Order Takeaway</span>
            </h2>
            <p className="mt-3 text-sm text-[#B9AEA0] sm:text-base">
              Every submission is recorded live in our Molyko hospitality desk
              and issues an instant{" "}
              <span className="font-mono text-[#E8C78B]">LCN-2026-XXXX</span>{" "}
              tracking code.
            </p>
          </div>

          {/* Booking Mode Tabs */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setBookingTab("table_reservation");
                setError(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                bookingTab === "table_reservation"
                  ? "bg-[#D4A359] text-[#0D0A0B]"
                  : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0] hover:border-[#D4A359]/50 hover:text-[#FAF6F0]"
              }`}
            >
              <UtensilsCrossed className="h-4 w-4" />
              Table Reservation
            </button>
            <button
              type="button"
              onClick={() => {
                setBookingTab("takeaway_order");
                setError(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                bookingTab === "takeaway_order"
                  ? "bg-[#C85A32] text-[#FAF6F0]"
                  : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0] hover:border-[#C85A32]/60 hover:text-[#FAF6F0]"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              Takeaway / Delivery
              {cartItemCount > 0 && (
                <span className="rounded-full bg-[#0D0A0B]/30 px-2 py-0.5 text-[10px]">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setBookingTab("vip_lounge");
                setError(null);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                bookingTab === "vip_lounge"
                  ? "bg-[#D4A359] text-[#0D0A0B]"
                  : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0] hover:border-[#D4A359]/50 hover:text-[#FAF6F0]"
              }`}
            >
              <Crown className="h-4 w-4" />
              VIP Lounge Booth
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#D4A359]/25 bg-[#161113] p-6 sm:p-8"
              >
                {bookingTab === "table_reservation" && (
                  <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                        Guests
                      </label>
                      <div className="relative">
                        <Users className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#8D8276]" />
                        <input
                          type="number"
                          min={1}
                          max={30}
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(Number(e.target.value) || 1)
                          }
                          required
                          className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] py-2.5 pr-3 pl-10 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                        Seating Zone
                      </label>
                      <select
                        value={seatingArea}
                        onChange={(e) =>
                          setSeatingArea(
                            e.target.value as
                              | "main_dining"
                              | "cocktail_lounge"
                              | "terrace"
                          )
                        }
                        className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-3.5 py-2.5 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                      >
                        <option value="main_dining">Main Dining Room</option>
                        <option value="cocktail_lounge">Cocktail Lounge</option>
                        <option value="terrace">Evening Terrace</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                        Occasion
                      </label>
                      <input
                        type="text"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        placeholder="Date night, Business..."
                        className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-3.5 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {bookingTab === "takeaway_order" && (
                  <div className="mb-6 space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode("pickup")}
                        className={`rounded-xl border p-4 text-left transition-all ${
                          fulfillmentMode === "pickup"
                            ? "border-[#D4A359] bg-[#D4A359]/10"
                            : "border-[#FAF6F0]/15 bg-[#0D0A0B]"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                          Molyko Counter Pickup
                        </p>
                        <p className="mt-1 text-xs text-[#B9AEA0]">
                          Ready in 25–35 mins · Free
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode("buea_delivery")}
                        className={`rounded-xl border p-4 text-left transition-all ${
                          fulfillmentMode === "buea_delivery"
                            ? "border-[#D4A359] bg-[#D4A359]/10"
                            : "border-[#FAF6F0]/15 bg-[#0D0A0B]"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]">
                          Buea / Molyko Delivery
                        </p>
                        <p className="mt-1 text-xs text-[#B9AEA0]">
                          Dispatch rider · +1,500 XAF
                        </p>
                      </button>
                    </div>
                    {fulfillmentMode === "buea_delivery" && (
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                          Delivery Landmark / Address in Buea
                        </label>
                        <input
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Checkpoint Molyko, UB Junction, Great Soppo..."
                          className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                {bookingTab === "vip_lounge" && (
                  <div className="mb-6 space-y-4">
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                      Select VIP Experience Package
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      {VIP_LOUNGE_PACKAGES.map((pkg) => {
                        const selected = pkg.id === vipPackageId;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setVipPackageId(pkg.id)}
                            className={`rounded-xl border p-4 text-left transition-all ${
                              selected
                                ? "border-[#D4A359] bg-[#D4A359]/10"
                                : "border-[#FAF6F0]/15 bg-[#0D0A0B] hover:border-[#D4A359]/40"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-editorial text-lg text-[#FAF6F0]">
                                {pkg.name}
                              </span>
                              <span className="text-sm font-semibold text-[#D4A359]">
                                {formatXaf(pkg.priceXaf)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#E8C78B]">
                              {pkg.guests}
                            </p>
                            <ul className="mt-2 space-y-1 text-xs text-[#B9AEA0]">
                              {pkg.highlights.map((h) => (
                                <li key={h}>• {h}</li>
                              ))}
                            </ul>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                          Party Size
                        </label>
                        <input
                          type="number"
                          min={2}
                          max={40}
                          value={vipGuests}
                          onChange={(e) =>
                            setVipGuests(Number(e.target.value) || 2)
                          }
                          required
                          className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                          Celebration / Occasion
                        </label>
                        <input
                          type="text"
                          value={vipOccasion}
                          onChange={(e) => setVipOccasion(e.target.value)}
                          placeholder="Birthday, Promotion, VIP Night"
                          className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Shared Guest & Schedule Fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ndi Emmanuella"
                      className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                      Date *
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#8D8276]" />
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] py-2.5 pr-3 pl-10 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-[#8D8276]" />
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] py-2.5 pr-3 pl-10 text-sm text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#D4A359]">
                    Special Requests / Spice Level / Allergies
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Window table, extra piment on the side, birthday candle..."
                    className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="mt-5 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A359] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0B] transition-all hover:bg-[#E8C78B] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming with LA CENA...
                    </>
                  ) : bookingTab === "table_reservation" ? (
                    "Confirm Table Reservation"
                  ) : bookingTab === "takeaway_order" ? (
                    `Place Takeaway Order (${formatXaf(estimatedTotal)})`
                  ) : (
                    `Reserve VIP Lounge (${formatXaf(estimatedTotal)})`
                  )}
                </button>
              </form>
            </div>

            {/* Right Summary & Live Confirmation Column */}
            <div className="space-y-6 lg:col-span-5">
              {confirmation ? (
                <div className="rounded-2xl border border-[#D4A359] bg-gradient-to-b from-[#1E1619] to-[#130E10] p-6 shadow-2xl">
                  <div className="flex items-center gap-2.5 text-[#D4A359]">
                    <CheckCircle2 className="h-6 w-6" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Booking Recorded
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl text-[#FAF6F0]">
                    We look forward to hosting you.
                  </h3>
                  <div className="mt-5 rounded-xl border border-[#D4A359]/40 bg-[#0D0A0B] p-4 text-center">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#B9AEA0]">
                      Your Tracking Code
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#D4A359]">
                      {confirmation.reference_code}
                    </p>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4 border-b border-[#FAF6F0]/10 pb-2">
                      <dt className="text-[#B9AEA0]">Date &amp; Time</dt>
                      <dd className="font-medium text-[#FAF6F0]">
                        {confirmation.scheduled_date} at{" "}
                        {confirmation.scheduled_time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#FAF6F0]/10 pb-2">
                      <dt className="text-[#B9AEA0]">Status</dt>
                      <dd className="rounded-full bg-[#D4A359]/20 px-2.5 py-0.5 text-xs font-semibold uppercase text-[#E8C78B]">
                        {confirmation.status}
                      </dd>
                    </div>
                    {confirmation.total_xaf > 0 && (
                      <div className="flex justify-between gap-4 border-b border-[#FAF6F0]/10 pb-2">
                        <dt className="text-[#B9AEA0]">Estimated Total</dt>
                        <dd className="font-semibold text-[#D4A359]">
                          {formatXaf(confirmation.total_xaf)}
                        </dd>
                      </div>
                    )}
                    <div className="pt-1">
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#B9AEA0]">
                        Summary
                      </dt>
                      <dd className="mt-1 text-sm text-[#FAF6F0]">
                        {confirmation.summary}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Confirmation on WhatsApp
                  </a>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-xl text-[#FAF6F0]">
                      {bookingTab === "vip_lounge"
                        ? "Selected VIP Package"
                        : "Your Order Tray"}
                    </h3>
                    {cartLines.length > 0 && bookingTab !== "vip_lounge" && (
                      <button
                        type="button"
                        onClick={() => setCart({})}
                        className="inline-flex items-center gap-1 text-xs text-[#B9AEA0] hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Clear
                      </button>
                    )}
                  </div>

                  {bookingTab === "vip_lounge" ? (
                    <div className="mt-4 space-y-3">
                      <p className="text-base font-medium text-[#E8C78B]">
                        {selectedVipPackage.name}
                      </p>
                      <p className="text-xs text-[#B9AEA0]">
                        {selectedVipPackage.guests}
                      </p>
                      <div className="border-t border-[#FAF6F0]/10 pt-3 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.14em] text-[#B9AEA0]">
                          Package Total
                        </span>
                        <span className="text-lg font-semibold text-[#D4A359]">
                          {formatXaf(selectedVipPackage.priceXaf)}
                        </span>
                      </div>
                    </div>
                  ) : cartLines.length === 0 ? (
                    <div className="mt-4 rounded-xl border border-dashed border-[#FAF6F0]/15 bg-[#0D0A0B]/60 p-6 text-center">
                      <Sparkles className="mx-auto h-6 w-6 text-[#D4A359]/70" />
                      <p className="mt-2 text-sm text-[#B9AEA0]">
                        {bookingTab === "table_reservation"
                          ? "Optional: Add dishes or bottles from the menu above if you'd like them waiting when you arrive."
                          : "Your takeaway tray is empty. Tap + Add on any dish or cocktail in the menu above."}
                      </p>
                      <a
                        href="#menu"
                        className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A359] hover:text-[#E8C78B]"
                      >
                        Browse Menu ↑
                      </a>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {cartLines.map((line) => (
                        <div
                          key={line.id}
                          className="flex items-center justify-between gap-3 border-b border-[#FAF6F0]/10 pb-3 text-sm"
                        >
                          <div>
                            <p className="font-medium text-[#FAF6F0]">
                              {line.name}
                            </p>
                            <p className="text-xs text-[#B9AEA0]">
                              {line.quantity} × {formatXaf(line.priceXaf)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#D4A359]">
                              {formatXaf(line.subtotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(line.id, -1)}
                              className="rounded-full border border-[#FAF6F0]/15 p-1 text-[#B9AEA0] hover:border-[#D4A359] hover:text-[#FAF6F0]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {bookingTab === "takeaway_order" &&
                        fulfillmentMode === "buea_delivery" && (
                          <div className="flex items-center justify-between text-xs text-[#B9AEA0]">
                            <span>Molyko / Buea Dispatch Delivery</span>
                            <span>{formatXaf(1500)}</span>
                          </div>
                        )}

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B9AEA0]">
                          Estimated Total
                        </span>
                        <span className="text-lg font-bold text-[#D4A359]">
                          {formatXaf(estimatedTotal)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Hospitality Note Card */}
              <div className="rounded-2xl border border-[#D4A359]/20 bg-[#161113] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A359]">
                  Evening Dress &amp; Service Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B9AEA0]">
                  Smart casual &amp; evening attire encouraged in the Velvet
                  Lounge. Reservations are held for 20 minutes past scheduled
                  time. Payment accepted via Cash (XAF), MTN MoMo, and Orange
                  Money at the venue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
