"use client";

import { useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Search,
  UserCheck,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatXaf } from "@/lib/clinic-data";

interface TrackedRecord {
  reference_code?: string;
  status?: string;
  record_kind?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "In Care / Lab" },
  { key: "completed", label: "Completed" },
] as const;

function getStepIndex(status?: string): number {
  const normalized = (status || "").toLowerCase();
  const idx = STATUS_STEPS.findIndex((s) => s.key === normalized);
  return idx === -1 ? 0 : idx;
}

export function AppointmentTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter your appointment code (e.g. ${DEMO_TRACKING_CODE}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(
          payload.error || `No appointment found for "${cleaned}".`
        );
        return;
      }

      setRecord(payload.record as TrackedRecord);
    } catch {
      setError("Unable to reach the live clinic tracker. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const currentStep = getStepIndex(record?.status);
  const isCancelled = (record?.status || "").toLowerCase() === "cancelled";

  return (
    <section id="track-status" className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#059669]">
            Live Patient Status Tracker
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Check Your Appointment or Lab Status
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Enter your <span className="font-mono font-semibold text-[#0B4F6C]">HGC-2026-XXXX</span>{" "}
            reference code to verify triage confirmation, doctor assignment, or
            completion status in real time.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter code (e.g. ${DEMO_TRACKING_CODE})`}
                className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3.5 pl-11 pr-4 font-mono text-sm uppercase text-[#0F172A] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#07394F] disabled:opacity-60"
            >
              {loading ? "Checking..." : "Track Appointment"}
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Want to test live tracking right now?</span>
            <button
              type="button"
              onClick={() => {
                setCode(DEMO_TRACKING_CODE);
                void lookupCode(DEMO_TRACKING_CODE);
              }}
              className="font-semibold text-[#0B4F6C] underline decoration-[#0B4F6C]/40 underline-offset-2 hover:text-[#059669]"
            >
              Try Sample Code: {DEMO_TRACKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#0B4F6C]/20 bg-[#F8FAFC] p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F6C]">
                    <ClipboardCheck className="h-4 w-4" />
                    Reference {record.reference_code || code.toUpperCase()}
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F172A]">
                    {record.customer_name || "Registered Patient"}
                  </h3>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wide ${
                    isCancelled
                      ? "bg-red-100 text-red-700"
                      : record.status === "completed" ||
                          record.status === "confirmed"
                        ? "bg-[#ECFDF5] text-[#059669]"
                        : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {(record.status || "pending").replace("_", " ")}
                </span>
              </div>

              {/* 4-Step Progress Bar */}
              {!isCancelled && (
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached = idx <= currentStep;
                    return (
                      <div key={step.key} className="text-center">
                        <div
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                            reached
                              ? "bg-[#059669] text-white"
                              : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          {reached ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <p
                          className={`mt-1.5 text-[11px] font-semibold ${
                            reached ? "text-[#0F172A]" : "text-slate-400"
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-5 text-sm sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Visit Summary
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">
                    {record.summary || "Clinical Consultation"}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-xs text-slate-500">
                    <CalendarClock className="h-3.5 w-3.5 text-[#0B4F6C]" />
                    Scheduled Slot
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    {record.scheduled_date || "TBD"}{" "}
                    {record.scheduled_time ? `· ${record.scheduled_time}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-xs text-slate-500">
                    <UserCheck className="h-3.5 w-3.5 text-[#0B4F6C]" />
                    Category
                  </dt>
                  <dd className="mt-1 font-semibold capitalize text-[#0F172A]">
                    {record.record_kind || "consultation"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Estimated Fee</dt>
                  <dd className="mt-1 font-bold text-[#0B4F6C]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Confirmed at desk"}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
