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

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "Agent / Fleet Assigned" },
  { key: "ready", label: "Ready" },
  { key: "completed", label: "Completed" },
];

function getStepIndex(status: string): number {
  const idx = STATUS_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter a reference code such as ${SAMPLE_TRACKING_CODE}.`);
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
          json.error || `No booking found for reference "${cleaned}".`
        );
        return;
      }
      setRecord(json.record as LookupRecord);
    } catch {
      setError("Could not reach our live tracker right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const activeStep = record ? getStepIndex(record.status) : 0;

  return (
    <section id="tracker" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#0F172A]/12 bg-[#0F172A] p-7 text-white shadow-xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F59E0B] uppercase">
                Live Dispatch Status
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold sm:text-3xl">
                Track Your Property Viewing or Car Rental
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Enter your{" "}
                <span className="font-mono text-[#FDE68A]">ICP-2026-XXXX</span>{" "}
                reference code for real-time confirmation status.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCode(SAMPLE_TRACKING_CODE);
                void runLookup(SAMPLE_TRACKING_CODE);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3.5 py-2 text-xs font-semibold text-[#FDE68A] transition hover:bg-[#F59E0B]/25 sm:self-auto"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Try Sample: {SAMPLE_TRACKING_CODE}
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter code (e.g. ${SAMPLE_TRACKING_CODE})`}
                className="w-full rounded-xl border border-white/15 bg-white/10 py-3.5 pl-11 pr-4 font-mono text-sm text-white uppercase placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#F59E0B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B45309] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                "Check Status"
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-white/15 bg-white p-6 text-[#0F172A]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F172A]/10 pb-4">
                <div>
                  <p className="font-mono text-lg font-bold text-[#0F172A]">
                    {record.reference_code}
                  </p>
                  {record.customer_name && (
                    <p className="text-xs text-[#0F172A]/65">
                      Client: {record.customer_name}
                    </p>
                  )}
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                    record.status === "cancelled"
                      ? "bg-red-100 text-red-800"
                      : record.status === "completed"
                        ? "bg-[#0F172A] text-white"
                        : "bg-emerald-100 text-[#047857]"
                  }`}
                >
                  {record.status.replace("_", " ")}
                </span>
              </div>

              {record.summary && (
                <p className="mt-4 text-sm font-medium text-[#0F172A]">
                  {record.summary}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#0F172A]/70">
                {record.scheduled_date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                    {record.scheduled_date}
                  </span>
                )}
                {record.scheduled_time && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                    {record.scheduled_time}
                  </span>
                )}
                {typeof record.total_xaf === "number" && record.total_xaf > 0 && (
                  <span className="font-semibold text-[#047857]">
                    Estimate: {formatXaf(record.total_xaf)}
                  </span>
                )}
              </div>

              {record.status !== "cancelled" && (
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached = idx <= activeStep;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-medium ${
                          reached
                            ? "border-[#047857]/30 bg-emerald-50 text-[#047857]"
                            : "border-[#0F172A]/10 bg-[#F8F7F4] text-[#0F172A]/45"
                        }`}
                      >
                        <CheckCircle2
                          className={`mx-auto mb-1 h-4 w-4 ${
                            reached ? "text-[#047857]" : "text-[#0F172A]/25"
                          }`}
                        />
                        {step.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
