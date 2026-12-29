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
import { SAMPLE_BOOKING_CODE, formatUsd } from "@/lib/catalog";

interface TrackedAppointment {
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
  { key: "pending", label: "Requested" },
  { key: "confirmed", label: "Chair Confirmed" },
  { key: "in_progress", label: "In The Chair" },
  { key: "completed", label: "Styled & Complete" },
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
  const [record, setRecord] = useState<TrackedAppointment | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Enter a booking code such as ${SAMPLE_BOOKING_CODE}.`);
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
      const json = await res.json();

      if (!res.ok || !json.ok || !json.record) {
        setError(
          json.error || `No appointment found for code "${cleaned}".`
        );
        return;
      }

      setRecord(json.record as TrackedAppointment);
    } catch {
      setError("Unable to reach our booking tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    lookupCode(code);
  }

  function handleTrySample() {
    setCode(SAMPLE_BOOKING_CODE);
    lookupCode(SAMPLE_BOOKING_CODE);
  }

  const activeStep = record ? getStepIndex(record.status) : 0;

  return (
    <section
      id="tracker"
      className="border-t border-[#241618]/10 bg-[#FDFBF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C58B65]">
            Real-Time Client Concierge
          </p>
          <h2 className="font-editorial mt-2 text-4xl font-semibold tracking-tight text-[#241618] sm:text-5xl">
            Track Your Appointment Status
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#644F52] sm:text-base">
            Enter your Sugar Braid booking code to verify your Silver Spring or
            Bowie chair confirmation, scheduled time, and USD estimate.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C58B65]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Enter code (e.g. ${SAMPLE_BOOKING_CODE})`}
              className="w-full rounded-full border border-[#241618]/15 bg-white py-3.5 pl-11 pr-5 font-mono text-sm uppercase tracking-wider text-[#241618] shadow-xs focus:border-[#C58B65] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#241618] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDFBF8] transition-colors hover:bg-[#3A2427] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-[#C58B65]" />
                Searching...
              </>
            ) : (
              "Check Status"
            )}
          </button>
        </form>

        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={handleTrySample}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#644F52] transition-colors hover:text-[#C58B65]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C58B65]" />
            Try live sample booking:{" "}
            <span className="font-mono font-semibold text-[#241618] underline decoration-[#C58B65]">
              {SAMPLE_BOOKING_CODE}
            </span>
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-[2rem] border border-[#C58B65]/35 bg-[#F4EAE3]/55 p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#241618]/10 pb-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C58B65]">
                  {record.reference_code}
                </span>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#241618] sm:text-3xl">
                  {record.customer_name || "Sugar Braid Client"}
                </h3>
                <p className="mt-1 text-sm text-[#644F52]">
                  {record.summary || "Luxury Braiding Appointment"}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
                    record.status === "cancelled"
                      ? "bg-red-100 text-red-800"
                      : record.status === "completed"
                        ? "bg-[#241618] text-[#FDFBF8]"
                        : "bg-emerald-100 text-emerald-900"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {record.status.replace("_", " ")}
                </span>
                <p className="font-editorial mt-2 text-3xl font-semibold text-[#241618]">
                  {formatUsd(record.total_xaf)}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-6 text-sm text-[#241618]">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#C58B65]" />
                <span>{record.scheduled_date || "Date confirmed"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C58B65]" />
                <span>{record.scheduled_time || "Time confirmed"}</span>
              </div>
            </div>

            {record.status !== "cancelled" && (
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STATUS_STEPS.map((step, idx) => {
                  const reached = idx <= activeStep;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-2xl border px-3.5 py-3 text-center transition-colors ${
                        reached
                          ? "border-[#241618] bg-[#241618] text-[#FDFBF8]"
                          : "border-[#241618]/10 bg-white/70 text-[#644F52]"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C58B65]">
                        Step {idx + 1}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold">
                        {step.label}
                      </p>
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
