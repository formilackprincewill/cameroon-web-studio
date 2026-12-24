"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  BUSINESS_INFO,
  formatTimeDisplay,
  formatXaf,
  SERVICES_CATALOG,
} from "@/lib/catalog";

interface BookingConfirmation {
  booking_code: string;
  whatsapp_url: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  quantity_or_guests: number;
  total_xaf: number;
  customer_name: string;
}

const SPECIALISTS = [
  "Any Available Specialist",
  "Senior Braider",
  "Nail Technician",
  "Esthetician",
  "Master Barber",
] as const;

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // If tomorrow is Monday (day 1), advance to Tuesday
  if (d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

function isMondayDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3) return false;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.getDay() === 1;
}

export default function ServicesAndBooking() {
  const [bookingMode, setBookingMode] = useState<"appointment" | "package">("appointment");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES_CATALOG[0].id
  );
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([
    SERVICES_CATALOG[0].id,
    SERVICES_CATALOG[2].id,
  ]);
  const [scheduledDate, setScheduledDate] = useState<string>(() => getDefaultDate());
  const [scheduledTime, setScheduledTime] = useState<string>("14:30");
  const [guests, setGuests] = useState<number>(1);
  const [stylistPref, setStylistPref] = useState<(typeof SPECIALISTS)[number]>(
    "Any Available Specialist"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [copied, setCopied] = useState(false);

  const estimatedTotalXaf = useMemo(() => {
    if (bookingMode === "appointment") {
      const svc = SERVICES_CATALOG.find((s) => s.id === selectedServiceId);
      return (svc?.priceXaf ?? 0) * guests;
    }
    const perGuest = selectedPackageIds.reduce((sum, id) => {
      const svc = SERVICES_CATALOG.find((s) => s.id === id);
      return sum + (svc?.priceXaf ?? 0);
    }, 0);
    return perGuest * guests;
  }, [bookingMode, selectedServiceId, selectedPackageIds, guests]);

  const mondayWarning = useMemo(() => isMondayDate(scheduledDate), [scheduledDate]);

  function handleSelectFromShowcase(serviceId: string) {
    setBookingMode("appointment");
    setSelectedServiceId(serviceId);
    setConfirmation(null);
    setError(null);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function togglePackageService(id: string) {
    setSelectedPackageIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard not available
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload =
      bookingMode === "appointment"
        ? {
            record_kind: "appointment" as const,
            service_id: selectedServiceId,
            scheduled_date: scheduledDate,
            scheduled_time: scheduledTime,
            quantity_or_guests: guests,
            stylist_preference: stylistPref,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            notes,
          }
        : {
            record_kind: "package" as const,
            service_ids: selectedPackageIds,
            scheduled_date: scheduledDate,
            scheduled_time: scheduledTime,
            quantity_or_guests: guests,
            stylist_preference: stylistPref,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            notes,
          };

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to complete booking. Please check your details.");
        return;
      }

      setConfirmation({
        booking_code: data.booking_code,
        whatsapp_url: data.whatsapp_url,
        selection_title: data.record.selection_title,
        scheduled_date: data.record.scheduled_date,
        scheduled_time: data.record.scheduled_time,
        quantity_or_guests: data.record.quantity_or_guests,
        total_xaf: data.record.total_xaf,
        customer_name: data.record.customer_name,
      });
    } catch {
      setError("Network error while creating your appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Services & Packages Showcase */}
      <section id="services" className="bg-[#FAF6F2] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Intro Row */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B87A56]">
                Curated Menu · Transparent Molyko Pricing
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#1E1716] sm:text-5xl">
                Signature Beauty Services &amp; Glow Packages
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6B5B56] sm:text-base">
                Every service at Banaah Beauty Lounge is performed with salon-grade products,
                meticulous sanitation, and warm Cameroonian hospitality. Clear XAF pricing —
                zero surprises at checkout.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-[#EEDFD7] bg-[#1E1716] shadow-lg shadow-[#1E1716]/10">
                <img
                  src="/images/beauty-glow.jpg"
                  alt="Banaah Beauty Lounge radiant skin, braiding and nail artistry in Molyko Buea"
                  className="h-56 w-full object-cover object-center opacity-90 transition duration-500 hover:scale-105 sm:h-64"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1716] via-[#1E1716]/70 to-transparent p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EEDFD7]">
                    Banaah Signature
                  </p>
                  <p className="font-editorial mt-0.5 text-xl font-semibold text-[#FAF6F2]">
                    Knotless Braids &amp; Gel Manicure Combo — 22,000 XAF
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Services Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CATALOG.map((service) => (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-[2rem] border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1E1716]/5 ${
                  service.featured
                    ? "border-[#B87A56]/45 bg-white"
                    : "border-[#EEDFD7] bg-white/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B87A56]">
                      {service.category}
                    </span>
                    {service.badge && (
                      <span className="rounded-full bg-[#EEDFD7] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1E1716]">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-[#1E1716]">
                    {service.name}
                  </h3>

                  <div className="mt-4 flex items-baseline justify-between border-y border-[#FAF6F2] py-3">
                    <span className="font-editorial text-3xl font-semibold text-[#B87A56]">
                      {formatXaf(service.priceXaf)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B5B56]">
                      <Clock className="h-3.5 w-3.5 text-[#B87A56]" />
                      {service.durationLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#6B5B56]">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#1E1716]/85"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B87A56]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectFromShowcase(service.id)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1E1716]/15 bg-[#FAF6F2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1E1716] transition group-hover:border-[#1E1716] group-hover:bg-[#1E1716] group-hover:text-[#FAF6F2]"
                >
                  Reserve This Service
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Online Appointment Scheduler */}
      <section
        id="book"
        className="border-t border-[#EEDFD7] bg-[#1E1716] py-20 text-[#FAF6F2] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#EEDFD7]">
                Online Appointment Scheduler
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#FAF6F2] sm:text-5xl">
                Reserve Your Chair in Seconds
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#EEDFD7]/80 sm:text-base">
                Book a single treatment or build a custom multi-service glow session for
                yourself or your family. You will receive an instant{" "}
                <span className="font-mono font-semibold text-white">BBL-2026-XXXX</span>{" "}
                code plus 1-click WhatsApp confirmation.
              </p>

              {/* Mode Switcher */}
              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#EEDFD7]">
                  Booking Mode
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setBookingMode("appointment")}
                    className={`rounded-2xl px-4 py-3 text-xs font-semibold transition ${
                      bookingMode === "appointment"
                        ? "bg-[#B87A56] text-white shadow-md"
                        : "bg-white/5 text-[#EEDFD7] hover:bg-white/10"
                    }`}
                  >
                    Single Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingMode("package")}
                    className={`rounded-2xl px-4 py-3 text-xs font-semibold transition ${
                      bookingMode === "package"
                        ? "bg-[#B87A56] text-white shadow-md"
                        : "bg-white/5 text-[#EEDFD7] hover:bg-white/10"
                    }`}
                  >
                    Multi-Service Combo
                  </button>
                </div>

                {/* Live Summary */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between text-xs text-[#EEDFD7]/80">
                    <span>Guests</span>
                    <span className="font-semibold text-white">
                      {guests} {guests === 1 ? "Guest" : "Guests"}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-[#EEDFD7]/80">
                    <span>Appointment Slot</span>
                    <span className="font-semibold text-white">
                      {scheduledDate} · {formatTimeDisplay(scheduledTime)}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                    <span className="text-xs uppercase tracking-wider text-[#EEDFD7]">
                      Server-Verified Total
                    </span>
                    <span className="font-editorial text-3xl font-semibold text-[#EEDFD7]">
                      {formatXaf(estimatedTotalXaf)}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-[#EEDFD7]/65">
                    Pay at the lounge (Cash, MTN MoMo, or Orange Money). No prepayment required.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#EEDFD7]/20 bg-[#FAF6F2] p-6 text-[#1E1716] shadow-2xl sm:p-10">
                {confirmation ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EEDFD7] text-[#B87A56]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#B87A56]">
                      Appointment Reserved
                    </p>
                    <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#1E1716] sm:text-4xl">
                      We Cannot Wait to Welcome You, {confirmation.customer_name}!
                    </h3>

                    <div className="mx-auto mt-6 max-w-md rounded-3xl border border-[#B87A56]/30 bg-white p-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B5B56]">
                        Your Booking Code
                      </p>
                      <div className="mt-2 flex items-center justify-center gap-3">
                        <span className="font-mono text-2xl font-bold tracking-wider text-[#1E1716]">
                          {confirmation.booking_code}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(confirmation.booking_code)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#EEDFD7] bg-[#FAF6F2] px-3 py-1.5 text-xs font-semibold text-[#1E1716] transition hover:border-[#B87A56]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#B87A56]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#B87A56]" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      <div className="mt-4 space-y-1.5 border-t border-[#FAF6F2] pt-4 text-left text-xs text-[#6B5B56]">
                        <p>
                          <strong className="text-[#1E1716]">Service:</strong>{" "}
                          {confirmation.selection_title}
                        </p>
                        <p>
                          <strong className="text-[#1E1716]">Date &amp; Time:</strong>{" "}
                          {confirmation.scheduled_date} at{" "}
                          {formatTimeDisplay(confirmation.scheduled_time)}
                        </p>
                        <p>
                          <strong className="text-[#1E1716]">Guests:</strong>{" "}
                          {confirmation.quantity_or_guests}
                        </p>
                        <p>
                          <strong className="text-[#1E1716]">Total:</strong>{" "}
                          <span className="font-semibold text-[#B87A56]">
                            {formatXaf(confirmation.total_xaf)}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1716] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F2] transition hover:bg-[#B87A56] sm:w-auto"
                      >
                        <MessageCircle className="h-4 w-4 text-[#EEDFD7]" />
                        Confirm on WhatsApp ({BUSINESS_INFO.whatsappDisplay})
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="inline-flex w-full items-center justify-center rounded-full border border-[#1E1716]/20 bg-white px-6 py-3.5 text-xs font-semibold text-[#1E1716] transition hover:border-[#B87A56] sm:w-auto"
                      >
                        Book Another Visit
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Service Selection */}
                    <div>
                      <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]">
                        {bookingMode === "appointment"
                          ? "1. Choose Your Beauty Service *"
                          : "1. Select Services to Combine *"}
                      </label>

                      {bookingMode === "appointment" ? (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {SERVICES_CATALOG.map((svc) => {
                            const active = selectedServiceId === svc.id;
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => setSelectedServiceId(svc.id)}
                                className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                                  active
                                    ? "border-[#B87A56] bg-white ring-2 ring-[#B87A56]/20"
                                    : "border-[#EEDFD7] bg-white/60 hover:border-[#B87A56]/50"
                                }`}
                              >
                                <span className="text-xs font-semibold text-[#1E1716]">
                                  {svc.shortName}
                                </span>
                                <span className="mt-1.5 flex items-center justify-between text-xs">
                                  <span className="font-semibold text-[#B87A56]">
                                    {formatXaf(svc.priceXaf)}
                                  </span>
                                  <span className="text-[11px] text-[#6B5B56]">
                                    {svc.durationLabel}
                                  </span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {SERVICES_CATALOG.map((svc) => {
                            const checked = selectedPackageIds.includes(svc.id);
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => togglePackageService(svc.id)}
                                className={`flex items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition ${
                                  checked
                                    ? "border-[#B87A56] bg-white ring-2 ring-[#B87A56]/20"
                                    : "border-[#EEDFD7] bg-white/60 hover:border-[#B87A56]/50"
                                }`}
                              >
                                <div>
                                  <span className="block text-xs font-semibold text-[#1E1716]">
                                    {svc.shortName}
                                  </span>
                                  <span className="mt-1 block text-xs font-semibold text-[#B87A56]">
                                    {formatXaf(svc.priceXaf)}
                                  </span>
                                </div>
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                    checked
                                      ? "border-[#B87A56] bg-[#B87A56] text-white"
                                      : "border-[#EEDFD7] bg-[#FAF6F2]"
                                  }`}
                                >
                                  {checked && <Check className="h-3 w-3" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Date, Guests, Specialist */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="book-date"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          2. Date *
                        </label>
                        <div className="relative">
                          <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B87A56]" />
                          <input
                            id="book-date"
                            type="date"
                            required
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="w-full rounded-2xl border border-[#EEDFD7] bg-white py-3 pl-10 pr-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="book-guests"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          Guests *
                        </label>
                        <div className="relative">
                          <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B87A56]" />
                          <select
                            id="book-guests"
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="w-full rounded-2xl border border-[#EEDFD7] bg-white py-3 pl-10 pr-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                          >
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? "Guest" : "Guests"}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="book-specialist"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          Specialist
                        </label>
                        <select
                          id="book-specialist"
                          value={stylistPref}
                          onChange={(e) =>
                            setStylistPref(
                              e.target.value as (typeof SPECIALISTS)[number]
                            )
                          }
                          className="w-full rounded-2xl border border-[#EEDFD7] bg-white px-3.5 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                        >
                          {SPECIALISTS.map((sp) => (
                            <option key={sp} value={sp}>
                              {sp}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {mondayWarning && (
                      <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                        <strong>Heads up:</strong> Banaah Beauty Lounge is closed on Mondays.
                        We recommend picking Tuesday–Sunday, or our reception will contact you
                        to reschedule.
                      </div>
                    )}

                    {/* Time Slots */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]">
                        3. Preferred Time (Open Till 9:00 PM) *
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {APPOINTMENT_TIME_SLOTS.map((slot) => {
                          const active = scheduledTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setScheduledTime(slot)}
                              className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                                active
                                  ? "border-[#1E1716] bg-[#1E1716] text-[#FAF6F2]"
                                  : "border-[#EEDFD7] bg-white text-[#1E1716] hover:border-[#B87A56]"
                              }`}
                            >
                              {formatTimeDisplay(slot)}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Customer Contact */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="book-name"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          Your Full Name *
                        </label>
                        <input
                          id="book-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Nadia Fon"
                          className="w-full rounded-2xl border border-[#EEDFD7] bg-white px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="book-phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          WhatsApp / Phone *
                        </label>
                        <input
                          id="book-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="w-full rounded-2xl border border-[#EEDFD7] bg-white px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="book-email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="book-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-[#EEDFD7] bg-white px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="book-notes"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
                        >
                          Style Notes (Optional)
                        </label>
                        <input
                          id="book-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Braid length, nail color, sensitive skin..."
                          className="w-full rounded-2xl border border-[#EEDFD7] bg-white px-4 py-3 text-sm text-[#1E1716] focus:border-[#B87A56] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B87A56] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#B87A56]/25 transition hover:bg-[#9B6241] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Confirming Appointment...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Confirm Appointment · {formatXaf(estimatedTotalXaf)}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
