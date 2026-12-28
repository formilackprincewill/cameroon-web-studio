"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  record_kind?: string;
  created_at?: string;
}

function getStatusStyle(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900 border-emerald-200";
    case "in_progress":
      return "bg-sky-100 text-sky-900 border-sky-200";
    case "ready":
      return "bg-indigo-100 text-indigo-900 border-indigo-200";
    case "completed":
      return "bg-[#1E40AF] text-white border-[#1E40AF]";
    case "cancelled":
      return "bg-red-100 text-red-900 border-red-200";
    default:
      return "bg-amber-100 text-amber-900 border-amber-200";
  }
}

export function LiveLookup() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter your booking reference (e.g. ${SAMPLE_BOOKING_CODE}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await response.json();

      if (!response.ok || !payload.ok || !payload.record) {
        setError(
          payload.error ||
            `No reservation found for reference "${cleaned}".`
        );
        return;
      }

      setRecord(payload.record as LookupRecord);
    } catch {
      setError("Network error while checking your reservation. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleTrySample() {
    setCode(SAMPLE_BOOKING_CODE);
    void runLookup(SAMPLE_BOOKING_CODE);
  }

  return (
    <section
      id="lookup"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
            Live Reservation Status
          </p>
          <h2 className="mt-2 font-serif-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Check Your Sky Blue Booking
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            Enter your reservation code to view real-time confirmation status,
            check-in date, and stay summary directly from our Bokwai reception
            desk.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Enter reference code (e.g. ${SAMPLE_BOOKING_CODE})`}
              aria-label="Booking reference code"
              className="w-full rounded-full border border-slate-300 bg-[#F8FAFC] py-3.5 pl-11 pr-5 text-sm font-medium uppercase tracking-wide text-[#0F172A] placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E40AF] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#152D7A] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              "Track Reservation"
            )}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span>Want to see how live lookup works?</span>
          <button
            type="button"
            onClick={handleTrySample}
            className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-sky-50 px-3 py-1 font-semibold text-[#1E40AF] transition-colors hover:bg-sky-100"
          >
            <Sparkles className="h-3 w-3 text-[#C59B5F]" />
            Try Sample: {SAMPLE_BOOKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Reservation Reference
                </p>
                <p className="mt-1 font-serif-editorial text-2xl font-bold text-[#0F172A]">
                  {record.reference_code}
                </p>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-slate-600">
                    Guest:{" "}
                    <span className="font-semibold text-[#0F172A]">
                      {record.customer_name}
                    </span>
                  </p>
                )}
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${getStatusStyle(
                  record.status
                )}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {record.status.replace("_", " ")}
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="h-3.5 w-3.5 text-[#1E40AF]" />
                  Check-In Date
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {record.scheduled_date || "Confirmed with reception"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-[#1E40AF]" />
                  Arrival Time
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {record.scheduled_time || "14:00"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/70">
                <p className="text-xs text-slate-500">Total Stay Rate</p>
                <p className="mt-1 text-base font-bold text-[#1E40AF]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Direct Quote"}
                </p>
              </div>
            </div>

            {record.summary && (
              <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-slate-700 ring-1 ring-slate-200/70">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Stay Summary
                </p>
                <p className="mt-1 leading-relaxed">{record.summary}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
