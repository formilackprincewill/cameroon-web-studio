"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  Receipt,
  Search,
  XCircle,
} from "lucide-react";
import { SAMPLE_TRACKING_CODE, formatXaf } from "@/lib/menu";

interface TrackedRecord {
  reference_code: string;
  status: string;
  customer_name?: string;
  summary?: string;
  total_xaf?: number;
  scheduled_date?: string;
  scheduled_time?: string;
  created_at?: string;
}

const STATUS_STEPS = [
  { key: "pending", label: "Order Received", desc: "Logged at Malingo St" },
  {
    key: "confirmed",
    label: "On the Grill / Dispatch",
    desc: "Freshly cooking or with rider",
  },
  { key: "completed", label: "Delivered / Picked Up", desc: "Enjoy your meal!" },
];

export function OrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupOrder(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Enter your order code, e.g. ${SAMPLE_TRACKING_CODE}.`);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setRecord(null);
        setError(json.error || "Order code not found.");
        return;
      }
      setRecord(json.record);
    } catch {
      setRecord(null);
      setError("Could not reach the order tracker. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    lookupOrder(code);
  }

  const normalizedStatus = (record?.status || "pending").toLowerCase();
  const isCancelled = normalizedStatus === "cancelled";
  const currentStepIdx =
    normalizedStatus === "completed"
      ? 2
      : normalizedStatus === "confirmed"
        ? 1
        : 0;

  return (
    <section id="track" className="py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-[#1C1917] p-6 text-white shadow-2xl sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
              <ChefHat className="h-3.5 w-3.5 text-[#F59E0B]" />
              Live Kitchen Status
            </span>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Track Your Dolly Order
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-stone-400">
              Enter your <strong className="text-white">DFF-2026-XXXX</strong>{" "}
              code to check real-time preparation and Molyko rider status.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Enter code (e.g. ${SAMPLE_TRACKING_CODE})`}
                className="w-full rounded-full border border-stone-700 bg-stone-900 py-3.5 pl-11 pr-4 text-sm font-bold tracking-wide text-white placeholder:font-normal placeholder:text-stone-500 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer rounded-full bg-[#C81E1E] px-7 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-[#DC2626] disabled:opacity-50"
            >
              {loading ? "Checking..." : "Track Order"}
            </button>
          </form>

          <div className="mt-3 text-center">
            <button
              type="button"
              onClick={() => {
                setCode(SAMPLE_TRACKING_CODE);
                lookupOrder(SAMPLE_TRACKING_CODE);
              }}
              className="cursor-pointer text-xs font-semibold text-[#F59E0B] underline decoration-[#F59E0B]/40 underline-offset-4 hover:text-[#FDE68A]"
            >
              Try live sample code: {SAMPLE_TRACKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-xs font-semibold text-red-200">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-8 rounded-2xl border border-stone-700 bg-stone-900/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E]/20 text-[#F59E0B]">
                    <Receipt className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                      Order Reference
                    </p>
                    <p className="font-display text-xl font-black text-white">
                      {record.reference_code}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
                    isCancelled
                      ? "bg-red-500/20 text-red-300"
                      : normalizedStatus === "completed"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : normalizedStatus === "confirmed"
                          ? "bg-[#F59E0B]/20 text-[#FDE68A]"
                          : "bg-stone-700 text-stone-200"
                  }`}
                >
                  {record.status}
                </span>
              </div>

              {/* Status Stepper */}
              {isCancelled ? (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-red-500/10 p-3.5 text-xs font-semibold text-red-200">
                  <XCircle className="h-4 w-4 shrink-0" />
                  This order was cancelled. Call +237 6 78 14 06 82 if you need
                  assistance.
                </div>
              ) : (
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached = idx <= currentStepIdx;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border p-3.5 ${
                          reached
                            ? "border-[#F59E0B]/50 bg-[#F59E0B]/10"
                            : "border-stone-800 bg-stone-950/60 opacity-60"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {reached ? (
                            <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" />
                          ) : (
                            <Clock className="h-4 w-4 text-stone-500" />
                          )}
                          <span className="font-display text-xs font-bold text-white">
                            {step.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-stone-400">
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Details */}
              <div className="mt-5 grid gap-3 border-t border-stone-800 pt-4 text-xs sm:grid-cols-2">
                {record.customer_name && (
                  <div>
                    <span className="text-stone-400">Customer:</span>{" "}
                    <span className="font-bold text-white">
                      {record.customer_name}
                    </span>
                  </div>
                )}
                {typeof record.total_xaf === "number" && (
                  <div>
                    <span className="text-stone-400">Total Amount:</span>{" "}
                    <span className="font-bold text-[#F59E0B]">
                      {formatXaf(record.total_xaf)}
                    </span>
                  </div>
                )}
                {record.scheduled_date && (
                  <div>
                    <span className="text-stone-400">Scheduled:</span>{" "}
                    <span className="font-semibold text-stone-200">
                      {record.scheduled_date}
                      {record.scheduled_time
                        ? ` · ${record.scheduled_time}`
                        : ""}
                    </span>
                  </div>
                )}
                {record.summary && (
                  <div className="sm:col-span-2">
                    <span className="text-stone-400">Order Items:</span>{" "}
                    <span className="font-semibold text-stone-200">
                      {record.summary}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
