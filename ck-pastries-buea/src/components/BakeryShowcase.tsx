"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Cake,
  Calendar,
  CheckCircle2,
  ChefHat,
  Clock,
  Copy,
  Gift,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  BAKERY_MENU,
  CAKE_FLAVORS,
  CAKE_FROSTINGS,
  CAKE_SIZES,
  DELIVERY_FEES,
  MENU_CATEGORIES,
  SAMPLE_TRACKING_CODE,
  formatXaf,
  type MenuCategoryId,
} from "@/lib/catalog";

type DeliveryMode = "pickup" | "molyko_ub" | "buea_town";
type OrderMode = "menu_order" | "custom_cake";

interface BookingResult {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const TIME_SLOTS = [
  "09:00 AM",
  "11:00 AM",
  "01:00 PM",
  "03:00 PM",
  "05:00 PM",
  "06:30 PM",
];

function getDefaultDate(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString().split("T")[0] ?? "2026-12-30";
}

const STATUS_STEPS = [
  { key: "pending", label: "Order Received", desc: "Logged in our Molyko kitchen" },
  { key: "confirmed", label: "Confirmed", desc: "Ingredients & slot reserved" },
  { key: "in_progress", label: "Baking & Glazing", desc: "Freshly frosted & boxed" },
  { key: "completed", label: "Ready / Delivered", desc: "Enjoy every sweet bite!" },
];

function getStatusStepIndex(status?: string): number {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return 1;
    case "in_progress":
      return 2;
    case "completed":
      return 3;
    default:
      return 0;
  }
}

