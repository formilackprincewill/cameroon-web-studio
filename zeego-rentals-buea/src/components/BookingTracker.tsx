"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/fleet";

interface LookupRecord {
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
  { key: "in_progress", label: "Driver Assigned" },
  { key: "ready", label: "Dispatched" },
  { key: "completed", label: "Completed" },
];

function getStepIndex(status: string): number {
  const idx = STEPS.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}

export function BookingTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setRecord(null);
        setErrorMsg(
          payload.error || `No reservation found for "${cleaned}".`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Unable to connect to dispatch tracker. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runLookup(code);
  }

  const activeStep = record ? getStepIndex(record.status) : 0;
  const isCancelled = record?.status === "cancelled";

  return (
    <section id="track" className="bg-white py-20 border-b border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
            Live Dispatch Status
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F141E] sm:text-4xl">
            Track Your ZeeGo Reservation
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Enter your <strong className="text-[#0F141E]">ZGR-2026-XXXX</strong>{" "}
            booking code to verify confirmation, chauffeur assignment, and
            dispatch readiness in real time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter booking code (e.g. ${SAMPLE_BOOKING_CODE})`}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-4 font-mono text-sm font-semibold uppercase text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F141E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#059669] disabled:opacity-60"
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

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
          <span>Want to test live tracking?</span>
          <button
            type="button"
            onClick={() => runLookup(SAMPLE_BOOKING_CODE)}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-mono font-bold text-[#059669] border border-emerald-200 transition hover:bg-emerald-100"
          >
            <Sparkles className="h-3 w-3" />
            Try {SAMPLE_BOOKING_CODE}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-md sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Reservation Reference
                </p>
                <p className="mt-0.5 font-mono text-2xl font-extrabold text-[#0F141E]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  isCancelled
                    ? "bg-red-100 text-red-800"
                    : record.status === "completed"
                      ? "bg-[#0F141E] text-white"
                      : "bg-emerald-100 text-[#047857]"
                }`}
              >
                <Truck className="h-3.5 w-3.5" />
                {record.status.replace("_", " ")}
              </span>
            </div>

            {!isCancelled && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {STEPS.map((step, index) => {
                  const done = index <= activeStep;
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                          done
                            ? "bg-[#059669] text-white shadow-sm"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <p
                        className={`mt-2 text-[11px] font-semibold ${
                          done ? "text-[#0F141E]" : "text-slate-400"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Client
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F141E]">
                  {record.customer_name || "ZeeGo Client"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Pickup Schedule
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#0F141E]">
                  <Calendar className="h-3.5 w-3.5 text-[#059669]" />
                  {record.scheduled_date || "TBD"}
                  {record.scheduled_time && (
                    <>
                      <Clock className="ml-1 h-3.5 w-3.5 text-[#F59E0B]" />
                      {record.scheduled_time}
                    </>
                  )}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Total Fare
                </p>
                <p className="mt-1 font-display text-base font-extrabold text-[#059669]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Confirmed at Desk"}
                </p>
              </div>
              {record.summary && (
                <div className="sm:col-span-3 border-t border-slate-100 pt-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Vehicle &amp; Route Details
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{record.summary}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
