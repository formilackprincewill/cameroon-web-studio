"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatXaf } from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "Preparing" },
  { key: "ready", label: "Ready" },
  { key: "completed", label: "Completed" },
];

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;

    setCode(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Booking reference not found.");
        return;
      }
      setRecord(data.record as TrackedRecord);
    } catch {
      setError("Could not reach the tracker right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    lookupCode(code);
  }

  const currentStepIdx = record
    ? STEPS.findIndex((s) => s.key === record.status)
    : -1;

  return (
    <section
      id="track"
      className="border-y border-[#1A3B2B]/10 bg-[#1A3B2B] py-20 text-[#FAF8F3]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F7E8D4]">
            Live Kitchen &amp; Event Status
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Track Your Garden Park Order or Event
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FAF8F3]/75">
            Enter your <span className="font-mono text-[#F7E8D4]">GPR-2026</span>{" "}
            reference code to check real-time preparation, table readiness, or
            catering confirmation.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A3B2B]/50" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter reference code (e.g. GPR-2026-2901)"
              className="w-full rounded-full bg-[#FAF8F3] py-3.5 pl-11 pr-5 text-sm font-medium text-[#1D1B18] placeholder:text-[#5C5851]/70 focus:outline-none focus:ring-2 focus:ring-[#C67A2E]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C67A2E] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-md transition-colors hover:bg-[#A5611E] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Track Status
          </button>
        </form>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#FAF8F3]/75">
          <span>Try live demo code:</span>
          <button
            type="button"
            onClick={() => lookupCode(DEMO_TRACKING_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F7E8D4]/30 bg-[#FAF8F3]/10 px-3.5 py-1 font-mono font-semibold text-[#F7E8D4] transition-colors hover:bg-[#C67A2E] hover:text-white"
          >
            <Sparkles className="h-3 w-3" />
            {DEMO_TRACKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-amber-300/30 bg-[#11281D] px-5 py-4 text-center text-sm text-[#F7E8D4]">
            {error}
          </div>
        )}

        {record && (
          <div className="mx-auto mt-8 max-w-2xl rounded-3xl bg-[#FAF8F3] p-6 text-[#1D1B18] shadow-xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1A3B2B]/10 pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1A3B2B] px-3 py-1 font-mono text-xs font-semibold text-[#FAF8F3]">
                    {record.reference_code}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F7E8D4] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#A5611E]">
                    {record.record_kind === "event" ? (
                      <Sparkles className="h-3 w-3" />
                    ) : (
                      <UtensilsCrossed className="h-3 w-3" />
                    )}
                    {record.record_kind || "order"}
                  </span>
                </div>
                {record.customer_name && (
                  <p className="font-display mt-2 text-xl font-semibold text-[#1A3B2B]">
                    {record.customer_name}
                  </p>
                )}
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-900">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {record.status.replace("_", " ")}
                </span>
                {typeof record.total_xaf === "number" && (
                  <p className="font-display mt-1.5 text-lg font-bold text-[#C67A2E]">
                    {formatXaf(record.total_xaf)}
                  </p>
                )}
              </div>
            </div>

            {record.status !== "cancelled" && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {STEPS.map((step, idx) => {
                  const active = idx <= Math.max(0, currentStepIdx);
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto h-2 rounded-full transition-colors ${
                          active ? "bg-[#C67A2E]" : "bg-[#1A3B2B]/15"
                        }`}
                      />
                      <p
                        className={`mt-2 text-[11px] font-semibold ${
                          active ? "text-[#1A3B2B]" : "text-[#5C5851]/60"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 space-y-2 rounded-2xl bg-white p-4 text-sm">
              {record.summary && (
                <p className="font-medium text-[#1D1B18]">{record.summary}</p>
              )}
              {(record.scheduled_date || record.scheduled_time) && (
                <p className="flex items-center gap-1.5 text-xs text-[#5C5851]">
                  <Clock className="h-3.5 w-3.5 text-[#C67A2E]" />
                  Scheduled: {record.scheduled_date || "Today"}{" "}
                  {record.scheduled_time ? `at ${record.scheduled_time}` : ""}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
