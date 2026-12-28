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
import { SAMPLE_TRACKING_CODE, formatXaf } from "@/lib/catalog";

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

const PROGRESS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "In Suite" },
  { key: "completed", label: "Completed" },
];

function getStepIndex(status: string): number {
  switch (status) {
    case "pending":
      return 0;
    case "confirmed":
      return 1;
    case "in_progress":
    case "ready":
      return 2;
    case "completed":
      return 3;
    default:
      return 0;
  }
}

export function AppointmentTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Enter a reference code such as ${SAMPLE_TRACKING_CODE}.`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error || `No appointment found for "${cleaned}".`
        );
        return;
      }

      setRecord(payload.record);
    } catch {
      setError("Could not reach the appointment tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const activeStep = record ? getStepIndex(record.status) : -1;

  return (
    <section
      id="track-appointment"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-[#2E1A23]/10 bg-white p-7 shadow-sm sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5B7B6B]">
            Live Concierge Tracker
          </p>
          <h2 className="font-editorial mt-2 text-4xl font-semibold text-[#2E1A23] sm:text-5xl">
            Track Your Spa Appointment
          </h2>
          <p className="mt-2.5 text-sm text-[#634955]">
            Enter your <span className="font-semibold">KBS-2026-XXXX</span>{" "}
            reference code to verify suite readiness and live confirmation
            status.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8C6A76]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`e.g. ${SAMPLE_TRACKING_CODE}`}
              aria-label="Appointment reference code"
              className="w-full rounded-full border border-[#2E1A23]/15 bg-[#FDF9F7] py-3.5 pr-4 pl-11 text-sm font-medium tracking-wider text-[#2E1A23] uppercase placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8C6A76]/70 focus:border-[#C58B7B] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2E1A23] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDF9F7] transition-colors hover:bg-[#442634] disabled:opacity-65"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <span>Check Status</span>
            )}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_TRACKING_CODE);
              void lookupCode(SAMPLE_TRACKING_CODE);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F6ECE7] px-4 py-1.5 text-xs font-medium text-[#634955] transition-colors hover:bg-[#EEDCD4] hover:text-[#2E1A23]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C58B7B]" />
            <span>
              Try live sample code:{" "}
              <strong className="font-mono text-[#2E1A23]">
                {SAMPLE_TRACKING_CODE}
              </strong>
            </span>
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        {record && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#C58B7B]/35 bg-[#FDF9F7] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E1A23]/10 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6A76]">
                  Verified Appointment
                </p>
                <p className="mt-0.5 font-mono text-xl font-bold text-[#2E1A23]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                  record.status === "cancelled"
                    ? "bg-red-100 text-red-800"
                    : "bg-[#EDF3EF] text-[#466455]"
                }`}
              >
                {record.status.replace("_", " ")}
              </span>
            </div>

            {record.status !== "cancelled" && (
              <div className="mt-5 grid grid-cols-4 gap-2">
                {PROGRESS_STEPS.map((step, index) => {
                  const completed = index <= activeStep;
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                          completed
                            ? "bg-[#5B7B6B] text-[#FDF9F7]"
                            : "border border-[#2E1A23]/15 bg-white text-[#8C6A76]"
                        }`}
                      >
                        {completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <p
                        className={`mt-1.5 text-[11px] font-medium ${
                          completed ? "text-[#2E1A23]" : "text-[#8C6A76]"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#2E1A23]/10 pt-5 text-sm sm:grid-cols-2">
              {record.customer_name && (
                <div>
                  <dt className="text-xs text-[#8C6A76]">Guest Name</dt>
                  <dd className="font-semibold text-[#2E1A23]">
                    {record.customer_name}
                  </dd>
                </div>
              )}
              {(record.scheduled_date || record.scheduled_time) && (
                <div>
                  <dt className="text-xs text-[#8C6A76]">Scheduled Slot</dt>
                  <dd className="flex items-center gap-2 font-medium text-[#2E1A23]">
                    <Calendar className="h-3.5 w-3.5 text-[#C58B7B]" />
                    <span>{record.scheduled_date ?? "Confirmed"}</span>
                    {record.scheduled_time && (
                      <>
                        <Clock className="ml-1 h-3.5 w-3.5 text-[#C58B7B]" />
                        <span>{record.scheduled_time}</span>
                      </>
                    )}
                  </dd>
                </div>
              )}
              {record.summary && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#8C6A76]">Ritual Summary</dt>
                  <dd className="font-medium text-[#2E1A23]">
                    {record.summary}
                  </dd>
                </div>
              )}
              {typeof record.total_xaf === "number" && (
                <div>
                  <dt className="text-xs text-[#8C6A76]">Total Estimate</dt>
                  <dd className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                    {formatXaf(record.total_xaf)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
