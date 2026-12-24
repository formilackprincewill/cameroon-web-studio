"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  DIVISIONS,
  SERVICES,
  calculateEstimateXaf,
  formatXaf,
  getServiceById,
  type DivisionId,
  type ServiceOffering,
} from "@/lib/business";

interface BookingEngineProps {
  selectedDivisionId: DivisionId;
  selectedServiceId: string;
  onChangeDivision: (divisionId: DivisionId) => void;
  onChangeService: (serviceId: string) => void;
  onBookingCreated?: (bookingCode: string) => void;
}

interface BookingReceipt {
  bookingCode: string;
  whatsappUrl: string;
  serviceTitle: string;
  division: string;
  recordKind: string;
  scheduledDate: string;
  scheduledTime: string | null;
  endDate: string | null;
  totalXaf: number;
  multiplierLabel: string;
  customerName: string;
  customerPhone: string;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split("T")[0];
}

export function BookingEngine({
  selectedDivisionId,
  selectedServiceId,
  onChangeDivision,
  onChangeService,
  onBookingCreated,
}: BookingEngineProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [endDate, setEndDate] = useState("");
  const [quantityOrGuests, setQuantityOrGuests] = useState(1);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const divisionServices = useMemo(
    () => SERVICES.filter((s) => s.divisionId === selectedDivisionId),
    [selectedDivisionId]
  );

  const activeService: ServiceOffering =
    getServiceById(selectedServiceId) ?? divisionServices[0] ?? SERVICES[0];

  const liveEstimate = useMemo(
    () =>
      calculateEstimateXaf(
        activeService,
        scheduledDate,
        activeService.pricingUnit === "per_day" ? endDate || null : null,
        quantityOrGuests
      ),
    [activeService, scheduledDate, endDate, quantityOrGuests]
  );

  const quantityLabel = useMemo(() => {
    if (activeService.pricingUnit === "per_day") return "Number of Days (if no end date)";
    if (activeService.divisionId === "events") return "Estimated Guests";
    if (activeService.id === "cln-express-laundry") return "Laundry Baskets";
    if (activeService.id === "cln-deep-sanitation") return "Cleaning Sessions / Units";
    return "Properties / Attendees";
  }, [activeService]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: activeService.id,
          customerName,
          customerPhone,
          customerEmail,
          scheduledDate,
          scheduledTime,
          endDate: activeService.pricingUnit === "per_day" ? endDate : "",
          quantityOrGuests,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Please review your booking information and try again."
        );
        return;
      }

      const newReceipt: BookingReceipt = {
        bookingCode: data.bookingCode,
        whatsappUrl: data.whatsappUrl,
        serviceTitle: data.record.selection_title,
        division: data.record.metadata?.division ?? activeService.division,
        recordKind: data.record.record_kind,
        scheduledDate: data.record.scheduled_date,
        scheduledTime: data.record.scheduled_time,
        endDate: data.record.end_date,
        totalXaf: data.record.total_xaf,
        multiplierLabel: data.estimate?.multiplierLabel ?? liveEstimate.multiplierLabel,
        customerName: data.record.customer_name,
        customerPhone: data.record.customer_phone,
      };

      setReceipt(newReceipt);
      onBookingCreated?.(data.bookingCode);
    } catch {
      setErrorMsg(
        "Network error while submitting your request. Please check your connection or message us on WhatsApp."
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
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  function handleResetForNew() {
    setReceipt(null);
    setErrorMsg(null);
    setNotes("");
  }

  return (
    <section
      id="book"
      className="scroll-mt-24 border-b border-[#D8E4DF] bg-gradient-to-b from-[#E8F3EE]/55 to-[#F7F9F8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
            <span className="h-px w-7 bg-[#C99038]" />
            Multi-Division Service Booking &amp; Quote Engine
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F241D] sm:text-4xl">
            Lock In Your Service Estimate &amp; Instant Tracking Code
          </h2>
          <p className="mt-3 text-base text-[#0F241D]/70">
            Submit your viewing, rental, event, or cleaning request directly to
            our Kumba operations desk. You will immediately receive an official{" "}
            <span className="font-mono font-semibold text-[#0E6245]">
              GLE-2026-XXXX
            </span>{" "}
            code and a 1-click WhatsApp confirmation link.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Form Workbench */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D8E4DF] bg-white p-6 shadow-sm sm:p-8">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-[#0E6245]/25 bg-[#E8F3EE] p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#0E6245]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0E6245]">
                        Request Recorded Successfully
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F241D]">
                        Your Booking Code Is Ready
                      </h3>
                      <p className="mt-1 text-sm text-[#0F241D]/75">
                        Keep this code to track dispatch updates below or share
                        it with our St. Anthony Business Center coordinator on
                        WhatsApp.
                      </p>
                    </div>
                  </div>

                  {/* Prominent Copyable Code Box */}
                  <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0F241D] p-5 text-white sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C99038]">
                        Official Tracking Code
                      </span>
                      <div className="mt-1 font-mono text-2xl font-bold tracking-wider text-white sm:text-3xl">
                        {receipt.bookingCode}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.bookingCode)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C99038]" />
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

                  {/* Summary Details */}
                  <dl className="grid gap-3 rounded-2xl border border-[#D8E4DF] bg-[#F7F9F8] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#0F241D]/55">
                        Division &amp; Type
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F241D]">
                        {receipt.division} ({receipt.recordKind})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0F241D]/55">
                        Selected Service
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F241D]">
                        {receipt.serviceTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0F241D]/55">
                        Scheduled Date
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0F241D]">
                        {receipt.scheduledDate}
                        {receipt.scheduledTime
                          ? ` · ${receipt.scheduledTime}`
                          : ""}
                        {receipt.endDate ? ` → ${receipt.endDate}` : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0F241D]/55">
                        Server-Verified Estimate
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0E6245]">
                        {formatXaf(receipt.totalXaf)}{" "}
                        <span className="text-xs font-normal text-[#0F241D]/60">
                          ({receipt.multiplierLabel})
                        </span>
                      </dd>
                    </div>
                  </dl>

                  {/* 1-Click WhatsApp Confirmation CTA */}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={receipt.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0E6245] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0E6245]/20 transition hover:bg-[#0A4D36]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp ({BUSINESS_PROFILE.phoneDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForNew}
                      className="inline-flex items-center justify-center rounded-full border border-[#D8E4DF] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F241D] transition hover:border-[#0E6245] hover:text-[#0E6245]"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Division Pills */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.14em] text-[#0F241D]/70">
                      1. Select Commercial Division
                    </label>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {DIVISIONS.map((div) => {
                        const isActive = div.id === selectedDivisionId;
                        return (
                          <button
                            key={div.id}
                            type="button"
                            onClick={() => onChangeDivision(div.id)}
                            className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                              isActive
                                ? "border-[#0E6245] bg-[#0E6245] text-white shadow-sm"
                                : "border-[#D8E4DF] bg-[#F7F9F8] text-[#0F241D] hover:border-[#0E6245]/50 hover:bg-white"
                            }`}
                          >
                            {div.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Specific Service */}
                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-[#0F241D]/70"
                    >
                      2. Choose Specific Service Package
                    </label>
                    <select
                      id="service-select"
                      value={activeService.id}
                      onChange={(e) => onChangeService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-4 py-3 text-sm font-medium text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                    >
                      {divisionServices.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.title} — {formatXaf(svc.unitPriceXaf)} ({svc.unitLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Step 3: Schedule & Quantity */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="scheduled-date"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#0F241D]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0E6245]" />
                        {activeService.pricingUnit === "per_day"
                          ? "Start Date *"
                          : "Preferred Date *"}
                      </label>
                      <input
                        id="scheduled-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                      />
                    </div>

                    {activeService.pricingUnit === "per_day" ? (
                      <div>
                        <label
                          htmlFor="end-date"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#0F241D]/80"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#C99038]" />
                          Return / Check-out Date (Optional)
                        </label>
                        <input
                          id="end-date"
                          type="date"
                          min={scheduledDate}
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                        />
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="scheduled-time"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#0F241D]/80"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#0E6245]" />
                          Preferred Time
                        </label>
                        <input
                          id="scheduled-time"
                          type="time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeService.pricingUnit === "per_day" && (
                      <div>
                        <label
                          htmlFor="pickup-time"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#0F241D]/80"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#0E6245]" />
                          Pickup / Check-in Time
                        </label>
                        <input
                          id="pickup-time"
                          type="time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                        />
                      </div>
                    )}

                    <div
                      className={
                        activeService.pricingUnit === "per_day"
                          ? ""
                          : "sm:col-span-2"
                      }
                    >
                      <label
                        htmlFor="quantity-input"
                        className="block text-xs font-semibold text-[#0F241D]/80"
                      >
                        {quantityLabel}
                      </label>
                      <input
                        id="quantity-input"
                        type="number"
                        min={1}
                        max={500}
                        value={quantityOrGuests}
                        onChange={(e) =>
                          setQuantityOrGuests(
                            Math.max(1, Number.parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                      />
                    </div>
                  </div>

                  {/* Step 4: Client Details */}
                  <div className="border-t border-[#E8F3EE] pt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F241D]/70">
                      3. Your Contact Details
                    </p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs font-semibold text-[#0F241D]/80"
                        >
                          Full Name *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          placeholder="e.g. Nfor Roland Tabi"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-semibold text-[#0F241D]/80"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          placeholder="+237 6XX XXX XXX"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold text-[#0F241D]/80"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="you@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                      />
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold text-[#0F241D]/80"
                      >
                        Kumba Neighborhood, Venue, or Special Requirements
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder="Share preferred neighborhood (e.g. Buea Road, Fiango, Three Corners), pickup location, wedding theme, or specific plot budget..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D8E4DF] bg-[#F7F9F8] px-3.5 py-2.5 text-sm text-[#0F241D] outline-none transition focus:border-[#0E6245] focus:bg-white focus:ring-2 focus:ring-[#0E6245]/15"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E6245] px-6 py-4 text-sm font-semibold text-white shadow-md shadow-[#0E6245]/20 transition hover:bg-[#0A4D36] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Generating Official GLE Code...
                      </>
                    ) : (
                      <>
                        Submit Request &amp; Get Tracking Code
                        <Sparkles className="h-4 w-4 text-[#C99038]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Sticky Live Estimate Sidebar */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-[#0E6245]/20 bg-[#0F241D] p-6 text-white shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
                  Live Estimate Summary
                </span>
                <span className="rounded-full bg-[#0E6245] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                  {activeService.recordKind}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-[#E8F3EE]/70">
                  {activeService.division}
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold leading-snug text-white">
                  {activeService.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E8F3EE]/75">
                  {activeService.summary}
                </p>
              </div>

              {/* Rate Breakdown */}
              <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                <div className="flex items-center justify-between text-[#E8F3EE]/80">
                  <span>Base Rate</span>
                  <span className="font-semibold text-white">
                    {formatXaf(activeService.unitPriceXaf)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#E8F3EE]/80">
                  <span>Scope / Duration</span>
                  <span className="font-medium text-white">
                    {liveEstimate.multiplierLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C99038]">
                    Server-Authoritative Estimate
                  </span>
                  <span className="font-editorial text-2xl font-bold text-white">
                    {formatXaf(liveEstimate.totalXaf)}
                  </span>
                </div>
              </div>

              {/* Deliverables */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E8F3EE]/60">
                  Included In This Service
                </p>
                <ul className="mt-3 space-y-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#E8F3EE]/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C99038]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C99038]/30 bg-[#C99038]/10 p-4 text-xs leading-relaxed text-[#E8F3EE]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C99038]" />
                <span>
                  No online card pre-payment required. Pay conveniently via MTN
                  Mobile Money, Orange Money, or cash at our St. Anthony
                  Business Center office upon confirmation.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
