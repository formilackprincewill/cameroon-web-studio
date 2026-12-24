"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Search,
  Tag,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  buildWhatsAppLink,
  formatXaf,
} from "@/lib/business";
import type { StudioRecordItem } from "@/lib/types";

interface RequestTrackerProps {
  externalCode?: string | null;
}

const STATUS_META: Record<
  string,
  { label: string; stepIndex: number; badgeClass: string }
> = {
  pending: {
    label: "Pending Review",
    stepIndex: 0,
    badgeClass: "bg-[#F6ECDB] text-[#8A5A10] border-[#C99038]/40",
  },
  confirmed: {
    label: "Confirmed",
    stepIndex: 1,
    badgeClass: "bg-[#E8F3EE] text-[#0E6245] border-[#0E6245]/30",
  },
  in_progress: {
    label: "In Progress",
    stepIndex: 2,
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  completed: {
    label: "Completed",
    stepIndex: 3,
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  cancelled: {
    label: "Cancelled",
    stepIndex: -1,
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
};

const STEPS = ["Pending", "Confirmed", "In Progress", "Completed"];

export function RequestTracker({ externalCode }: RequestTrackerProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StudioRecordItem | null>(null);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) {
      setError("Enter a booking code such as GLE-2026-1701.");
      return;
    }

    setCode(trimmed);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();

      if (!res.ok || !data.ok || !data.record) {
        setError(
          data.error ||
            `No booking record found for ${trimmed}. Please verify your code.`
        );
        return;
      }

      setResult(data.record as StudioRecordItem);
    } catch {
      setError("Unable to reach the tracking server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (externalCode) {
      setCode(externalCode);
    }
  }, [externalCode]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusKey = (result?.status || "pending").toLowerCase();
  const statusInfo = STATUS_META[statusKey] ?? STATUS_META.pending;

  return (
    <section
      id="track"
      className="emerald-grid-pattern relative scroll-mt-24 border-b border-[#0E6245]/30 bg-[#0F241D] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C99038]/40 bg-[#C99038]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
            Live Request Tracker
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Track Your Viewing, Rental, Event or Cleaning Status
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#E8F3EE]/75 sm:text-base">
            Enter your official{" "}
            <span className="font-mono font-semibold text-white">
              GLE-2026-XXXX
            </span>{" "}
            booking code to check live dispatch confirmation from our Buea Road
            operations desk.
          </p>
        </div>

        {/* Search Bar + Demo Chips */}
        <div className="mx-auto mt-8 max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2.5 backdrop-blur-md sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#E8F3EE]/60" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter booking code (e.g. GLE-2026-1701)"
                aria-label="Booking tracking code"
                className="w-full rounded-xl bg-white px-10 py-3 font-mono text-sm font-semibold text-[#0F241D] placeholder:font-sans placeholder:font-normal placeholder:text-[#0F241D]/45 focus:outline-none focus:ring-2 focus:ring-[#C99038]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C99038] px-6 py-3 text-sm font-bold text-[#0F241D] transition hover:bg-[#d79f46] disabled:opacity-65"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                "Track Status"
              )}
            </button>
          </form>

          {/* Quick-Try Demo Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#E8F3EE]/80">
            <span>Try live demo codes:</span>
            {BUSINESS_PROFILE.demoCodes.map((demoCode) => (
              <button
                key={demoCode}
                type="button"
                onClick={() => void lookupCode(demoCode)}
                className="rounded-full border border-[#C99038]/50 bg-[#0E6245]/60 px-3.5 py-1 font-mono text-xs font-semibold text-white transition hover:border-[#C99038] hover:bg-[#0E6245]"
              >
                {demoCode}
              </button>
            ))}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="mx-auto mt-6 max-w-2xl rounded-2xl border border-red-400/35 bg-red-950/60 px-5 py-4 text-center text-sm text-red-100"
          >
            {error}
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-white/15 bg-white p-6 text-[#0F241D] shadow-2xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E8F3EE] pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-lg font-bold text-[#0E6245]">
                    {result.booking_code}
                  </span>
                  {result.metadata?.division && (
                    <span className="rounded-full bg-[#E8F3EE] px-2.5 py-0.5 text-xs font-semibold text-[#0E6245]">
                      {result.metadata.division}
                    </span>
                  )}
                </div>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#0F241D]">
                  {result.selection_title}
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 self-start rounded-full border px-3.5 py-1.5 text-xs font-bold sm:self-center ${statusInfo.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusInfo.label}
              </span>
            </div>

            {/* 4-Step Progress Bar */}
            {statusInfo.stepIndex >= 0 && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STEPS.map((step, idx) => {
                  const done = idx <= statusInfo.stepIndex;
                  return (
                    <div key={step} className="space-y-1.5">
                      <div
                        className={`h-2 rounded-full transition ${
                          done ? "bg-[#0E6245]" : "bg-[#E8F3EE]"
                        }`}
                      />
                      <div
                        className={`text-[11px] font-semibold ${
                          done ? "text-[#0E6245]" : "text-[#0F241D]/40"
                        }`}
                      >
                        {step}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid gap-4 rounded-2xl bg-[#F7F9F8] p-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#0F241D]/55">
                  <Calendar className="h-3.5 w-3.5 text-[#0E6245]" />
                  Scheduled Date
                </dt>
                <dd className="mt-1 font-semibold text-[#0F241D]">
                  {result.scheduled_date || "To be confirmed"}
                  {result.end_date ? ` → ${result.end_date}` : ""}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#0F241D]/55">
                  <Clock className="h-3.5 w-3.5 text-[#0E6245]" />
                  Time / Type
                </dt>
                <dd className="mt-1 font-semibold capitalize text-[#0F241D]">
                  {result.scheduled_time || "Flexible"} · {result.record_kind}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#0F241D]/55">
                  <Tag className="h-3.5 w-3.5 text-[#C99038]" />
                  Estimated Total
                </dt>
                <dd className="mt-1 font-bold text-[#0E6245]">
                  {formatXaf(result.total_xaf)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-xs text-[#0F241D]/65">
                Client:{" "}
                <span className="font-semibold text-[#0F241D]">
                  {result.customer_name}
                </span>
              </p>
              <a
                href={buildWhatsAppLink(
                  `Hello Green Light Enterprise, I am following up on my booking code ${result.booking_code} (${result.selection_title}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0E6245] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0A4D36]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Message Coordinator on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
