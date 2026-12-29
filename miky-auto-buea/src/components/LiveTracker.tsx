"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatXaf } from "@/lib/inventory";

interface TrackedRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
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
  { key: "in_progress", label: "Inspecting / Sourcing" },
  { key: "ready", label: "Ready for Pickup" },
  { key: "completed", label: "Delivered" },
];

function getStepIndex(status?: string): number {
  const s = (status || "pending").toLowerCase();
  const idx = STEPS.findIndex((step) => step.key === s);
  return idx >= 0 ? idx : 0;
}

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your Miky Auto booking reference code.");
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
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "No booking found with that reference code.");
        return;
      }
      setRecord(data.record as TrackedRecord);
    } catch {
      setError("Network error while checking your booking status.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    lookupCode(code);
  }

  function handleTryDemo() {
    setCode(DEMO_TRACKING_CODE);
    lookupCode(DEMO_TRACKING_CODE);
  }

  const activeStep = getStepIndex(record?.status);
  const isCancelled = record?.status?.toLowerCase() === "cancelled";

  return (
    <section
      id="tracker"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706]">
            <Sparkles className="h-3.5 w-3.5" />
            Live Appointment &amp; Pre-Order Status
          </div>
          <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-[#0C1118] sm:text-4xl">
            Track Your Miky Auto Booking
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Enter your reference code to check real-time confirmation, showroom
            prep, or Douala Port clearance milestones.
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter reference code (e.g. ${DEMO_TRACKING_CODE})`}
              className="w-full rounded-2xl border border-slate-300 bg-[#F8FAFC] py-3.5 pl-12 pr-4 font-display text-sm font-bold tracking-wider text-[#0C1118] uppercase focus:border-[#DC2626] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0C1118] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#DC2626] disabled:opacity-60"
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

        {/* Demo Quick Trigger */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span>Want to test live tracking?</span>
          <button
            type="button"
            onClick={handleTryDemo}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-display font-bold text-[#DC2626] transition hover:border-[#DC2626]/40 hover:bg-red-50"
          >
            Try Sample Code: {DEMO_TRACKING_CODE}
          </button>
        </div>

        {/* Error Box */}
        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#DC2626]" />
            <span>{error}</span>
          </div>
        )}

        {/* Result Card */}
        {record && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#0C1118] px-6 py-5 text-white">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Reference Code
                </div>
                <div className="font-editorial mt-0.5 text-xl font-extrabold tracking-wide text-white">
                  {record.reference_code || code}
                </div>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  isCancelled
                    ? "bg-red-500/20 text-red-200"
                    : "bg-[#D97706] text-white"
                }`}
              >
                {(record.status || "pending").replace("_", " ")}
              </span>
            </div>

            <div className="p-6">
              {/* Stepper */}
              {!isCancelled && (
                <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {STEPS.map((step, idx) => {
                    const completed = idx <= activeStep;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border p-3 text-center transition ${
                          completed
                            ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                            : "border-slate-200 bg-white text-slate-400"
                        }`}
                      >
                        <CheckCircle2
                          className={`mx-auto h-4 w-4 ${
                            completed ? "text-emerald-600" : "text-slate-300"
                          }`}
                        />
                        <div className="mt-1.5 text-[11px] font-bold">
                          {step.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-xs font-semibold text-slate-400">
                    Vehicle / Request Summary
                  </dt>
                  <dd className="mt-1 font-bold text-[#0C1118]">
                    {record.summary || "Showroom Inspection Appointment"}
                  </dd>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-xs font-semibold text-slate-400">
                    Client Name
                  </dt>
                  <dd className="mt-1 font-bold text-[#0C1118]">
                    {record.customer_name || "Valued Client"}
                  </dd>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#DC2626]" />
                    Scheduled Slot
                  </dt>
                  <dd className="mt-1 flex items-center gap-2 font-bold text-[#0C1118]">
                    <span>{record.scheduled_date || "Confirmed via Desk"}</span>
                    {record.scheduled_time && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <Clock className="h-3 w-3" />
                        {record.scheduled_time}
                      </span>
                    )}
                  </dd>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <dt className="text-xs font-semibold text-slate-400">
                    Vehicle Value / Budget
                  </dt>
                  <dd className="font-editorial mt-1 text-lg font-extrabold text-[#0C1118]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Confirmed at Showroom"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
