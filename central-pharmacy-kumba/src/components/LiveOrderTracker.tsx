"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  PackageCheck,
  Search,
  Sparkles,
  XCircle,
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
  { key: "confirmed", label: "Pharmacist Verified" },
  { key: "ready", label: "Ready for Pickup" },
  { key: "completed", label: "Dispensed" },
];

function getStepIndex(status: string): number {
  const normalized = status.toLowerCase();
  if (normalized === "completed") return 3;
  if (normalized === "ready") return 2;
  if (normalized === "confirmed") return 1;
  return 0;
}

export function LiveOrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter a reference code such as ${DEMO_TRACKING_CODE}.`);
      return;
    }

    setCode(cleaned);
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
        setError(data.error || "Reference code not found.");
        return;
      }
      setRecord(data.record as TrackedRecord);
    } catch {
      setError("Unable to reach the tracking server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const isCancelled = record?.status?.toLowerCase() === "cancelled";
  const activeStep = record ? getStepIndex(record.status) : 0;

  return (
    <section
      id="tracker"
      className="border-y border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B4F6C]">
            Real-Time Dispensing Status
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Live Prescription &amp; Refill Status Tracker
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-slate-600">
            Enter your <span className="font-mono font-semibold">CPK-2026</span>{" "}
            reference code to check whether your refill is being verified or
            ready for express counter pickup at BP 215.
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
              placeholder={`Enter reference code (e.g. ${DEMO_TRACKING_CODE})`}
              aria-label="Prescription or order reference code"
              className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3.5 pl-11 pr-4 font-mono text-sm uppercase text-[#0F172A] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#07384E] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? "Checking..." : "Track Status"}
          </button>
        </form>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
          <span>Try live sample code:</span>
          <button
            type="button"
            onClick={() => void lookupCode(DEMO_TRACKING_CODE)}
            className="inline-flex items-center gap-1 rounded-full border border-[#0B4F6C]/25 bg-[#0B4F6C]/5 px-3 py-1 font-mono font-semibold text-[#0B4F6C] hover:bg-[#0B4F6C]/10 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3 w-3" />
            {DEMO_TRACKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-center text-sm text-rose-700">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Reference Code
                </p>
                <p className="font-mono text-xl font-bold text-[#0B4F6C]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide ${
                  isCancelled
                    ? "bg-rose-100 text-rose-700"
                    : record.status.toLowerCase() === "ready" ||
                        record.status.toLowerCase() === "completed"
                      ? "bg-emerald-100 text-[#15803D]"
                      : "bg-[#0B4F6C]/10 text-[#0B4F6C]"
                }`}
              >
                {isCancelled ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : record.status.toLowerCase() === "ready" ||
                  record.status.toLowerCase() === "completed" ? (
                  <PackageCheck className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {record.status}
              </span>
            </div>

            {!isCancelled && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STEPS.map((step, idx) => {
                  const done = idx <= activeStep;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-xl border p-3 text-center ${
                        done
                          ? "border-emerald-300 bg-emerald-50/80 text-[#15803D]"
                          : "border-slate-200 bg-white text-slate-400"
                      }`}
                    >
                      <CheckCircle2
                        className={`mx-auto h-4 w-4 ${
                          done ? "text-[#15803D]" : "text-slate-300"
                        }`}
                      />
                      <span className="mt-1.5 block text-xs font-semibold">
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
              <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                <dt className="text-xs text-slate-500">Patient / Contact</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {record.customer_name || "Valued Patient"}
                </dd>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                <dt className="text-xs text-slate-500">Scheduled Pickup</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {record.scheduled_date || "—"}{" "}
                  {record.scheduled_time ? `· ${record.scheduled_time}` : ""}
                </dd>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-slate-200/80">
                <dt className="text-xs text-slate-500">Guide Total</dt>
                <dd className="mt-0.5 font-bold text-[#0B4F6C]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Confirmed at counter"}
                </dd>
              </div>
            </dl>

            {record.summary && (
              <div className="mt-4 rounded-xl bg-white p-4 border border-slate-200/80 text-sm">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Order / Consultation Details
                </span>
                <p className="mt-1 text-[#0F172A]">{record.summary}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
