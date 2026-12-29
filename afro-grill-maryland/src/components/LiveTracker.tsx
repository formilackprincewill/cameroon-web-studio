"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatUsd } from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
}

const STAGES = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "On the Grill / Prep" },
  { key: "ready", label: "Ready / Complete" },
];

function getStageIndex(status: string): number {
  const s = status.toLowerCase();
  if (s === "completed" || s === "ready") return 3;
  if (s === "in_progress") return 2;
  if (s === "confirmed") return 1;
  if (s === "cancelled") return -1;
  return 0;
}

export default function LiveTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok || !json.record) {
        setErrorMsg(
          json.error || `No order found for code "${cleaned}".`
        );
        return;
      }
      setRecord(json.record);
    } catch {
      setErrorMsg("Unable to connect to the live tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    lookupCode(code);
  }

  const stageIdx = record ? getStageIndex(record.status) : 0;

  return (
    <section
      id="tracker"
      className="border-y border-[#D99B38]/15 bg-[#120E0C] py-16 text-[#FAF7F2] sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D99B38]/35 bg-[#1C1512] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#D99B38]">
            <Flame className="h-3.5 w-3.5 text-[#C85A28]" />
            Real-Time Kitchen Status
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
            Track Your Order or Catering Booking
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FAF7F2]/70">
            Enter your <span className="font-semibold text-[#D99B38]">AFG-2026-XXXX</span>{" "}
            reference code to check live preparation status directly from our
            Laurel kitchen.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FAF7F2]/40" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Enter code (e.g. ${DEMO_TRACKING_CODE})`}
              className="w-full rounded-full border border-[#FAF7F2]/20 bg-[#1C1512] py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-[#FAF7F2] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#FAF7F2]/40 focus:border-[#D99B38] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C85A28] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A5451B] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Check Status"
            )}
          </button>
        </form>

        {/* Demo Code Pill */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => lookupCode(DEMO_TRACKING_CODE)}
            className="inline-flex items-center gap-1.5 text-xs text-[#D99B38]/90 transition-colors hover:text-[#D99B38] hover:underline"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Try live demo code: <strong className="font-mono">{DEMO_TRACKING_CODE}</strong>
          </button>
        </div>

        {/* Error */}
        {errorMsg && (
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-400/30 bg-red-950/40 px-5 py-4 text-center text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        {/* Result Card */}
        {record && (
          <div className="mt-8 rounded-3xl border border-[#D99B38]/30 bg-[#1C1512] p-6 shadow-xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#FAF7F2]/10 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D99B38]">
                  {record.record_kind === "event"
                    ? "DMV Event Catering"
                    : "Laurel Kitchen Order"}
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF7F2]">
                  {record.reference_code}
                </h3>
                {record.customer_name && (
                  <p className="mt-0.5 text-xs text-[#FAF7F2]/65">
                    Guest: {record.customer_name}
                  </p>
                )}
              </div>

              <div className="text-left sm:text-right">
                <span className="inline-block rounded-full border border-[#D99B38]/40 bg-[#D99B38]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#D99B38]">
                  {record.status.replace("_", " ")}
                </span>
                {typeof record.total_xaf === "number" && (
                  <p className="font-editorial mt-2 text-2xl font-bold text-[#FAF7F2]">
                    {formatUsd(record.total_xaf)}
                  </p>
                )}
              </div>
            </div>

            {record.summary && (
              <p className="mt-4 text-sm text-[#FAF7F2]/85">{record.summary}</p>
            )}

            {(record.scheduled_date || record.scheduled_time) && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#FAF7F2]/60">
                <Clock className="h-3.5 w-3.5 text-[#D99B38]" />
                Scheduled: {record.scheduled_date || "TBD"}{" "}
                {record.scheduled_time ? `at ${record.scheduled_time}` : ""}
              </p>
            )}

            {/* Progress Bar */}
            {stageIdx === -1 ? (
              <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-400/25 bg-red-950/30 p-4 text-xs text-red-200">
                <XCircle className="h-4 w-4 shrink-0" />
                This order or booking has been cancelled. Please call +1 (240)
                543-4765 if you need assistance.
              </div>
            ) : (
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STAGES.map((stage, idx) => {
                  const done = idx <= stageIdx;
                  return (
                    <div
                      key={stage.key}
                      className={`rounded-xl border p-3.5 transition-all ${
                        done
                          ? "border-[#D99B38]/50 bg-[#D99B38]/12 text-[#FAF7F2]"
                          : "border-[#FAF7F2]/10 bg-[#120E0C]/60 text-[#FAF7F2]/40"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            done ? "text-[#D99B38]" : "text-[#FAF7F2]/25"
                          }`}
                        />
                        <span className="text-xs font-semibold">
                          {stage.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
