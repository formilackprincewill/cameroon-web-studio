"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  TIME_SLOTS,
  formatXaf,
  type SpaService,
} from "@/lib/catalog";

interface BookingSectionProps {
  selectedServiceName: string;
  onSelectServiceName: (name: string) => void;
  onBookingConfirmed: (bookingCode: string) => void;
}

interface BookingReceipt {
  booking_code: string;
  whatsapp_url: string;
  appointment: {
    customer_name: string;
    customer_phone: string;
    customer_email: string | null;
    service_name: string;
    service_category: string;
    price_xaf: number;
    preferred_date: string;
    preferred_time: string;
    notes: string | null;
    status: string;
  };
}

function getDefaultDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

export default function BookingSection({
  selectedServiceName,
  onSelectServiceName,
  onBookingConfirmed,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>("10:30");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setPreferredDate(getDefaultDateString());
    setMinDate(getTodayDateString());
  }, []);

  const selectedService: SpaService = useMemo(() => {
    return (
      SPA_SERVICES.find((s) => s.name === selectedServiceName) ?? SPA_SERVICES[0]
    );
  }, [selectedServiceName]);

  const groupedServices = useMemo(() => {
    return SERVICE_CATEGORIES.filter((cat) => cat !== "All").map((category) => ({
      category,
      items: SPA_SERVICES.filter((s) => s.category === category),
    }));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          service_name: selectedService.name,
          service_category: selectedService.category,
          price_xaf: selectedService.priceXaf,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error || "Please check your details and try again."
        );
        return;
      }

      setReceipt(data as BookingReceipt);
      onBookingConfirmed(data.booking_code);
    } catch {
      setErrorMessage(
        "Unable to reach our booking desk right now. Please try again or confirm directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode() {
    if (!receipt?.booking_code) return;
    try {
      await navigator.clipboard.writeText(receipt.booking_code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      setCopiedCode(false);
    }
  }

  function handleResetForm() {
    setReceipt(null);
    setErrorMessage(null);
    setNotes("");
  }

  return (
    <section
      id="book"
      className="scroll-mt-24 border-y border-[#1F1916]/10 bg-[#F2ECE3]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A97452]">
            Online Reservations
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-[#1F1916] sm:text-5xl">
            Reserve Your Sanctuary Session
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4E433C]">
            Choose your preferred treatment, date, and time slot. You will receive
            an instant booking reference code and a 1-click WhatsApp confirmation
            link for our Molyko reception desk.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Live Selected Treatment Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#1F1916]/10 bg-[#1F1916] p-7 text-[#FAF7F2] shadow-xl sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A97452]/50 bg-[#A97452]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C7B0]">
                  <Sparkles className="h-3 w-3" />
                  Selected Treatment
                </span>
                <span className="text-xs font-medium text-[#D7C9BE]">
                  {selectedService.durationLabel}
                </span>
              </div>

              <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-[#C5B4A7]">
                {selectedService.category}
              </p>
              <h3 className="mt-1.5 font-editorial text-3xl font-medium leading-snug text-[#FAF7F2]">
                {selectedService.name}
              </h3>

              <div className="mt-5 flex items-baseline justify-between border-y border-[#FAF7F2]/12 py-4">
                <span className="text-xs uppercase tracking-[0.18em] text-[#C5B4A7]">
                  Session Investment
                </span>
                <span className="font-editorial text-3xl font-semibold text-[#E6C7B0]">
                  {formatXaf(selectedService.priceXaf)}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D7C9BE]">
                {selectedService.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {selectedService.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-[#FAF7F2]/90"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5C6E63]/35 text-[#BFD4C7]">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-[#FAF7F2]/10 bg-[#FAF7F2]/5 p-4 text-xs leading-relaxed text-[#D7C9BE]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C7B0]" />
                  <div>
                    <p className="font-semibold text-[#FAF7F2]">
                      {BUSINESS_INFO.landmarkBadge}
                    </p>
                    <p className="mt-0.5">
                      {BUSINESS_INFO.buildingNote} · Pay comfortably at salon
                      reception upon arrival. No hidden booking fees.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Interactive Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#1F1916]/10 bg-[#FAF7F2] p-6 shadow-sm sm:p-9">
              {receipt ? (
                <div className="animate-fade-in-up">
                  <div className="flex items-center gap-3 text-[#5C6E63]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8EEEA]">
                      <CheckCircle2 className="h-6 w-6 text-[#5C6E63]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6E63]">
                        Reservation Received
                      </p>
                      <h3 className="font-editorial text-3xl font-semibold text-[#1F1916]">
                        Your Appointment Is Logged
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4E433C]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#1F1916]">
                      {receipt.appointment.customer_name}
                    </span>
                    . Save your booking reference below and tap{" "}
                    <strong className="font-semibold text-[#1F1916]">
                      Confirm on WhatsApp
                    </strong>{" "}
                    for rapid confirmation from our Molyko reception desk.
                  </p>

                  {/* Booking Code Ticket */}
                  <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#A97452]/40 bg-[#F2ECE3] p-5 sm:flex-row sm:items-center">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#786A61]">
                        Booking Reference Code
                      </span>
                      <span className="mt-1 block font-mono text-2xl font-bold tracking-wider text-[#1F1916]">
                        {receipt.booking_code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-2 rounded-full border border-[#1F1916]/15 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1F1916] transition-colors hover:bg-[#1F1916] hover:text-[#FAF7F2]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#5C6E63]" />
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

                  {/* Summary Grid */}
                  <dl className="mt-6 grid gap-4 rounded-2xl border border-[#1F1916]/10 bg-white/70 p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#786A61]">
                        Treatment
                      </dt>
                      <dd className="mt-1 font-semibold text-[#1F1916]">
                        {receipt.appointment.service_name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#786A61]">
                        Estimated Total
                      </dt>
                      <dd className="mt-1 font-semibold text-[#A97452]">
                        {formatXaf(receipt.appointment.price_xaf)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#786A61]">
                        Preferred Date &amp; Time
                      </dt>
                      <dd className="mt-1 font-medium text-[#1F1916]">
                        {receipt.appointment.preferred_date} ·{" "}
                        {receipt.appointment.preferred_time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#786A61]">
                        Status
                      </dt>
                      <dd className="mt-1">
                        <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-amber-900">
                          {receipt.appointment.status}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#256D4F] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D573F]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm on WhatsApp
                    </a>
                    <a
                      href="#track"
                      className="inline-flex items-center justify-center rounded-full border border-[#1F1916]/20 bg-[#FAF7F2] px-5 py-3.5 text-sm font-semibold text-[#1F1916] transition-colors hover:bg-[#F2ECE3]"
                    >
                      Track Status
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61] underline-offset-4 hover:text-[#1F1916] hover:underline"
                  >
                    + Book another appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Clarisse Ndikum"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        minLength={6}
                        maxLength={40}
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XX XX XX"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Treatment or Spa Package *
                      </label>
                      <select
                        id="booking-service"
                        value={selectedService.name}
                        onChange={(e) => onSelectServiceName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      >
                        {groupedServices.map((group) => (
                          <optgroup key={group.category} label={group.category}>
                            {group.items.map((service) => (
                              <option key={service.id} value={service.name}>
                                {service.name} — {formatXaf(service.priceXaf)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        Email Address{" "}
                        <span className="font-normal lowercase text-[#786A61]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#A97452]" />
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={minDate}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                      />
                    </div>

                    <div className="sm:col-span-7">
                      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]">
                        <Clock className="h-3.5 w-3.5 text-[#A97452]" />
                        Preferred Time Slot *
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {TIME_SLOTS.map((slot) => {
                          const active = preferredTime === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setPreferredTime(slot.value)}
                              className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition-all ${
                                active
                                  ? "border-[#1F1916] bg-[#1F1916] text-[#FAF7F2] shadow-sm"
                                  : "border-[#1F1916]/15 bg-white text-[#4E433C] hover:border-[#A97452] hover:text-[#1F1916]"
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#4E433C]"
                    >
                      Special Requests or Notes{" "}
                      <span className="font-normal lowercase text-[#786A61]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      maxLength={1000}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Skin sensitivities, bridal date, couples/duo request, or nail shade preference..."
                      className="mt-2 w-full rounded-xl border border-[#1F1916]/15 bg-white px-4 py-3 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="flex flex-col items-stretch justify-between gap-4 border-t border-[#1F1916]/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[#786A61]">
                        Estimated Total
                      </span>
                      <span className="font-editorial text-2xl font-semibold text-[#1F1916]">
                        {formatXaf(selectedService.priceXaf)}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A97452] px-8 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-md transition-all hover:bg-[#8B5D3F] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Sparkles className="h-4 w-4" />
                      {submitting
                        ? "Confirming Reservation..."
                        : "Complete Online Booking"}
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
