"use client";

import { useMemo, useState } from "react";
import {
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  MessageCircle,
  Minus,
  Pill,
  Plus,
  ShieldAlert,
  Stethoscope,
  Trash2,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CATALOG_TABS,
  CONSULTATION_SERVICES,
  formatXaf,
  type CatalogCategoryKey,
} from "@/lib/catalog";

type BookingTab = "refill" | "consultation";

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

export function PharmacyCatalogBooking() {
  const [activeCategory, setActiveCategory] =
    useState<CatalogCategoryKey>("refills");
  const [bookingMode, setBookingMode] = useState<BookingTab>("refill");

  // Basket for refill / pickup items
  const [basket, setBasket] = useState<Record<string, number>>({
    "rx-hypertension-pack": 1,
  });

  // Shared form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState("10:00 – 12:00");
  const [notes, setNotes] = useState("");

  // Refill-specific
  const [pickupMode, setPickupMode] = useState<
    "express_counter" | "family_pickup" | "clinic_courier"
  >("express_counter");
  const [prescriptionRef, setPrescriptionRef] = useState("");

  // Consultation-specific
  const [selectedServiceId, setSelectedServiceId] = useState(
    CONSULTATION_SERVICES[0].id
  );

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeTabMeta = useMemo(
    () => CATALOG_TABS.find((t) => t.key === activeCategory) ?? CATALOG_TABS[0],
    [activeCategory]
  );

  const basketEntries = useMemo(() => {
    return Object.entries(basket)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = CATALOG_ITEMS.find((c) => c.id === id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [basket]);

  const basketTotalXaf = useMemo(
    () =>
      basketEntries.reduce(
        (sum, entry) => sum + entry.item.guidePriceXaf * entry.quantity,
        0
      ),
    [basketEntries]
  );

  const selectedConsultation = useMemo(
    () =>
      CONSULTATION_SERVICES.find((s) => s.id === selectedServiceId) ??
      CONSULTATION_SERVICES[0],
    [selectedServiceId]
  );

  const hasRxItem = useMemo(
    () => basketEntries.some((entry) => entry.item.rxRequired),
    [basketEntries]
  );

  function incrementItem(id: string) {
    setBookingMode("refill");
    setBasket((prev) => ({
      ...prev,
      [id]: Math.min(20, (prev[id] ?? 0) + 1),
    }));
  }

  function decrementItem(id: string) {
    setBasket((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (bookingMode === "refill" && basketEntries.length === 0) {
      setErrorMsg(
        "Please add at least one item from the Pharmacy Care Catalog to reserve for pickup."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        bookingMode === "refill"
          ? {
              record_kind: "refill" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              pickup_mode: pickupMode,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              prescription_ref: prescriptionRef,
              items: basketEntries.map((entry) => ({
                id: entry.item.id,
                quantity: entry.quantity,
              })),
              notes,
            }
          : {
              record_kind: "consultation" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              service_id: selectedServiceId,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Unable to submit your request. Please check your details."
        );
        return;
      }

      setConfirmation(data as BookingConfirmation);
      setNotes("");
      setPrescriptionRef("");
    } catch {
      setErrorMsg(
        "Network error while contacting Central Pharmacy Kumba. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  return (
    <section id="catalog" className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B4F6C]">
            Dispensing &amp; Preventive Care
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Pharmacy Care Catalog &amp; Online Refill Reserve
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Browse our core pharmacy categories with transparent XAF guide
            prices. Add items to reserve for express pickup at BP 215, or book a
            private pharmacist consultation &amp; blood pressure check.
          </p>
        </div>

        {/* 4-Tab Category Navigation */}
        <div
          role="tablist"
          aria-label="Pharmacy care categories"
          className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {CATALOG_TABS.map((tab) => {
            const active = tab.key === activeCategory;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#0B4F6C] bg-[#0B4F6C] text-white shadow-md"
                    : "border-slate-200 bg-white text-[#0F172A] hover:border-[#0B4F6C]/40 hover:bg-slate-50"
                }`}
              >
                <span className="block text-sm font-semibold leading-snug">
                  {tab.label}
                </span>
                <span
                  className={`mt-1 block text-xs ${
                    active ? "text-slate-200" : "text-slate-500"
                  }`}
                >
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-slate-600">
          <strong className="text-[#0B4F6C]">{activeTabMeta.label}:</strong>{" "}
          {activeTabMeta.description}
        </p>

        {/* Main 2-column grid: Catalog items on left, Refill/Consult Booking Form on right */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Catalog Items */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {visibleItems.map((item) => {
              const qty = basket[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#0B4F6C]/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.rxRequired
                            ? "bg-[#0B4F6C]/10 text-[#0B4F6C]"
                            : "bg-emerald-50 text-[#15803D]"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span className="text-right">
                        <span className="block text-base font-bold text-[#0F172A]">
                          {formatXaf(item.guidePriceXaf)}
                        </span>
                        <span className="block text-[11px] text-slate-500">
                          {item.unitLabel}
                        </span>
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-lg font-bold text-[#0F172A] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#0B4F6C]">
                      {item.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    {qty > 0 ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => decrementItem(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold text-[#0F172A]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B4F6C] text-white hover:bg-[#07384E] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => incrementItem(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4F6C]/10 px-3.5 py-2 text-xs font-semibold text-[#0B4F6C] hover:bg-[#0B4F6C] hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Reserve
                      </button>
                    )}

                    <a
                      href="#refill"
                      onClick={() => {
                        if (item.isConsultation) {
                          setBookingMode("consultation");
                        } else {
                          setBookingMode("refill");
                          if (qty === 0) incrementItem(item.id);
                        }
                      }}
                      className="text-xs font-semibold text-[#15803D] hover:underline"
                    >
                      {item.isConsultation ? "Book Check →" : "Reserve →"}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Refill / Consultation Form */}
          <div
            id="refill"
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg lg:sticky lg:top-28"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#15803D]">
                  Direct to Supabase Dispensing Queue
                </p>
                <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
                  Reserve Refill or Consultation
                </h3>
              </div>
              <ClipboardList className="h-6 w-6 text-[#0B4F6C]" />
            </div>

            {/* Mode Switcher */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setBookingMode("refill");
                  setConfirmation(null);
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  bookingMode === "refill"
                    ? "bg-white text-[#0B4F6C] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Pill className="h-3.5 w-3.5" />
                Refill / Pickup ({basketEntries.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookingMode("consultation");
                  setConfirmation(null);
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  bookingMode === "consultation"
                    ? "bg-white text-[#0B4F6C] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Stethoscope className="h-3.5 w-3.5" />
                Pharmacist Consult
              </button>
            </div>

            {confirmation ? (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                <div className="flex items-center gap-2 text-[#15803D]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <h4 className="font-editorial text-lg font-bold">
                    Request Received!
                  </h4>
                </div>
                <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                  Save your reference code below to track preparation status live
                  or present it at the BP 215 express counter.
                </p>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-300 bg-white px-4 py-3">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Reference Code
                    </span>
                    <span className="font-mono text-lg font-bold tracking-wider text-[#0B4F6C]">
                      {confirmation.reference_code}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmation.reference_code)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <dl className="mt-4 space-y-1.5 text-xs text-slate-700">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Scheduled:</dt>
                    <dd className="font-semibold text-right">
                      {confirmation.scheduled_date} ·{" "}
                      {confirmation.scheduled_time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Guide Total:</dt>
                    <dd className="font-bold text-[#0F172A]">
                      {formatXaf(confirmation.total_xaf)}
                    </dd>
                  </div>
                  <div className="pt-1 border-t border-emerald-200/70">
                    <dt className="text-slate-500">Summary:</dt>
                    <dd className="mt-0.5 font-medium text-[#0F172A]">
                      {confirmation.summary}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#116630] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Rx Photo / Confirm on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Place Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {bookingMode === "refill" ? (
                  <>
                    {/* Basket summary */}
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                        <span>Selected Pharmacy Items</span>
                        <span className="text-[#0B4F6C]">
                          {formatXaf(basketTotalXaf)}
                        </span>
                      </div>

                      {basketEntries.length === 0 ? (
                        <p className="mt-2 text-xs text-slate-500">
                          No items selected yet. Click &ldquo;Add to
                          Reserve&rdquo; on any item in the catalog.
                        </p>
                      ) : (
                        <ul className="mt-2.5 space-y-2">
                          {basketEntries.map(({ item, quantity }) => (
                            <li
                              key={item.id}
                              className="flex items-center justify-between gap-2 text-xs"
                            >
                              <span className="text-slate-700 truncate">
                                <strong className="text-[#0F172A]">
                                  {quantity}×
                                </strong>{" "}
                                {item.name}
                              </span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="font-semibold text-slate-800">
                                  {formatXaf(item.guidePriceXaf * quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => decrementItem(item.id)}
                                  aria-label={`Remove ${item.name}`}
                                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}

                      {hasRxItem && (
                        <div className="mt-3 flex items-start gap-2 rounded-lg bg-[#0B4F6C]/8 px-2.5 py-2 text-[11px] text-[#0B4F6C]">
                          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            Includes Rx item(s): bring your valid prescription
                            or send a clear photo via WhatsApp after reserving.
                          </span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="pickup-mode"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Pickup Option
                      </label>
                      <select
                        id="pickup-mode"
                        value={pickupMode}
                        onChange={(e) =>
                          setPickupMode(
                            e.target.value as
                              | "express_counter"
                              | "family_pickup"
                              | "clinic_courier"
                          )
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                      >
                        <option value="express_counter">
                          Express Counter Pickup (BP 215, Kumba)
                        </option>
                        <option value="family_pickup">
                          Designated Family / Caregiver Pickup
                        </option>
                        <option value="clinic_courier">
                          Local Clinic / Home Courier Request
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rx-ref"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Prescription / Hospital Booklet Ref{" "}
                        <span className="font-normal text-slate-400">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="rx-ref"
                        type="text"
                        value={prescriptionRef}
                        onChange={(e) => setPrescriptionRef(e.target.value)}
                        placeholder="e.g. District Hospital Rx #412 or Amlodipine 5mg"
                        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label
                      htmlFor="consult-service"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Select Screening or Pharmacist Consultation
                    </label>
                    <select
                      id="consult-service"
                      value={selectedServiceId}
                      onChange={(e) => setSelectedServiceId(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    >
                      {CONSULTATION_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} ({formatXaf(service.guidePriceXaf)} ·{" "}
                          {service.duration})
                        </option>
                      ))}
                    </select>
                    <p className="mt-2 rounded-lg bg-[#F8FAFC] p-2.5 text-xs text-slate-600 border border-slate-200">
                      {selectedConsultation.description}
                    </p>
                  </div>
                )}

                {/* Patient contact */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Patient / Contact Name *
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Email{" "}
                    <span className="font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="patient-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sched-date"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="sched-date"
                      type="date"
                      required
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sched-time"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Time Window *
                    </label>
                    <select
                      id="sched-time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    >
                      <option value="08:00 – 10:00">08:00 – 10:00</option>
                      <option value="10:00 – 12:00">10:00 – 12:00</option>
                      <option value="12:00 – 14:30">12:00 – 14:30</option>
                      <option value="14:30 – 17:30">14:30 – 17:30</option>
                      <option value="17:30 – 20:00">17:30 – 20:00</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="clinical-notes"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Dosage, Allergies, or Special Notes{" "}
                    <span className="font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="clinical-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Pediatric age/weight, brand preference, or allergies..."
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#07384E] disabled:opacity-60 transition-all cursor-pointer"
                >
                  <CalendarClock className="h-4 w-4" />
                  {submitting
                    ? "Submitting to Pharmacy Desk..."
                    : bookingMode === "refill"
                      ? `Confirm Reserve (${formatXaf(basketTotalXaf)})`
                      : `Book Consultation (${formatXaf(
                          selectedConsultation.guidePriceXaf
                        )})`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
