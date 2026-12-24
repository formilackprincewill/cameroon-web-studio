"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  User,
  XCircle,
} from "lucide-react";
import { BUSINESS_INFO, formatTimeDisplay, formatXaf } from "@/lib/catalog";
import type { StudioRecord } from "@/lib/types";

const STATUS_STEPS = [
  { key: "pending", label: "Requested" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "In Chair" },
  { key: "completed", label: "Completed" },
] as const;

function getStepIndex(status: string): number {
  if (status === "pending") return 0;
  if (status === "confirmed") return 1;
  if (status === "in_progress" || status === "checked_in") return 2;
  if (status === "completed" || status === "delivered") return 3;
  return -1;
}

export default function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) {
      setError(`Please enter your booking code (e.g. ${BUSINESS_INFO.sampleBookingCode}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const data = await res.json();

      if (!res.ok || !data.found || !data.record) {
        setError(data.error || "Booking code not found.");
        return;
      }

      setRecord(data.record as StudioRecord);
    } catch {
      setError("Network error while checking your appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  function handleSampleChip() {
    setCode(BUSINESS_INFO.sampleBookingCode);
    void lookupCode(BUSINESS_INFO.sampleBookingCode);
  }

  const stepIndex = record ? getStepIndex(record.status) : -1;
  const isCancelled = record?.status === "cancelled";

  return (
    <section
      id="track"
      className="border-y border-[#EEDFD7] bg-[#F3EAE3]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B87A56]">
            Live Appointment Tracker
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716] sm:text-5xl">
            Check Your Chair Status Anytime
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6B5B56] sm:text-base">
            Enter your <span className="font-semibold text-[#1E1716]">BBL-2026-XXXX</span>{" "}
            confirmation code to verify your scheduled time, total in XAF, and live reception
            status.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-3xl border border-[#EEDFD7] bg-white p-4 shadow-sm sm:flex-row sm:p-3"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B87A56]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter code e.g. ${BUSINESS_INFO.sampleBookingCode}`}
              aria-label="Booking confirmation code"
              className="w-full rounded-2xl border border-transparent bg-[#FAF6F2] py-3.5 pl-11 pr-4 text-sm font-semibold uppercase tracking-wider text-[#1E1716] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#6B5B56]/70 focus:border-[#B87A56] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1E1716] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F2] transition hover:bg-[#B87A56] disabled:opacity-60"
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

        {/* Sample Chip */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6B5B56]">
          <span>Try live sample booking:</span>
          <button
            type="button"
            onClick={handleSampleChip}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B87A56]/35 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[#1E1716] transition hover:border-[#B87A56] hover:bg-[#EEDFD7]/40"
          >
            <Sparkles className="h-3 w-3 text-[#B87A56]" />
            {BUSINESS_INFO.sampleBookingCode}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/80 px-5 py-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Result Card */}
        {record && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#EEDFD7] bg-white shadow-lg shadow-[#1E1716]/5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EEDFD7] bg-[#1E1716] px-6 py-5 text-[#FAF6F2]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#EEDFD7]">
                  Booking Reference
                </p>
                <p className="mt-1 font-mono text-xl font-bold tracking-wider">
                  {record.booking_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                  isCancelled
                    ? "bg-red-500/20 text-red-200"
                    : "bg-[#B87A56] text-[#FAF6F2]"
                }`}
              >
                {isCancelled ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {record.status.replace("_", " ")}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B5B56]">Guest</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#1E1716]">
                    <User className="h-3.5 w-3.5 text-[#B87A56]" />
                    {record.customer_name}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B5B56]">Service</p>
                  <p className="mt-1 text-sm font-semibold text-[#1E1716]">
                    {record.selection_title}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B5B56]">
                    Date &amp; Time
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#1E1716]">
                    <Calendar className="h-3.5 w-3.5 text-[#B87A56]" />
                    {record.scheduled_date}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6B5B56]">
                    <Clock className="h-3 w-3 text-[#B87A56]" />
                    {formatTimeDisplay(record.scheduled_time)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#6B5B56]">
                    Estimated Total
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold text-[#B87A56]">
                    {formatXaf(record.total_xaf)}
                  </p>
                </div>
              </div>

              {!isCancelled && (
                <div className="mt-8 border-t border-[#EEDFD7] pt-6">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {STATUS_STEPS.map((step, idx) => {
                      const active = stepIndex >= idx;
                      return (
                        <div
                          key={step.key}
                          className={`rounded-2xl border px-3.5 py-3 text-center transition ${
                            active
                              ? "border-[#B87A56] bg-[#FAF6F2] text-[#1E1716]"
                              : "border-[#EEDFD7] bg-white text-[#6B5B56]/60"
                          }`}
                        >
                          <div
                            className={`mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                              active
                                ? "bg-[#B87A56] text-white"
                                : "bg-[#EEDFD7] text-[#6B5B56]"
                            }`}
                          >
                            {idx + 1}
                          </div>
                          <p className="text-xs font-semibold">{step.label}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
