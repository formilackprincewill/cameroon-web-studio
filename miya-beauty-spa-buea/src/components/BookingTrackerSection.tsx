"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { BUSINESS_INFO, formatXaf } from "@/lib/catalog";
import type { AppointmentStatus, BookingLookupResult } from "@/lib/supabase";

interface BookingTrackerSectionProps {
  latestBookedCode?: string | null;
}

const STATUS_META: Record<
  AppointmentStatus,
  { label: string; description: string; badgeClass: string; step: number }
> = {
  pending: {
    label: "Pending Reception Confirmation",
    description:
      "We have logged your booking request. Our Molyko front desk will confirm your therapist and suite shortly.",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
    step: 1,
  },
  confirmed: {
    label: "Confirmed & Scheduled",
    description:
      "Your spa suite and specialist are reserved. Please arrive 10 minutes ahead of your appointment time.",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    step: 2,
  },
  completed: {
    label: "Session Completed",
    description:
      "Thank you for visiting Miya Beauty Salon & Spa. We hope you left feeling restored and radiant.",
    badgeClass: "bg-[#E8EEEA] text-[#334239] border-[#5C6E63]/30",
    step: 3,
  },
  cancelled: {
    label: "Cancelled",
    description:
      "This appointment has been cancelled. Message our reception on WhatsApp anytime to rebook.",
    badgeClass: "bg-rose-100 text-rose-900 border-rose-200",
    step: 0,
  },
};

export default function BookingTrackerSection({
  latestBookedCode,
}: BookingTrackerSectionProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingLookupResult | null>(null);

  useEffect(() => {
    if (latestBookedCode) {
      setCode(latestBookedCode);
    }
  }, [latestBookedCode]);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) {
      setError("Please enter your booking reference code (e.g. MIYA-2026-101).");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `/api/appointments/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();

      if (!response.ok || !data.found) {
        setError(
          data.error ||
            `No appointment was found for "${trimmed}". Please verify your code.`
        );
        return;
      }

      setResult(data.booking as BookingLookupResult);
    } catch {
      setError("Unable to reach the booking lookup service right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusInfo = result ? STATUS_META[result.status] ?? STATUS_META.pending : null;

  return (
    <section id="track" className="scroll-mt-24 bg-[#FAF7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#1F1916]/10 bg-[#F2ECE3]/80 p-7 shadow-sm sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A97452]">
              Live Appointment Status
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#1F1916] sm:text-4xl">
              Track Your Booking
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#4E433C]">
              Already reserved a session? Enter your Miya booking code to check
              real-time confirmation status from our reception desk.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#786A61]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter code (e.g. MIYA-2026-101)"
                aria-label="Booking Reference Code"
                className="w-full rounded-full border border-[#1F1916]/15 bg-white py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-[#1F1916] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1916] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A97452] disabled:opacity-60"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </form>

          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => {
                const sample = latestBookedCode || "MIYA-2026-101";
                setCode(sample);
                void lookupCode(sample);
              }}
              className="text-xs font-medium text-[#786A61] underline decoration-[#A97452]/50 underline-offset-4 transition-colors hover:text-[#1F1916]"
            >
              {latestBookedCode
                ? `Check your new booking (${latestBookedCode})`
                : "Try sample booking code: MIYA-2026-101"}
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mx-auto mt-6 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-center text-sm text-rose-900"
            >
              {error}
            </div>
          )}

          {result && statusInfo && (
            <div className="animate-fade-in-up mx-auto mt-8 max-w-2xl rounded-2xl border border-[#1F1916]/10 bg-[#FAF7F2] p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1F1916]/10 pb-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#786A61]">
                    {result.booking_code}
                  </span>
                  <h3 className="mt-0.5 font-editorial text-2xl font-semibold text-[#1F1916]">
                    {result.service_name}
                  </h3>
                  <p className="text-xs text-[#786A61]">
                    Booked for{" "}
                    <span className="font-semibold text-[#1F1916]">
                      {result.customer_name}
                    </span>{" "}
                    · {result.service_category}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusInfo.badgeClass}`}
                >
                  {result.status === "cancelled" ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {statusInfo.label}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4E433C]">
                {statusInfo.description}
              </p>

              {/* Progress Steps (for active bookings) */}
              {result.status !== "cancelled" && (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { step: 1, label: "Requested" },
                    { step: 2, label: "Confirmed" },
                    { step: 3, label: "Completed" },
                  ].map((item) => {
                    const reached = statusInfo.step >= item.step;
                    return (
                      <div key={item.step} className="text-center">
                        <div
                          className={`h-1.5 rounded-full ${
                            reached ? "bg-[#5C6E63]" : "bg-[#E4DAD0]"
                          }`}
                        />
                        <span
                          className={`mt-1.5 block text-[11px] font-semibold uppercase tracking-wider ${
                            reached ? "text-[#1F1916]" : "text-[#9A8D84]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#F2ECE3]/75 px-4 py-3.5 text-xs text-[#4E433C]">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1916]">
                    <Calendar className="h-3.5 w-3.5 text-[#A97452]" />
                    {result.preferred_date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1916]">
                    <Clock className="h-3.5 w-3.5 text-[#A97452]" />
                    {result.preferred_time}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#A97452]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {formatXaf(result.price_xaf)}
                  </span>
                </div>

                <a
                  href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
                    `Hello Miya Beauty Salon & Spa, I am inquiring about my booking ${result.booking_code} (${result.service_name} on ${result.preferred_date}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#256D4F] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Message Reception
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
