"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Receipt,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { SAMPLE_TRACKING_CODE, formatXaf } from "@/lib/menu";

interface TrackedRecord {
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  summary: string;
  created_at?: string;
}

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Preparing / Confirmed" },
  { key: "completed", label: "Ready / Completed" },
];

export default function OrderTracker({
  initialCode,
}: {
  initialCode?: string;
}) {
  const [code, setCode] = useState(initialCode || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      void lookupCode(initialCode);
    }
  }, [initialCode]);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) {
      setError("Please enter your TFC reference code.");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not find that reference code.");
      } else {
        setRecord(data.record);
      }
    } catch {
      setError("Network error while checking your order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const currentStepIndex = record
    ? record.status === "completed"
      ? 2
      : record.status === "confirmed"
        ? 1
        : record.status === "pending"
          ? 0
          : -1
    : -1;

  return (
    <section
      id="track"
      className="border-y border-stone-200 bg-[#FAF5E8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#B91C1C]">
            <Receipt className="h-3.5 w-3.5" />
            Live Order &amp; Table Tracker
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
            Check Your TFC Order or Table Status
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-stone-600 sm:text-base">
            Enter your booking code to see live kitchen preparation or table
            confirmation from our Pa Mbunda Junction counter.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter code (e.g. ${SAMPLE_TRACKING_CODE})`}
              className="w-full rounded-2xl border border-stone-300 bg-white py-3.5 pl-12 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-[#18181B] shadow-sm outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#18181B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#B91C1C] disabled:opacity-60"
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

        {/* Quick Sample Chip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-stone-600">
          <span>Try live sample order:</span>
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_TRACKING_CODE);
              void lookupCode(SAMPLE_TRACKING_CODE);
            }}
            className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/60 bg-[#FEF3C7] px-3 py-1 font-mono font-bold text-[#92400E] transition hover:bg-[#F59E0B] hover:text-[#18181B]"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_TRACKING_CODE}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-800">
            {error}
          </div>
        )}

        {/* Result Card */}
        {record && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 bg-[#18181B] px-6 py-5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                  Reference Code
                </p>
                <p className="font-mono text-xl font-bold text-[#F59E0B]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  record.status === "completed"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : record.status === "confirmed"
                      ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                      : record.status === "cancelled"
                        ? "bg-red-500/20 text-red-300"
                        : "bg-white/15 text-white"
                }`}
              >
                {record.status === "cancelled" ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : record.status === "completed" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {record.status}
              </span>
            </div>

            <div className="p-6">
              {/* Progress Stepper */}
              {record.status !== "cancelled" && (
                <div className="mb-6 grid grid-cols-3 gap-2">
                  {STATUS_STEPS.map((step, idx) => {
                    const active = idx <= currentStepIndex;
                    return (
                      <div key={step.key} className="space-y-2">
                        <div
                          className={`h-2 rounded-full transition-colors ${
                            active ? "bg-[#B91C1C]" : "bg-stone-200"
                          }`}
                        />
                        <p
                          className={`text-xs font-bold ${
                            active ? "text-[#18181B]" : "text-stone-400"
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#FFFDF7] p-4 ring-1 ring-stone-200/80">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Guest Name
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#18181B]">
                    {record.customer_name}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFFDF7] p-4 ring-1 ring-stone-200/80">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Scheduled For
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#18181B]">
                    {record.scheduled_date} at {record.scheduled_time}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-[#FFFDF7] p-4 ring-1 ring-stone-200/80">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Order / Reservation Summary
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-stone-800">
                  {record.summary}
                </p>
                {record.total_xaf > 0 && (
                  <p className="mt-3 font-display text-lg font-extrabold text-[#B91C1C]">
                    Total: {formatXaf(record.total_xaf)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
