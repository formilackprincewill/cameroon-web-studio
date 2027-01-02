"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  FileText,
  Loader2,
  MessageCircle,
  Pill,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  formatXaf,
  FULFILLMENT_OPTIONS,
  PHARMACY_INFO,
  PICKUP_WINDOWS,
  WELLNESS_CATALOG,
} from "@/lib/pharmacy-data";
import type { CatalogCategory, StudioRecord } from "@/lib/types";

interface OrderReceipt {
  booking_code: string;
  record: StudioRecord;
  whatsapp_url: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function CatalogAndOrderSection() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("All");
  const [selectedItemId, setSelectedItemId] = useState<string>(
    WELLNESS_CATALOG[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState<string>(PICKUP_WINDOWS[0]);
  const [fulfillmentMode, setFulfillmentMode] = useState<
    "counter_pickup" | "representative_pickup" | "bamenda_dispatch"
  >("counter_pickup");
  const [hasPrescription, setHasPrescription] = useState<boolean>(true);
  const [prescriptionDetails, setPrescriptionDetails] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return WELLNESS_CATALOG;
    return WELLNESS_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItem = useMemo(
    () =>
      WELLNESS_CATALOG.find((item) => item.id === selectedItemId) ??
      WELLNESS_CATALOG[0],
    [selectedItemId]
  );

  const estimatedTotal = selectedItem.priceXaf * quantity;

  function handleSelectCatalogItem(itemId: string) {
    setSelectedItemId(itemId);
    const chosen = WELLNESS_CATALOG.find((i) => i.id === itemId);
    if (chosen) {
      setHasPrescription(Boolean(chosen.prescriptionRecommended));
    }
    setReceipt(null);
    setErrorMessage(null);
    const formEl = document.getElementById("order-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: selectedItemId,
          quantity,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          fulfillment_mode: fulfillmentMode,
          has_prescription: hasPrescription,
          prescription_details: prescriptionDetails,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "Could not process your pharmacy order. Please check your entries."
        );
        return;
      }

      setReceipt({
        booking_code: data.booking_code,
        record: data.record,
        whatsapp_url: data.whatsapp_url,
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your order. Please try again or call our dispensing desk."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catalog" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Catalog Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
              Clinical Pharmacy Catalog
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl">
              Prescriptions, Diagnostics & Family Wellness Packs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Select any curated healthcare pack or express prescription refill
              below to pre-fill your reservation for fast counter pickup at City
              Chemist Roundabout.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATALOG_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#064E3B] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#059669] hover:text-[#064E3B]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isSelected = item.id === selectedItemId;
            return (
              <article
                key={item.id}
                onClick={() => handleSelectCatalogItem(item.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  isSelected
                    ? "border-[#059669] ring-2 ring-[#059669]/20 shadow-md"
                    : "border-slate-200/90 shadow-sm hover:border-[#059669]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
                      <Pill className="h-3 w-3 text-[#059669]" />
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[#FBF7F0] px-2.5 py-1 text-[11px] font-semibold text-[#9A743B] ring-1 ring-[#C59B5F]/30">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-[#064E3B] group-hover:text-[#059669] transition">
                    {item.name}
                  </h3>

                  <div className="mt-3 flex items-baseline justify-between border-b border-slate-100 pb-3">
                    <span className="text-2xl font-bold tracking-tight text-[#064E3B]">
                      {formatXaf(item.priceXaf)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#059669]" />
                      {item.leadTime}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectCatalogItem(item.id);
                    }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#059669] text-white"
                        : "bg-[#064E3B] text-white hover:bg-[#059669]"
                    }`}
                  >
                    {isSelected
                      ? "Selected — Complete Order Below"
                      : "Select & Pre-Order"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Prescription & Wellness Pre-Order Form */}
        <div
          id="order-form"
          className="mt-16 scroll-mt-28 overflow-hidden rounded-3xl border border-[#064E3B]/15 bg-white shadow-xl shadow-[#064E3B]/5"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Clinical Summary Rail */}
            <div className="flex flex-col justify-between bg-[#064E3B] p-8 text-white lg:col-span-4 lg:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C59B5F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Fast Counter Reservation
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                  Order or Reserve Your Prescription
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
                  Submit your refill or wellness pack online. Our licensed
                  pharmacists prepare your order for quick verification and
                  pickup at City Chemist Roundabout.
                </p>

                {/* Live Selection Summary Card */}
                <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
                    Selected Service / Pack
                  </p>
                  <p className="font-display mt-1.5 text-lg font-bold text-white">
                    {selectedItem.name}
                  </p>
                  <div className="mt-4 space-y-2 border-t border-white/15 pt-3 text-xs text-emerald-100/90">
                    <div className="flex justify-between">
                      <span>Unit Price</span>
                      <span className="font-semibold text-white">
                        {formatXaf(selectedItem.priceXaf)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quantity</span>
                      <span className="font-semibold text-white">
                        {quantity}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/15 pt-2 text-sm">
                      <span className="font-semibold text-[#C59B5F]">
                        Estimated Total
                      </span>
                      <span className="font-bold text-white">
                        {formatXaf(estimatedTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-xs text-emerald-100/85">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <span>
                    100% genuine medicines sourced through authorized Cameroon
                    pharmaceutical distributors.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <span>
                    Instant order code (e.g.{" "}
                    <strong className="text-white">CCP-2027-XXXX</strong>) for
                    live tracking and WhatsApp pharmacist handoff.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form or Confirmation Receipt */}
            <div className="p-8 lg:col-span-8 lg:p-10">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#059669] text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#059669]">
                        Pharmacy Reservation Confirmed
                      </p>
                      <h4 className="font-display mt-1 text-2xl font-bold text-[#064E3B]">
                        Your Order Code: {receipt.booking_code}
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Present this code at the City Chemist Roundabout counter
                        or share it directly with our WhatsApp pharmacist desk.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Order / Prescription Selection
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#064E3B]">
                        {receipt.record.selection_title}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Estimated Total
                      </p>
                      <p className="mt-1 text-sm font-bold text-[#059669]">
                        {formatXaf(receipt.record.total_xaf)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Patient / Customer
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {receipt.record.customer_name} ·{" "}
                        {receipt.record.customer_phone}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Scheduled Pickup Window
                      </p>
                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {receipt.record.scheduled_date} ·{" "}
                        {receipt.record.scheduled_time}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#064E3B]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Order to Pharmacist on WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.booking_code)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#064E3B] hover:text-[#064E3B]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-4 w-4 text-[#059669]" />
                          Code Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Code
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setPrescriptionDetails("");
                        setNotes("");
                      }}
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#064E3B] underline-offset-4 hover:underline"
                    >
                      Place Another Order
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-item"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Prescription Service / Wellness Pack *
                      </label>
                      <select
                        id="order-item"
                        value={selectedItemId}
                        onChange={(e) => setSelectedItemId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      >
                        {WELLNESS_CATALOG.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatXaf(item.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="order-qty"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Quantity *
                      </label>
                      <input
                        id="order-qty"
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(
                            Math.max(1, Math.min(20, Number(e.target.value) || 1))
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Patient / Customer Full Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Ngeh Emmanuel"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="pickup-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#059669]" />
                        Pickup Date *
                      </label>
                      <input
                        id="pickup-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pickup-window"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#059669]" />
                        Pickup Window *
                      </label>
                      <select
                        id="pickup-window"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      >
                        {PICKUP_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="fulfillment-mode"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Collection Method
                      </label>
                      <select
                        id="fulfillment-mode"
                        value={fulfillmentMode}
                        onChange={(e) =>
                          setFulfillmentMode(
                            e.target.value as
                              | "counter_pickup"
                              | "representative_pickup"
                              | "bamenda_dispatch"
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      >
                        {FULFILLMENT_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="patient@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      />
                    </div>

                    <div className="flex items-end pb-1">
                      <label className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={hasPrescription}
                          onChange={(e) => setHasPrescription(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#059669]"
                        />
                        <span className="font-medium">
                          I have a doctor&apos;s prescription to present at pickup
                        </span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="prescription-details"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#059669]" />
                      Medication Names / Dosage / Allergy Notes (Optional)
                    </label>
                    <textarea
                      id="prescription-details"
                      rows={3}
                      placeholder="List prescribed medications, strengths, or preferred brand/generic notes for our pharmacist..."
                      value={prescriptionDetails}
                      onChange={(e) => setPrescriptionDetails(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Additional Pickup Instructions (Optional)
                    </label>
                    <input
                      id="order-notes"
                      type="text"
                      placeholder="e.g. Representative name picking up, or request BP screening at counter"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                    />
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMessage}
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-500">
                      Pay at counter on collection (Cash / Mobile Money).
                      Questions? Call{" "}
                      <a
                        href={`tel:${PHARMACY_INFO.phones[0].tel}`}
                        className="font-semibold text-[#064E3B] hover:underline"
                      >
                        {PHARMACY_INFO.phones[0].display}
                      </a>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting Order...
                        </>
                      ) : (
                        <>
                          Reserve Prescription ({formatXaf(estimatedTotal)})
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
