"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  OPTIC_INFO,
  OPTIC_SERVICES,
  VISIT_TYPES,
  buildWhatsAppUrl,
  formatXaf,
  getServiceByTitle,
} from "@/lib/optic-data";

interface BookingConfirmation {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  visit_type: string;
  status: string;
}

interface BookingSectionProps {
  selectedServiceTitle: string;
  onSelectService: (title: string) => void;
}

function getDefaultBookingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // If tomorrow is Sunday (0) or Monday (1), advance to Tuesday (2)
  while (d.getDay() === 0 || d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedServiceTitle,
  onSelectService,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState<string>(
    APPOINTMENT_TIME_SLOTS[1]
  );
  const [visitType, setVisitType] = useState<string>(VISIT_TYPES[0]);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setScheduledDate(getDefaultBookingDate());
  }, []);

  const activeService =
    getServiceByTitle(selectedServiceTitle) ?? OPTIC_SERVICES[1];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          selection_title: activeService.title,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          visit_type: visitType,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error ?? "Unable to confirm your booking. Please check the form."
        );
      } else {
        setConfirmation(data.record);
        setCustomerName("");
        setCustomerPhone("");
        setCustomerEmail("");
        setNotes("");
      }
    } catch {
      setError(
        "Network error while submitting your booking. Please try again or reach us on WhatsApp."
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
      setCopied(false);
    }
  }

  return (
    <section id="book" className="relative bg-[#FAFBFD] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Intro & Live Summary */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#16697A]/25 bg-[#E8F3F5] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#16697A]">
              <Calendar className="h-3.5 w-3.5" />
              Online Eye Exam & Fitting Scheduler
            </p>
            <h2 className="font-editorial mt-4 text-4xl font-semibold leading-tight text-[#101D2C] sm:text-5xl">
              Reserve Your Clinical Consultation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#101D2C]/70 sm:text-base">
              Book your precision eye exam, blue-light package, or designer frame
              fitting in under a minute. Every reservation generates a live{" "}
              <span className="font-mono font-semibold text-[#16697A]">
                MTO-2026-XXXX
              </span>{" "}
              tracking reference with transparent XAF pricing.
            </p>

            {/* Live Selected Service Card */}
            <div className="mt-8 rounded-2xl border border-[#101D2C]/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-[#101D2C]/10 pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C4933F]">
                  Selected Optical Service
                </span>
                <span className="rounded-full bg-[#E8F3F5] px-3 py-1 text-[11px] font-semibold text-[#16697A]">
                  {activeService.duration}
                </span>
              </div>
              <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#101D2C]">
                {activeService.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#101D2C]/70">
                {activeService.summary}
              </p>
              <div className="mt-5 flex items-baseline justify-between border-t border-[#101D2C]/10 pt-4">
                <span className="text-xs font-medium text-[#101D2C]/60">
                  Standard Clinic Fee
                </span>
                <span className="text-xl font-bold text-[#101D2C]">
                  {formatXaf(activeService.feeXaf)}
                </span>
              </div>
            </div>

            {/* Clinic Hours Quick Reference */}
            <div className="mt-6 rounded-2xl border border-[#C4933F]/25 bg-[#101D2C] p-5 text-[#FAFBFD]">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB76B]">
                <Clock className="h-3.5 w-3.5" />
                Verified Consultation Hours
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#FAFBFD]/85">
                {OPTIC_INFO.hours.map((row) => (
                  <li
                    key={row.days}
                    className="flex items-center justify-between border-b border-white/10 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span>{row.days}</span>
                    <span
                      className={
                        row.open
                          ? "font-semibold text-[#FAFBFD]"
                          : "font-medium text-rose-300"
                      }
                    >
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-[#FAFBFD]/60">
                Location: {OPTIC_INFO.locationBadge}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form or Confirmation */}
          <div className="lg:col-span-7">
            {confirmation ? (
              <div className="rounded-3xl border border-[#16697A]/25 bg-white p-7 shadow-xl sm:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                      Appointment Registered
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#101D2C] sm:text-3xl">
                      We Look Forward to Seeing You
                    </h3>
                  </div>
                </div>

                {/* Reference Code Banner */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C4933F]/35 bg-[#101D2C] p-5 text-[#FAFBFD]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76B]">
                      Your Optical Reference Code
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider">
                      {confirmation.booking_code}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmation.booking_code)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-[#FAFBFD] transition-colors hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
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

                <dl className="mt-6 grid gap-4 rounded-2xl bg-[#FAFBFD] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#101D2C]/55">Patient Name</dt>
                    <dd className="mt-0.5 font-semibold text-[#101D2C]">
                      {confirmation.customer_name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#101D2C]/55">Phone / WhatsApp</dt>
                    <dd className="mt-0.5 font-semibold text-[#101D2C]">
                      {confirmation.customer_phone}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#101D2C]/55">
                      Optical Service / Package
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#101D2C]">
                      {confirmation.selection_title}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#101D2C]/55">
                      Scheduled Date & Time
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#101D2C]">
                      {confirmation.scheduled_date} ·{" "}
                      {confirmation.scheduled_time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#101D2C]/55">Fee Summary</dt>
                    <dd className="mt-0.5 font-bold text-[#16697A]">
                      {formatXaf(confirmation.total_xaf)}
                    </dd>
                  </div>
                </dl>

                {/* 1-Click WhatsApp Confirmation */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Midas Touch Optic Center! I just booked an appointment online.\nReference: ${confirmation.booking_code}\nName: ${confirmation.customer_name}\nService: ${confirmation.selection_title} (${formatXaf(confirmation.total_xaf)})\nDate & Time: ${confirmation.scheduled_date} at ${confirmation.scheduled_time}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16697A] px-5 py-3.5 text-sm font-semibold text-[#FAFBFD] shadow-sm transition-colors hover:bg-[#101D2C]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFB76B]" />
                    Confirm on WhatsApp ({OPTIC_INFO.whatsappDisplay})
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-xl border border-[#101D2C]/15 px-5 py-3.5 text-sm font-semibold text-[#101D2C] transition-colors hover:bg-[#101D2C]/5"
                  >
                    Book Another Visit
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-[#101D2C]/10 bg-white p-6 shadow-xl sm:p-9"
              >
                <div className="flex items-center justify-between border-b border-[#101D2C]/10 pb-5">
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#101D2C]">
                      Appointment Details
                    </h3>
                    <p className="text-xs text-[#101D2C]/60">
                      Pay conveniently at our Malingo Street desk upon arrival.
                    </p>
                  </div>
                  <ShieldCheck className="h-6 w-6 text-[#16697A]" />
                </div>

                {error && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  {/* Service Dropdown */}
                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                    >
                      Optical Service or Eyewear Package *
                    </label>
                    <select
                      id="service-select"
                      value={activeService.title}
                      onChange={(e) => onSelectService(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm font-medium text-[#101D2C] focus:border-[#16697A] focus:outline-none"
                    >
                      {OPTIC_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title} — {formatXaf(svc.feeXaf)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Ngwa Emmanuel"
                        className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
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
                        className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email & Date */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                      >
                        Preferred Date (Tue – Sat) *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm text-[#101D2C] focus:border-[#16697A] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70">
                      Preferred Time Slot *
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {APPOINTMENT_TIME_SLOTS.map((slot) => {
                        const active = scheduledTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setScheduledTime(slot)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#101D2C] bg-[#101D2C] text-[#FAFBFD] shadow-sm"
                                : "border-[#101D2C]/15 bg-[#FAFBFD] text-[#101D2C]/80 hover:border-[#16697A]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Visit Type */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70">
                      Visit Category
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {VISIT_TYPES.map((type) => {
                        const active = visitType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setVisitType(type)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#16697A] bg-[#E8F3F5] text-[#16697A]"
                                : "border-[#101D2C]/15 bg-white text-[#101D2C]/70 hover:border-[#16697A]/50"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101D2C]/70"
                    >
                      Prescription Notes or Frame Preferences (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention current symptoms, existing lens prescription, or preferred frame style (e.g., rimless, tortoiseshell, metal)..."
                      className="mt-2 w-full rounded-xl border border-[#101D2C]/15 bg-[#FAFBFD] px-4 py-3 text-sm text-[#101D2C] placeholder:text-[#101D2C]/35 focus:border-[#16697A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101D2C] px-6 py-4 text-sm font-semibold text-[#FAFBFD] shadow-md transition-all hover:bg-[#16697A] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Appointment...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-[#C4933F]" />
                        Reserve Appointment · {formatXaf(activeService.feeXaf)}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
