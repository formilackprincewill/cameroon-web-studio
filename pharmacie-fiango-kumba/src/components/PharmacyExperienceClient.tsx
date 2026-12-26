"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Loader2,
  MessageCircle,
  Minus,
  Pill,
  Plus,
  Search,
  ShoppingBag,
  Stethoscope,
  Trash2,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  CONSULTATION_SERVICES,
  PHARMACY_ITEMS,
  formatXaf,
  type CatalogCategoryId,
} from "@/lib/catalog";

interface BookingResponse {
  ok: boolean;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  total_xaf?: number;
  summary?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  whatsapp_url?: string;
  error?: string;
}

function getDefaultDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function PharmacyExperienceClient() {
  const [activeCategory, setActiveCategory] =
    useState<CatalogCategoryId>("essential");
  const [searchQuery, setSearchQuery] = useState("");
  const [bag, setBag] = useState<Record<string, number>>({});

  // Form mode: prescription reserve vs pharmacist consultation
  const [formMode, setFormMode] = useState<"prescription" | "consultation">(
    "prescription"
  );
  const [pickupMode, setPickupMode] = useState<
    "counter_pickup" | "express_refill" | "clinic_dispatch"
  >("counter_pickup");
  const [consultationId, setConsultationId] = useState<string>(
    CONSULTATION_SERVICES[0].id
  );
  const [prescriptionNote, setPrescriptionNote] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponse | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const activeCategoryMeta = useMemo(
    () => CATALOG_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHARMACY_ITEMS.filter((item) => {
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return item.category === activeCategory;
    });
  }, [activeCategory, searchQuery]);

  const bagLines = useMemo(() => {
    return Object.entries(bag)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = PHARMACY_ITEMS.find((p) => p.id === id);
        return item ? { item, quantity } : null;
      })
      .filter(Boolean) as Array<{
      item: (typeof PHARMACY_ITEMS)[number];
      quantity: number;
    }>;
  }, [bag]);

  const bagTotalXaf = useMemo(
    () =>
      bagLines.reduce(
        (sum, line) => sum + line.item.priceXaf * line.quantity,
        0
      ),
    [bagLines]
  );

  const bagHasRx = useMemo(
    () => bagLines.some((line) => line.item.requiresRx),
    [bagLines]
  );

  const selectedConsultation = useMemo(
    () =>
      CONSULTATION_SERVICES.find((c) => c.id === consultationId) ||
      CONSULTATION_SERVICES[0],
    [consultationId]
  );

  function incrementItem(id: string) {
    setBag((prev) => ({
      ...prev,
      [id]: Math.min(30, (prev[id] || 0) + 1),
    }));
    setFormMode("prescription");
    setErrorMsg(null);
  }

  function decrementItem(id: string) {
    setBag((prev) => {
      const nextQty = (prev[id] || 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function clearBag() {
    setBag({});
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const payload =
        formMode === "prescription"
          ? {
              record_kind: "prescription" as const,
              pickup_mode: pickupMode,
              items: bagLines.map((l) => ({
                id: l.item.id,
                quantity: l.quantity,
              })),
              prescription_note: prescriptionNote,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            }
          : {
              record_kind: "consultation" as const,
              consultation_id: consultationId,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as BookingResponse;
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Please check your details and try submitting again."
        );
        return;
      }

      setConfirmation(data);
      if (formMode === "prescription") {
        setBag({});
        setPrescriptionNote("");
      }
      setNotes("");
    } catch {
      setErrorMsg(
        "Network error while sending your request. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: INTERACTIVE PHARMACY CARE CATALOG */}
      <section
        id="catalog"
        className="border-b border-[#0D4F4F]/10 bg-[#F9FBF9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#16A34A]">
                Verified Dispensary Guide
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0D4F4F] sm:text-4xl">
                Pharmacy Care Catalog
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111827]/70 sm:text-base">
                Browse essential medicines, maternal &amp; pediatric care,
                malaria kits, and chronic care services with transparent XAF
                guide prices. Add items to reserve ahead for fast pickup at Bai
                Bikom.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D4F4F]/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines, tests, kits..."
                className="w-full rounded-full border border-[#0D4F4F]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#111827]/45 focus:border-[#0D4F4F] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {CATALOG_CATEGORIES.map((category) => {
              const isActive =
                !searchQuery.trim() && activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category.id);
                    setSearchQuery("");
                  }}
                  className={`rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "bg-[#0D4F4F] text-[#F9FBF9] shadow-sm"
                      : "border border-[#0D4F4F]/15 bg-white text-[#0D4F4F] hover:border-[#0D4F4F]/40 hover:bg-[#0D4F4F]/5"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {!searchQuery.trim() && (
            <p className="mt-4 text-sm text-[#111827]/65">
              {activeCategoryMeta.description}
            </p>
          )}

          {/* Product Grid */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const qty = bag[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#0D4F4F]/12 bg-white p-5 shadow-xs transition hover:border-[#0D4F4F]/30 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.requiresRx ? (
                          <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                            Rx Required
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-[#16A34A]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                            OTC / Walk-In
                          </span>
                        )}
                        {item.badge && (
                          <span className="inline-flex items-center rounded-full bg-[#0D4F4F]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#0D4F4F]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-right font-semibold text-[#0D4F4F]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-lg font-semibold text-[#111827]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#0D4F4F]/75">
                      {item.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#111827]/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0D4F4F]/10 pt-4">
                    <span className="text-xs text-[#111827]/55">
                      Guide price per {item.unit}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => incrementItem(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F4F] px-3.5 py-2 text-xs font-semibold text-[#F9FBF9] transition hover:bg-[#083737]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Reserve
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#0D4F4F]/20 bg-[#F9FBF9] p-1">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0D4F4F] shadow-xs hover:bg-[#0D4F4F] hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-xs font-bold text-[#0D4F4F]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0D4F4F] text-white hover:bg-[#083737]"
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

          {visibleItems.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-[#0D4F4F]/25 bg-white p-8 text-center">
              <p className="text-sm font-medium text-[#111827]">
                No catalog items matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-[#111827]/65">
                Use the Prescription Reserve form below or our Stock Check form
                to request any specific licensed medicine.
              </p>
            </div>
          )}

          {bagLines.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#16A34A]/30 bg-[#0D4F4F] px-5 py-4 text-[#F9FBF9] shadow-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16A34A] text-white">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    {bagLines.reduce((acc, l) => acc + l.quantity, 0)} item(s)
                    in your reserve bag · {formatXaf(bagTotalXaf)}
                  </p>
                  <p className="text-xs text-[#F9FBF9]/75">
                    Ready to submit for Bai Bikom counter preparation
                  </p>
                </div>
              </div>
              <a
                href="#reserve"
                className="rounded-full bg-[#F9FBF9] px-5 py-2.5 text-xs font-semibold text-[#0D4F4F] transition hover:bg-[#86EFAC]"
              >
                Complete Reservation Below
              </a>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: ONLINE PRESCRIPTION RESERVE / PICKUP & PHARMACIST CONSULTATION */}
      <section
        id="reserve"
        className="border-b border-[#0D4F4F]/10 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info & Bag Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#16A34A]">
                Fast Bai Bikom Dispensary
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0D4F4F] sm:text-4xl">
                Reserve a Prescription or Book a Pharmacist Consult
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#111827]/75">
                Reserve your medicines or monthly chronic refills online so our
                dispensary team can verify stock and prepare your pack before
                you arrive at Bai Bikom, Fiango. Every submission generates a
                live tracking code (<span className="font-semibold">PFG-2026-XXXX</span>).
              </p>

              {/* Mode Switcher Cards */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormMode("prescription");
                    setErrorMsg(null);
                  }}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    formMode === "prescription"
                      ? "border-[#0D4F4F] bg-[#0D4F4F] text-[#F9FBF9] shadow-sm"
                      : "border-[#0D4F4F]/15 bg-[#F9FBF9] text-[#111827] hover:border-[#0D4F4F]/40"
                  }`}
                >
                  <Pill
                    className={`h-5 w-5 ${
                      formMode === "prescription"
                        ? "text-[#86EFAC]"
                        : "text-[#16A34A]"
                    }`}
                  />
                  <span className="mt-2.5 text-sm font-semibold">
                    Prescription &amp; Pickup
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      formMode === "prescription"
                        ? "text-[#F9FBF9]/75"
                        : "text-[#111827]/60"
                    }`}
                  >
                    Reserve items or refills
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormMode("consultation");
                    setErrorMsg(null);
                  }}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    formMode === "consultation"
                      ? "border-[#0D4F4F] bg-[#0D4F4F] text-[#F9FBF9] shadow-sm"
                      : "border-[#0D4F4F]/15 bg-[#F9FBF9] text-[#111827] hover:border-[#0D4F4F]/40"
                  }`}
                >
                  <Stethoscope
                    className={`h-5 w-5 ${
                      formMode === "consultation"
                        ? "text-[#86EFAC]"
                        : "text-[#16A34A]"
                    }`}
                  />
                  <span className="mt-2.5 text-sm font-semibold">
                    Pharmacist Consult
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      formMode === "consultation"
                        ? "text-[#F9FBF9]/75"
                        : "text-[#111827]/60"
                    }`}
                  >
                    BP, glucose, RDT &amp; review
                  </span>
                </button>
              </div>

              {/* Selected Bag Summary or Consultation Summary */}
              {formMode === "prescription" ? (
                <div className="mt-6 rounded-2xl border border-[#0D4F4F]/15 bg-[#F9FBF9] p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#0D4F4F]">
                      Your Reserve Bag
                    </h3>
                    {bagLines.length > 0 && (
                      <button
                        type="button"
                        onClick={clearBag}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Clear
                      </button>
                    )}
                  </div>

                  {bagLines.length === 0 ? (
                    <p className="mt-3 text-xs leading-relaxed text-[#111827]/65">
                      No catalog items added yet. You can add items above or
                      simply type your doctor&apos;s prescription details in the
                      form on the right.
                    </p>
                  ) : (
                    <>
                      <ul className="mt-3 space-y-2.5">
                        {bagLines.map(({ item, quantity }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-[#111827]">
                              <span className="font-semibold text-[#0D4F4F]">
                                {quantity}×
                              </span>{" "}
                              {item.name}
                            </span>
                            <span className="shrink-0 font-semibold text-[#0D4F4F]">
                              {formatXaf(item.priceXaf * quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex items-center justify-between border-t border-[#0D4F4F]/12 pt-3 text-sm font-semibold text-[#0D4F4F]">
                        <span>Guide Total</span>
                        <span>{formatXaf(bagTotalXaf)}</span>
                      </div>
                      {bagHasRx && (
                        <p className="mt-3 rounded-xl bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900 ring-1 ring-amber-200">
                          Includes prescription-only item(s). Please bring your
                          valid paper or hospital prescription at pickup.
                        </p>
                      )}
                    </>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-[#0D4F4F]/15 bg-[#F9FBF9] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                    Selected Service
                  </p>
                  <h3 className="font-editorial mt-1.5 text-lg font-semibold text-[#0D4F4F]">
                    {selectedConsultation.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#111827]/70">
                    {selectedConsultation.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#0D4F4F]/12 pt-3 text-xs font-semibold text-[#0D4F4F]">
                    <span>Duration: {selectedConsultation.duration}</span>
                    <span>
                      Guide Fee: {formatXaf(selectedConsultation.priceXaf)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7">
              {confirmation?.ok && confirmation.reference_code ? (
                <div className="rounded-3xl border border-[#16A34A]/30 bg-[#F9FBF9] p-6 shadow-sm sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A] text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                        Request Saved to Dispensary Queue
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0D4F4F]">
                        Reference Confirmed
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0D4F4F]/15 bg-white p-4">
                    <div>
                      <p className="text-xs text-[#111827]/60">
                        Your Tracking Code
                      </p>
                      <p className="font-mono text-2xl font-bold tracking-wider text-[#0D4F4F]">
                        {confirmation.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCode(confirmation.reference_code!)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#0D4F4F]/20 bg-[#F9FBF9] px-4 py-2 text-xs font-semibold text-[#0D4F4F] hover:bg-[#0D4F4F] hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3.5 ring-1 ring-[#0D4F4F]/10">
                      <dt className="text-xs text-[#111827]/60">Summary</dt>
                      <dd className="mt-1 font-medium text-[#111827]">
                        {confirmation.summary}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 ring-1 ring-[#0D4F4F]/10">
                      <dt className="text-xs text-[#111827]/60">
                        Scheduled Window
                      </dt>
                      <dd className="mt-1 font-medium text-[#111827]">
                        {confirmation.scheduled_date} at{" "}
                        {confirmation.scheduled_time}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {confirmation.whatsapp_url && (
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Prescription Photo on WhatsApp
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-full border border-[#0D4F4F]/25 bg-white px-5 py-3 text-xs font-semibold text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-[#0D4F4F]/15 bg-[#F9FBF9] p-6 shadow-xs sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-[#0D4F4F]/10 pb-4">
                    <h3 className="font-editorial text-xl font-semibold text-[#0D4F4F]">
                      {formMode === "prescription"
                        ? "Prescription Reserve & Refill Pickup"
                        : "Book Pharmacist Consultation"}
                    </h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0D4F4F] ring-1 ring-[#0D4F4F]/15">
                      Pay at Counter
                    </span>
                  </div>

                  {errorMsg && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-xs text-red-800 ring-1 ring-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="mt-5 space-y-4">
                    {formMode === "prescription" ? (
                      <>
                        <div>
                          <label className="block text-xs font-semibold text-[#111827]">
                            Pickup Option
                          </label>
                          <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                            {[
                              {
                                id: "counter_pickup",
                                label: "Bai Bikom Counter",
                              },
                              {
                                id: "express_refill",
                                label: "Express Refill",
                              },
                              {
                                id: "clinic_dispatch",
                                label: "Local Fiango Dispatch",
                              },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  setPickupMode(
                                    opt.id as
                                      | "counter_pickup"
                                      | "express_refill"
                                      | "clinic_dispatch"
                                  )
                                }
                                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                                  pickupMode === opt.id
                                    ? "border-[#0D4F4F] bg-[#0D4F4F] text-white"
                                    : "border-[#0D4F4F]/15 bg-white text-[#111827] hover:border-[#0D4F4F]/40"
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="rx-note"
                            className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]"
                          >
                            <FileText className="h-3.5 w-3.5 text-[#0D4F4F]" />
                            Prescription / Medicine List{" "}
                            <span className="font-normal text-[#111827]/55">
                              (optional if items added above)
                            </span>
                          </label>
                          <textarea
                            id="rx-note"
                            rows={2}
                            value={prescriptionNote}
                            onChange={(e) =>
                              setPrescriptionNote(e.target.value)
                            }
                            placeholder="e.g. Amlodipine 5mg (30 tabs), Metformin 500mg refill, or clinic prescription details..."
                            className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                          />
                        </div>
                      </>
                    ) : (
                      <div>
                        <label
                          htmlFor="consult-service"
                          className="block text-xs font-semibold text-[#111827]"
                        >
                          Select Consultation or Screening
                        </label>
                        <select
                          id="consult-service"
                          value={consultationId}
                          onChange={(e) => setConsultationId(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
                        >
                          {CONSULTATION_SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.id}>
                              {svc.name} — {formatXaf(svc.priceXaf)} (
                              {svc.duration})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold text-[#111827]"
                        >
                          Patient / Full Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Comfort Enow"
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold text-[#111827]"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="flex items-center gap-1 text-xs font-semibold text-[#111827]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#0D4F4F]" />
                          Preferred Date *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="flex items-center gap-1 text-xs font-semibold text-[#111827]"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#0D4F4F]" />
                          Pickup / Slot *
                        </label>
                        <select
                          id="booking-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
                        >
                          {[
                            "08:00",
                            "09:00",
                            "10:00",
                            "11:30",
                            "13:00",
                            "15:00",
                            "17:00",
                            "19:00",
                          ].map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold text-[#111827]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="name@email.com"
                          className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold text-[#111827]"
                      >
                        Allergies or Additional Notes (Optional)
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Child age 6, penicillin allergy, or calling on behalf of parent"
                        className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0D4F4F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0D4F4F] px-6 py-3.5 text-sm font-semibold text-[#F9FBF9] shadow-sm transition hover:bg-[#083737] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving to Dispensary Queue...
                      </>
                    ) : formMode === "prescription" ? (
                      "Confirm Prescription Reserve & Get Tracking Code"
                    ) : (
                      "Book Pharmacist Consultation & Get Tracking Code"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
