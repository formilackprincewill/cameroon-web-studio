"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  PackageCheck,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { SAMPLE_TRACKING_CODE, formatXaf } from "@/lib/catalog";

interface TrackedOrder {
  reference_code: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_STEPS = [
  { key: "pending", label: "Order Logged", icon: Clock },
  { key: "confirmed", label: "Packed & Dispatched", icon: Truck },
  { key: "completed", label: "Delivered / Picked Up", icon: PackageCheck },
];

export default function OrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedOrder | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter a tracking code such as ${SAMPLE_TRACKING_CODE}.`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Order reference not found.");
        return;
      }
      setRecord(payload.record);
    } catch {
      setError("Could not reach the tracking service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runLookup(code);
  }

  const normalizedStatus = (record?.status || "pending").toLowerCase();
  const activeStepIndex =
    normalizedStatus === "completed"
      ? 2
      : normalizedStatus === "confirmed"
        ? 1
        : 0;

  return (
    <section
      id="tracker"
      className="border-y border-[#E5DEC9] bg-[#1B4332] py-20 text-[#FAF8F3] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
            Real-Time Dispatch Visibility
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF8F3] sm:text-4xl">
            Live Order Status Tracker
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#E6F0EB]/85 sm:text-base">
            Enter your Kumba Foods reference code to verify packing, regional
            transit, or family delivery completion.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter reference code (e.g. ${SAMPLE_TRACKING_CODE})`}
              className="w-full rounded-xl border border-transparent bg-[#FAF8F3] py-3.5 pl-11 pr-4 font-mono text-sm font-semibold text-[#1C1917] outline-none placeholder:font-sans placeholder:font-normal placeholder:text-[#78716C] focus:border-[#F59E0B]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B45309] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              "Track Order"
            )}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#E6F0EB]/80">
          <span>Want to see how it works?</span>
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_TRACKING_CODE);
              runLookup(SAMPLE_TRACKING_CODE);
            }}
            className="rounded-md border border-[#F59E0B]/40 bg-[#102A1F]/70 px-2.5 py-1 font-mono font-semibold text-[#FEF3C7] transition-colors hover:bg-[#102A1F]"
          >
            Try {SAMPLE_TRACKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3.5 text-sm text-red-100">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-300" />
            <span>{error}</span>
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-2xl border border-[#E5DEC9] bg-[#FAF8F3] p-6 text-[#1C1917] shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5DEC9] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  Order Reference
                </p>
                <p className="font-mono text-xl font-bold text-[#1B4332]">
                  {record.reference_code}
                </p>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-[#44403C]">
                    Customer:{" "}
                    <span className="font-semibold text-[#1C1917]">
                      {record.customer_name}
                    </span>
                  </p>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  normalizedStatus === "completed"
                    ? "bg-[#E6F0EB] text-[#1B4332]"
                    : normalizedStatus === "confirmed"
                      ? "bg-[#FEF3C7] text-[#B45309]"
                      : normalizedStatus === "cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-[#F1ECE1] text-[#44403C]"
                }`}
              >
                {normalizedStatus === "cancelled" ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {record.status}
              </span>
            </div>

            {normalizedStatus !== "cancelled" && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {STATUS_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const reached = index <= activeStepIndex;
                  return (
                    <div
                      key={step.key}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 ${
                        reached
                          ? "border-[#1B4332]/30 bg-[#F2F7F4] text-[#1B4332]"
                          : "border-[#E5DEC9] bg-white text-[#78716C]"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          reached
                            ? "bg-[#1B4332] text-[#F59E0B]"
                            : "bg-[#F1ECE1] text-[#78716C]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-semibold">{step.label}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid gap-4 rounded-xl bg-white p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                  Order Summary
                </p>
                <p className="mt-1 font-medium text-[#1C1917]">
                  {record.summary || "Agro-food provisions order"}
                </p>
              </div>
              <div className="space-y-1.5 sm:text-right">
                {record.scheduled_date && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#44403C] sm:justify-end">
                    <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                    {record.scheduled_date}
                    {record.scheduled_time ? ` · ${record.scheduled_time}` : ""}
                  </p>
                )}
                {typeof record.total_xaf === "number" && (
                  <p className="text-lg font-bold text-[#1B4332]">
                    {formatXaf(record.total_xaf)}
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