export default function BakeryShowcase() {
  // Menu & Cart State
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("cakes");
  const [cart, setCart] = useState<Record<string, number>>({
    "box-cupcakes-6": 1,
    "savory-meatpies-6": 1,
  });

  // Custom Cake Configurator State
  const [cakeSize, setCakeSize] = useState(CAKE_SIZES[1].id);
  const [cakeFlavor, setCakeFlavor] = useState(CAKE_FLAVORS[1].id);
  const [cakeFrosting, setCakeFrosting] = useState(CAKE_FROSTINGS[2].id);
  const [inscription, setInscription] = useState("Happy Birthday!");
  const [colorTheme, setColorTheme] = useState("Ivory, Rose-Berry & Gold Leaf");

  // Order Form State
  const [orderMode, setOrderMode] = useState<OrderMode>("menu_order");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("molyko_ub");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("01:00 PM");
  const [orderNotes, setOrderNotes] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<BookingResult | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Live Order Tracker State
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Event / Wedding Inquiry State
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqEventType, setInqEventType] = useState("Wedding Cake & Dessert Table");
  const [inqEventDate, setInqEventDate] = useState("");
  const [inqGuestCount, setInqGuestCount] = useState("120");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const visibleMenu = useMemo(
    () => BAKERY_MENU.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = BAKERY_MENU.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: (typeof BAKERY_MENU)[number]; qty: number } => Boolean(entry));
  }, [cart]);

  const cartCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.qty, 0),
    [cartLines]
  );

  const cartSubtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.item.priceXaf * line.qty, 0),
    [cartLines]
  );

  const selectedSizeObj =
    CAKE_SIZES.find((s) => s.id === cakeSize) ?? CAKE_SIZES[1];
  const selectedFlavorObj =
    CAKE_FLAVORS.find((f) => f.id === cakeFlavor) ?? CAKE_FLAVORS[0];
  const selectedFrostingObj =
    CAKE_FROSTINGS.find((f) => f.id === cakeFrosting) ?? CAKE_FROSTINGS[0];

  const customCakePrice =
    selectedSizeObj.basePriceXaf +
    selectedFlavorObj.extraXaf +
    selectedFrostingObj.extraXaf;

  const deliveryFee = DELIVERY_FEES[deliveryMode].feeXaf;
  const activeSubtotal =
    orderMode === "custom_cake" ? customCakePrice : cartSubtotal;
  const activeTotal = activeSubtotal + deliveryFee;

  function updateQty(id: string, delta: number) {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  }

  function handleSendCustomCakeToOrder() {
    setOrderMode("custom_cake");
    setOrderResult(null);
    setOrderError(null);
    const el = document.getElementById("order");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmitOrder(e: React.FormEvent) {
    e.preventDefault();
    setOrderError(null);
    setOrderResult(null);

    if (orderMode === "menu_order" && cartLines.length === 0) {
      setOrderError("Your pastry box is empty. Add at least one item from our menu above.");
      return;
    }

    setSubmittingOrder(true);
    try {
      const payload =
        orderMode === "menu_order"
          ? {
              order_type: "menu_order" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              delivery_mode: deliveryMode,
              delivery_address: deliveryAddress,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes: orderNotes,
              items: cartLines.map((line) => ({
                id: line.item.id,
                quantity: line.qty,
              })),
            }
          : {
              order_type: "custom_cake" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              delivery_mode: deliveryMode,
              delivery_address: deliveryAddress,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes: orderNotes,
              cake_size: cakeSize,
              cake_flavor: cakeFlavor,
              cake_frosting: cakeFrosting,
              inscription,
              color_theme: colorTheme,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        const fieldErrors = json.details?.fieldErrors as
          | Record<string, string[] | undefined>
          | undefined;
        const firstFieldErr = fieldErrors
          ? Object.values(fieldErrors).flat().find(Boolean)
          : null;
        setOrderError(firstFieldErr || json.error || "Could not submit your order.");
        return;
      }

      setOrderResult(json as BookingResult);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setDeliveryAddress("");
      setOrderNotes("");
    } catch {
      setOrderError("Network error while placing your order. Please try again.");
    } finally {
      setSubmittingOrder(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) {
      setLookupError(`Please enter an order code like ${SAMPLE_TRACKING_CODE}.`);
      return;
    }

    setLookupCode(clean);
    setLookupLoading(true);
    setLookupError(null);
    setLookupRecord(null);

    try {
      const res = await fetch(`/api/lookup?code=${encodeURIComponent(clean)}`);
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setLookupError(json.error || "Order not found.");
        return;
      }

      setLookupRecord(json.record as LookupRecord);
    } catch {
      setLookupError("Unable to reach the bakery tracker right now.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleSubmitInquiry(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          event_type: inqEventType,
          event_date: inqEventDate,
          guest_count: inqGuestCount ? Number(inqGuestCount) : undefined,
          message: inqMessage,
        }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setInqError(json.error || "Could not submit your inquiry.");
        return;
      }

      setInqSuccess(
        json.message ||
          "Thank you! Our bridal & events team in Molyko will contact you shortly."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqEventDate("");
      setInqMessage("");
    } catch {
      setInqError("Network error while sending your inquiry.");
    } finally {
      setInqLoading(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => null);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  return (
    <div className="space-y-24">
      {/* SECTION 1: INTERACTIVE BAKERY MENU */}
      <section id="menu" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#C94A6A] uppercase">
                Fresh From Our Molyko Ovens
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
                Interactive Bakery Menu
              </h2>
              <p className="mt-3 text-base text-[#6F4E48]">
                Browse our daily bakes in XAF, add your favorites to your order box, and enjoy same-day delivery across Molyko &amp; the University of Buea.
              </p>
            </div>

            <a
              href="#order"
              className="inline-flex items-center gap-2.5 self-start rounded-full bg-[#3B1F1B] px-5 py-3 text-sm font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#522D27] md:self-auto"
            >
              <ShoppingBag className="h-4 w-4 text-[#D99B38]" />
              <span>Order Box ({cartCount})</span>
              <span className="rounded-full bg-[#FFFDF9]/15 px-2.5 py-0.5 text-xs text-[#F7E8C9]">
                {formatXaf(cartSubtotal)}
              </span>
            </a>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {MENU_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#C94A6A] text-[#FFFDF9] shadow-sm"
                      : "border border-[#3B1F1B]/12 bg-[#FAF3E8] text-[#3B1F1B] hover:border-[#C94A6A]/40 hover:bg-[#FBF0F2]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm italic text-[#6F4E48]">
            {MENU_CATEGORIES.find((c) => c.id === activeCategory)?.tagline}
          </p>

          {/* Menu Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleMenu.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-3xl border border-[#3B1F1B]/10 bg-[#FFFDF9] p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#C94A6A]/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.badge && (
                          <span className="inline-flex items-center rounded-full bg-[#FBF0F2] px-2.5 py-1 text-[11px] font-semibold text-[#C94A6A]">
                            {item.badge}
                          </span>
                        )}
                        {item.sameDay && (
                          <span className="inline-flex items-center rounded-full bg-[#F7E8C9]/70 px-2.5 py-1 text-[11px] font-semibold text-[#8A5A10]">
                            Same-Day UB/Molyko
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-xs font-medium text-[#6F4E48]">
                        {item.serves}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-bold text-[#3B1F1B]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6F4E48]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#3B1F1B]/8 pt-4">
                    <div>
                      <span className="block text-[11px] font-medium tracking-wider text-[#6F4E48] uppercase">
                        Price
                      </span>
                      <span className="text-lg font-bold text-[#3B1F1B]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateQty(item.id, 1);
                          setOrderMode("menu_order");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF3E8] px-4 py-2 text-xs font-bold text-[#3B1F1B] transition hover:bg-[#C94A6A] hover:text-[#FFFDF9]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Box
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#3B1F1B] px-2 py-1 text-[#FFFDF9]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFDF9]/15 transition hover:bg-[#C94A6A]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFDF9]/15 transition hover:bg-[#C94A6A]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: CUSTOM CAKE CONFIGURATOR */}
      <section id="cake-studio" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-[#3B1F1B]/10 bg-[#FAF3E8] shadow-sm">
            <div className="grid lg:grid-cols-12">
              {/* Left: Controls */}
              <div className="p-6 sm:p-10 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-bold text-[#C94A6A] shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#D99B38]" />
                  Bespoke Cake Studio · Molyko
                </div>
                <h2 className="font-editorial mt-3 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
                  Design Your Custom Celebration Cake
                </h2>
                <p className="mt-2 text-sm text-[#6F4E48]">
                  Choose your tiers, sponge flavor, buttercream finish, and piped message for instant XAF pricing.
                </p>

                <div className="mt-7 space-y-6">
                  {/* Size */}
                  <div>
                    <label className="text-xs font-bold tracking-wider text-[#3B1F1B] uppercase">
                      1. Select Cake Size &amp; Tiers
                    </label>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {CAKE_SIZES.map((s) => {
                        const selected = s.id === cakeSize;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setCakeSize(s.id)}
                            className={`rounded-2xl border p-3.5 text-left transition ${
                              selected
                                ? "border-[#C94A6A] bg-[#FFFDF9] ring-2 ring-[#C94A6A]/20"
                                : "border-[#3B1F1B]/10 bg-[#FFFDF9]/65 hover:border-[#3B1F1B]/25"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-[#3B1F1B]">
                                {s.label}
                              </span>
                              <span className="text-xs font-bold text-[#C94A6A]">
                                {formatXaf(s.basePriceXaf)}
                              </span>
                            </div>
                            <span className="mt-0.5 block text-xs text-[#6F4E48]">
                              Serves {s.serves}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Flavor */}
                  <div>
                    <label className="text-xs font-bold tracking-wider text-[#3B1F1B] uppercase">
                      2. Choose Sponge Flavor
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CAKE_FLAVORS.map((f) => {
                        const selected = f.id === cakeFlavor;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setCakeFlavor(f.id)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                              selected
                                ? "bg-[#3B1F1B] text-[#FFFDF9]"
                                : "border border-[#3B1F1B]/12 bg-[#FFFDF9] text-[#3B1F1B] hover:border-[#C94A6A]"
                            }`}
                          >
                            {f.label}
                            {f.extraXaf > 0 ? ` (+${formatXaf(f.extraXaf)})` : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Frosting */}
                  <div>
                    <label className="text-xs font-bold tracking-wider text-[#3B1F1B] uppercase">
                      3. Frosting &amp; Glaze Finish
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {CAKE_FROSTINGS.map((fr) => {
                        const selected = fr.id === cakeFrosting;
                        return (
                          <button
                            key={fr.id}
                            type="button"
                            onClick={() => setCakeFrosting(fr.id)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                              selected
                                ? "bg-[#C94A6A] text-[#FFFDF9]"
                                : "border border-[#3B1F1B]/12 bg-[#FFFDF9] text-[#3B1F1B] hover:border-[#C94A6A]"
                            }`}
                          >
                            {fr.label}
                            {fr.extraXaf > 0 ? ` (+${formatXaf(fr.extraXaf)})` : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Inscription & Theme */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cake-inscription"
                        className="text-xs font-bold tracking-wider text-[#3B1F1B] uppercase"
                      >
                        4. Piped Cake Message
                      </label>
                      <input
                        id="cake-inscription"
                        type="text"
                        maxLength={80}
                        value={inscription}
                        onChange={(e) => setInscription(e.target.value)}
                        placeholder="e.g. Happy Birthday Clarisse!"
                        className="mt-2 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#3B1F1B] outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cake-theme"
                        className="text-xs font-bold tracking-wider text-[#3B1F1B] uppercase"
                      >
                        5. Color Palette / Theme
                      </label>
                      <input
                        id="cake-theme"
                        type="text"
                        maxLength={80}
                        value={colorTheme}
                        onChange={(e) => setColorTheme(e.target.value)}
                        placeholder="e.g. Blush Pink & Honey Gold"
                        className="mt-2 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#3B1F1B] outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Live Summary Card */}
              <div className="flex flex-col justify-between bg-[#3B1F1B] p-6 text-[#FFFDF9] sm:p-10 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#D99B38] uppercase">
                      Live Cake Blueprint
                    </span>
                    <Cake className="h-5 w-5 text-[#D99B38]" />
                  </div>

                  <div className="mt-6 rounded-2xl border border-[#FFFDF9]/12 bg-[#FFFDF9]/6 p-5">
                    <p className="font-editorial text-2xl font-semibold text-[#FFFDF9]">
                      {selectedSizeObj.label}
                    </p>
                    <p className="mt-1 text-xs text-[#F7E8C9]">
                      Serves {selectedSizeObj.serves}
                    </p>

                    <dl className="mt-5 space-y-2.5 border-t border-[#FFFDF9]/12 pt-4 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#FFFDF9]/70">Sponge</dt>
                        <dd className="text-right font-medium">
                          {selectedFlavorObj.label}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#FFFDF9]/70">Frosting</dt>
                        <dd className="text-right font-medium">
                          {selectedFrostingObj.label}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#FFFDF9]/70">Palette</dt>
                        <dd className="text-right font-medium">
                          {colorTheme || "Chef's Signature"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#FFFDF9]/70">Inscription</dt>
                        <dd className="text-right font-editorial italic text-[#F7E8C9]">
                          &ldquo;{inscription || "No message"}&rdquo;
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#FFFDF9]/12 pt-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="block text-xs text-[#FFFDF9]/70">
                        Estimated Custom Cake Total
                      </span>
                      <span className="font-editorial text-3xl font-bold text-[#F7E8C9]">
                        {formatXaf(customCakePrice)}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#C94A6A]/25 px-3 py-1 text-xs font-semibold text-[#FFD5DF]">
                      Handcrafted in Buea
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSendCustomCakeToOrder}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#C94A6A] px-6 py-3.5 text-sm font-bold text-[#FFFDF9] shadow-md transition hover:bg-[#A93855]"
                  >
                    Order This Custom Cake
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ONLINE ORDER FORM */}
      <section id="order" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C94A6A] uppercase">
              Direct Online Checkout
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
              Place Your Cake or Pastry Order
            </h2>
            <p className="mt-2 text-sm text-[#6F4E48]">
              Receive an instant tracking code (<code className="font-semibold text-[#3B1F1B]">CKP-2026-XXXX</code>) and optional one-tap WhatsApp confirmation with our Molyko bakers.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Form Column */}
            <div className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FFFDF9] p-6 shadow-xs sm:p-8 lg:col-span-7">
              {/* Order Mode Switch */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF3E8] p-1.5">
                <button
                  type="button"
                  onClick={() => setOrderMode("menu_order")}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    orderMode === "menu_order"
                      ? "bg-[#3B1F1B] text-[#FFFDF9] shadow-xs"
                      : "text-[#3B1F1B] hover:bg-[#FFFDF9]/60"
                  }`}
                >
                  Menu &amp; Pastry Box ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => setOrderMode("custom_cake")}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    orderMode === "custom_cake"
                      ? "bg-[#C94A6A] text-[#FFFDF9] shadow-xs"
                      : "text-[#3B1F1B] hover:bg-[#FFFDF9]/60"
                  }`}
                >
                  Custom Studio Cake
                </button>
              </div>

              {orderResult ? (
                <div className="mt-6 rounded-2xl border border-[#D99B38]/40 bg-[#FAF3E8] p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C94A6A] text-[#FFFDF9]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#C94A6A] uppercase">
                        Order Confirmed in Kitchen
                      </p>
                      <h3 className="font-editorial text-2xl font-bold text-[#3B1F1B]">
                        {orderResult.reference_code}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-[#3B1F1B]">
                    {orderResult.summary}
                  </p>
                  <div className="mt-4 grid gap-2 rounded-xl bg-[#FFFDF9] p-4 text-xs text-[#6F4E48] sm:grid-cols-3">
                    <div>
                      <span className="block font-semibold text-[#3B1F1B]">Date &amp; Time</span>
                      {orderResult.scheduled_date} · {orderResult.scheduled_time}
                    </div>
                    <div>
                      <span className="block font-semibold text-[#3B1F1B]">Status</span>
                      <span className="capitalize text-[#C94A6A] font-semibold">{orderResult.status}</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[#3B1F1B]">Total</span>
                      <span className="font-bold text-[#3B1F1B]">{formatXaf(orderResult.total_xaf)}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={orderResult.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C94A6A] px-5 py-2.5 text-xs font-bold text-[#FFFDF9] transition hover:bg-[#A93855]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Order on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(orderResult.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#3B1F1B] hover:bg-[#F3E6D3]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedCode ? "Copied!" : "Copy Code"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        runLookup(orderResult.reference_code);
                        const el = document.getElementById("track");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3B1F1B] px-4 py-2.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#522D27]"
                    >
                      Track Live Status
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitOrder} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ord-name" className="text-xs font-bold text-[#3B1F1B]">
                        Full Name *
                      </label>
                      <input
                        id="ord-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Blessing Ngwa"
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ord-phone" className="text-xs font-bold text-[#3B1F1B]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="ord-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  </div>

                  {/* Delivery Mode */}
                  <div>
                    <span className="text-xs font-bold text-[#3B1F1B]">
                      Fulfillment &amp; Buea Delivery *
                    </span>
                    <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                      {(Object.keys(DELIVERY_FEES) as DeliveryMode[]).map((mode) => {
                        const info = DELIVERY_FEES[mode];
                        const active = deliveryMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setDeliveryMode(mode)}
                            className={`rounded-xl border p-3 text-left transition ${
                              active
                                ? "border-[#C94A6A] bg-[#FBF0F2]"
                                : "border-[#3B1F1B]/12 bg-[#FFFDF9] hover:border-[#3B1F1B]/30"
                            }`}
                          >
                            <span className="block text-xs font-bold text-[#3B1F1B]">
                              {mode === "pickup"
                                ? "Molyko Pickup"
                                : mode === "molyko_ub"
                                  ? "Molyko / UB"
                                  : "Greater Buea"}
                            </span>
                            <span className="mt-0.5 block text-[11px] font-semibold text-[#C94A6A]">
                              {info.feeXaf === 0 ? "Free" : formatXaf(info.feeXaf)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {deliveryMode !== "pickup" && (
                    <div>
                      <label htmlFor="ord-address" className="text-xs font-bold text-[#3B1F1B]">
                        Delivery Address / Buea Landmark *
                      </label>
                      <input
                        id="ord-address"
                        type="text"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="e.g. UB Junction, Dirty South, Checkpoint Molyko, Bonduma..."
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="ord-date" className="text-xs font-bold text-[#3B1F1B]">
                        Preferred Date *
                      </label>
                      <input
                        id="ord-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ord-time" className="text-xs font-bold text-[#3B1F1B]">
                        Time Slot *
                      </label>
                      <select
                        id="ord-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ord-email" className="text-xs font-bold text-[#3B1F1B]">
                        Email (Optional)
                      </label>
                      <input
                        id="ord-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ord-notes" className="text-xs font-bold text-[#3B1F1B]">
                      Special Notes / Gift Card Message
                    </label>
                    <textarea
                      id="ord-notes"
                      rows={2}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Allergies, surprise delivery instructions, or candle preference..."
                      className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                    />
                  </div>

                  {orderError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {orderError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingOrder}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C94A6A] px-6 py-3.5 text-sm font-bold text-[#FFFDF9] shadow-sm transition hover:bg-[#A93855] disabled:opacity-60"
                  >
                    {submittingOrder
                      ? "Sending to Molyko Bakery..."
                      : `Confirm Order · ${formatXaf(activeTotal)}`}
                  </button>
                </form>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <aside className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FAF3E8] p-6 sm:p-8 lg:col-span-5">
              <h3 className="font-editorial text-xl font-bold text-[#3B1F1B]">
                Your Order Summary
              </h3>

              {orderMode === "menu_order" ? (
                <div className="mt-5 space-y-3">
                  {cartLines.length === 0 ? (
                    <p className="rounded-2xl bg-[#FFFDF9] p-4 text-sm text-[#6F4E48]">
                      No items in your pastry box yet. Add cupcakes, cakes, or meat pies from the menu above.
                    </p>
                  ) : (
                    cartLines.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#FFFDF9] p-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#3B1F1B]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6F4E48]">
                            {qty} × {formatXaf(item.priceXaf)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#3B1F1B]">
                            {formatXaf(item.priceXaf * qty)}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF3E8] text-[#3B1F1B] hover:bg-[#C94A6A] hover:text-[#FFFDF9]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl bg-[#FFFDF9] p-4">
                  <p className="text-xs font-bold tracking-wider text-[#C94A6A] uppercase">
                    Custom Studio Cake
                  </p>
                  <p className="font-editorial mt-1 text-lg font-bold text-[#3B1F1B]">
                    {selectedSizeObj.label}
                  </p>
                  <p className="mt-1 text-xs text-[#6F4E48]">
                    {selectedFlavorObj.label} · {selectedFrostingObj.label}
                  </p>
                  {inscription && (
                    <p className="mt-2 text-xs italic text-[#3B1F1B]">
                      Inscription: &ldquo;{inscription}&rdquo;
                    </p>
                  )}
                  <a
                    href="#cake-studio"
                    className="mt-3 inline-block text-xs font-semibold text-[#C94A6A] underline"
                  >
                    Edit cake design
                  </a>
                </div>
              )}

              <dl className="mt-6 space-y-2.5 border-t border-[#3B1F1B]/10 pt-4 text-sm">
                <div className="flex justify-between text-[#6F4E48]">
                  <dt>Bakery Subtotal</dt>
                  <dd className="font-semibold text-[#3B1F1B]">
                    {formatXaf(activeSubtotal)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#6F4E48]">
                  <dt>{DELIVERY_FEES[deliveryMode].label}</dt>
                  <dd className="font-semibold text-[#3B1F1B]">
                    {deliveryFee === 0 ? "Free" : formatXaf(deliveryFee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#3B1F1B]/10 pt-3 text-base font-bold text-[#3B1F1B]">
                  <dt>Total Payable</dt>
                  <dd className="text-[#C94A6A]">{formatXaf(activeTotal)}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-2xl bg-[#FFFDF9] p-4 text-xs text-[#6F4E48]">
                <p className="font-semibold text-[#3B1F1B]">
                  Payment Made Easy in Buea
                </p>
                <p className="mt-1">
                  Pay via MTN MoMo, Orange Money, or cash on pickup/delivery in Molyko. No online card required to lock in your bake slot.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 4: LIVE ORDER STATUS TRACKER */}
      <section id="track" className="scroll-mt-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#3B1F1B]/10 bg-[#3B1F1B] p-6 text-[#FFFDF9] shadow-lg sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-[#D99B38] uppercase">
                  Live Kitchen Status
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-bold text-[#FFFDF9]">
                  Track Your Cake or Pastry Order
                </h2>
                <p className="mt-2 text-sm text-[#FFFDF9]/75">
                  Enter your reference code to see real-time baking &amp; delivery updates from our Molyko kitchen.
                </p>
              </div>

              <button
                type="button"
                onClick={() => runLookup(SAMPLE_TRACKING_CODE)}
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#D99B38]/40 bg-[#D99B38]/15 px-4 py-2 text-xs font-semibold text-[#F7E8C9] transition hover:bg-[#D99B38]/25 sm:self-auto"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D99B38]" />
                Try Sample: {SAMPLE_TRACKING_CODE}
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runLookup(lookupCode);
              }}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFFDF9]/50" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder={`Enter order code (e.g. ${SAMPLE_TRACKING_CODE})`}
                  className="w-full rounded-full border border-[#FFFDF9]/20 bg-[#FFFDF9]/10 py-3.5 pl-11 pr-4 text-sm text-[#FFFDF9] placeholder:text-[#FFFDF9]/45 outline-none focus:border-[#D99B38]"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="rounded-full bg-[#C94A6A] px-7 py-3.5 text-sm font-bold text-[#FFFDF9] transition hover:bg-[#A93855] disabled:opacity-60"
              >
                {lookupLoading ? "Checking..." : "Track Order"}
              </button>
            </form>

            {lookupError && (
              <div className="mt-5 rounded-2xl border border-rose-400/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-100">
                {lookupError}
              </div>
            )}

            {lookupRecord && (
              <div className="mt-7 rounded-2xl border border-[#FFFDF9]/12 bg-[#FFFDF9] p-6 text-[#3B1F1B]">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3B1F1B]/10 pb-4">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#C94A6A] uppercase">
                      Reference {lookupRecord.reference_code || lookupCode}
                    </span>
                    <h3 className="font-editorial mt-1 text-xl font-bold text-[#3B1F1B]">
                      {lookupRecord.customer_name || "Valued Guest"}
                    </h3>
                    <p className="mt-1 text-sm text-[#6F4E48]">
                      {lookupRecord.summary}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex rounded-full bg-[#FBF0F2] px-3 py-1 text-xs font-bold capitalize text-[#C94A6A]">
                      {(lookupRecord.status || "pending").replace("_", " ")}
                    </span>
                    {typeof lookupRecord.total_xaf === "number" && (
                      <p className="mt-2 text-lg font-bold text-[#3B1F1B]">
                        {formatXaf(lookupRecord.total_xaf)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Progress Steps */}
                <div className="mt-6 grid gap-3 sm:grid-cols-4">
                  {STATUS_STEPS.map((step, idx) => {
                    const currentIdx = getStatusStepIndex(lookupRecord.status);
                    const reached =
                      lookupRecord.status !== "cancelled" && idx <= currentIdx;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border p-3.5 ${
                          reached
                            ? "border-[#C94A6A]/35 bg-[#FBF0F2]"
                            : "border-[#3B1F1B]/10 bg-[#FAF3E8]/60 opacity-65"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                              reached
                                ? "bg-[#C94A6A] text-[#FFFDF9]"
                                : "bg-[#3B1F1B]/15 text-[#3B1F1B]"
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="text-xs font-bold text-[#3B1F1B]">
                            {step.label}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] text-[#6F4E48]">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-wrap gap-5 text-xs text-[#6F4E48]">
                  {lookupRecord.scheduled_date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#D99B38]" />
                      Scheduled: {lookupRecord.scheduled_date}
                    </span>
                  )}
                  {lookupRecord.scheduled_time && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#D99B38]" />
                      Slot: {lookupRecord.scheduled_time}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 5: WEDDINGS & EVENT CATERING INQUIRY */}
      <section id="events" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.2em] text-[#C94A6A] uppercase">
                Bridal &amp; Event Patisserie
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B] sm:text-4xl">
                Planning a Wedding, Graduation, or Corporate Event in Buea?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6F4E48]">
                From 3-tier floral wedding centerpieces to hundreds of warm beef meat pies, sausage rolls, and cupcake towers for University of Buea graduations and church receptions — we design, bake, and set up on-site.
              </p>

              <div className="mt-6 space-y-3.5">
                {[
                  {
                    icon: Heart,
                    title: "Private Wedding Cake Tastings",
                    desc: "Sample 4 signature sponges & fillings at our Molyko studio.",
                  },
                  {
                    icon: Gift,
                    title: "Custom Dessert Tables & Favors",
                    desc: "Ribbon-boxed cupcakes, tartlets & chin-chin jars for guests.",
                  },
                  {
                    icon: Truck,
                    title: "Venue Delivery & Setup Across Buea",
                    desc: "Chilled transport to Mountain Hotel, Chariot Hotel, WDC & local halls.",
                  },
                ].map((perk) => (
                  <div
                    key={perk.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#3B1F1B]/8 bg-[#FAF3E8]/70 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFFDF9] text-[#C94A6A] shadow-xs">
                      <perk.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-editorial text-base font-bold text-[#3B1F1B]">
                        {perk.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6F4E48]">{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FFFDF9] p-6 shadow-xs sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold text-[#C94A6A] uppercase">
                <ChefHat className="h-4 w-4 text-[#D99B38]" />
                Request a Bespoke Event Quote
              </div>

              {inqSuccess ? (
                <div className="mt-5 rounded-2xl border border-[#D99B38]/40 bg-[#FAF3E8] p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-[#C94A6A]" />
                    <h3 className="font-editorial text-xl font-bold text-[#3B1F1B]">
                      Inquiry Received!
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#6F4E48]">{inqSuccess}</p>
                  <button
                    type="button"
                    onClick={() => setInqSuccess(null)}
                    className="mt-4 rounded-full bg-[#3B1F1B] px-5 py-2 text-xs font-semibold text-[#FFFDF9]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inq-name" className="text-xs font-bold text-[#3B1F1B]">
                        Your Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        placeholder="e.g. Etaka & Pauline"
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-phone" className="text-xs font-bold text-[#3B1F1B]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="inq-type" className="text-xs font-bold text-[#3B1F1B]">
                        Occasion *
                      </label>
                      <select
                        id="inq-type"
                        value={inqEventType}
                        onChange={(e) => setInqEventType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      >
                        <option>Wedding Cake &amp; Dessert Table</option>
                        <option>Traditional Marriage Catering</option>
                        <option>UB Graduation Party</option>
                        <option>Corporate Conference / Seminar</option>
                        <option>Milestone Birthday / Baby Shower</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="inq-date" className="text-xs font-bold text-[#3B1F1B]">
                        Event Date
                      </label>
                      <input
                        id="inq-date"
                        type="date"
                        value={inqEventDate}
                        onChange={(e) => setInqEventDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inq-guests" className="text-xs font-bold text-[#3B1F1B]">
                        Est. Guests
                      </label>
                      <input
                        id="inq-guests"
                        type="number"
                        min={10}
                        max={2000}
                        value={inqGuestCount}
                        onChange={(e) => setInqGuestCount(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inq-email" className="text-xs font-bold text-[#3B1F1B]">
                      Email (Optional)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-msg" className="text-xs font-bold text-[#3B1F1B]">
                      Tell Us About Your Vision *
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder="Share your color palette, number of tiers, savory platter needs, and venue in Buea..."
                      className="mt-1.5 w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] px-4 py-2.5 text-sm outline-none focus:border-[#C94A6A]"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {inqError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inqLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B1F1B] px-6 py-3.5 text-sm font-bold text-[#FFFDF9] transition hover:bg-[#522D27] disabled:opacity-60"
                  >
                    <Package className="h-4 w-4 text-[#D99B38]" />
                    {inqLoading ? "Sending Inquiry..." : "Submit Wedding & Event Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY ZONES STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FAF3E8] px-6 py-8 sm:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C94A6A] text-[#FFFDF9]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-editorial text-xl font-bold text-[#3B1F1B]">
                  Same-Day Pastry &amp; Cake Delivery Across Buea
                </h3>
                <p className="text-xs text-[#6F4E48]">
                  Baked fresh at Molyko and dispatched warm or chilled to your doorstep.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Molyko",
                "University of Buea (UB)",
                "Dirty South",
                "Bonduma",
                "Great Soppo",
                "Mile 17",
                "Clerks Quarters",
              ].map((zone) => (
                <span
                  key={zone}
                  className="rounded-full bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold text-[#3B1F1B] shadow-2xs"
                >
                  {zone}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
