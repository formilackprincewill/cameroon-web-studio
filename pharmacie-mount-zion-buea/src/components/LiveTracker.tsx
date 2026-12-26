"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  PackageCheck,
  Search,
  Sparkles,
} from "lucide-react";
import { formatXaf, SAMPLE_TRACKING_CODE } from "@/lib/catalog";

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

const PROGRESS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Rx Verified" },
  { key: "in_progress", label: "Preparing" },
  { key: "ready", label: "Ready at Counter" },
  { key: "completed", label: "Dispensed" },
];

function getStepIndex(status: string): number {
  const normalized = status.toLowerCase();
  const idx = PROGRESS_STEPS.findIndex((s) => s.key === normalized);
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

    setCode(cleaned);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = (await res.json()) as {
        ok: boolean;
        record?: LookupRecord;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.record) {
        setRecord(null);
        setError(
          data.error || `No pharmacy record found for reference "${cleaned}".`
        );
        return;
      }

      setRecord(data.record);
    } catch {
      setError("Could not reach the status tracker right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const activeIdx = record ? getStepIndex(record.status) : -1;
  const isCancelled = record?.status?.toLowerCase() === "cancelled";

  return (
    <section id="tracker" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#065F46]">
              Live Dispensing Status
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#0F172A] sm:text-4xl">
              Track your prescription refill or consultation.
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-600">
              Enter your <strong className="text-[#0F172A]">PMZ-2026-XXXX</strong>{" "}
              code to check real-time preparation progress at our Molyko counter.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Enter code (e.g. ${SAMPLE_TRACKING_CODE})`}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3.5 pr-4 pl-11 text-sm font-semibold tracking-wide text-[#0F172A] uppercase placeholder:font-normal placeholder:normal-case placeholder:text-slate-400 focus:border-[#065F46] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#065F46] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#044432] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <PackageCheck className="h-4 w-4 text-[#10B981]" />
              )}
              Check Status
            </button>
          </form>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
            <span>Try live demo code:</span>
            <button
              type="button"
              onClick={() => void runLookup(SAMPLE_TRACKING_CODE)}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-bold text-[#065F46] transition hover:bg-emerald-100"
            >
              <Sparkles className="h-3 w-3" />
              {SAMPLE_TRACKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-8 rounded-2xl border border-emerald-200/80 bg-[#F8FAFC] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    {record.reference_code}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#0F172A]">
                    {record.customer_name || "Pharmacy Patient"}
                  </h3>
                  {record.summary && (
                    <p className="mt-1 text-sm text-slate-600">
                      {record.summary}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                      isCancelled
                        ? "bg-rose-100 text-rose-800"
                        : "bg-emerald-100 text-[#065F46]"
                    }`}
                  >
                    {isCancelled ? (
                      <Clock className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    {record.status.replace("_", " ")}
                  </span>
                  {typeof record.total_xaf === "number" && record.total_xaf > 0 && (
                    <p className="mt-2 text-sm font-bold text-[#0F172A]">
                      {formatXaf(record.total_xaf)}
                    </p>
                  )}
                </div>
              </div>

              {(record.scheduled_date || record.scheduled_time) && (
                <p className="mt-3 text-xs text-slate-500">
                  Scheduled Slot:{" "}
                  <strong className="text-slate-700">
                    {record.scheduled_date} {record.scheduled_time}
                  </strong>
                </p>
              )}

              {!isCancelled && (
                <div className="mt-6 grid grid-cols-5 gap-2">
                  {PROGRESS_STEPS.map((step, index) => {
                    const reached = index <= activeIdx;
                    return (
                      <div key={step.key} className="text-center">
                        <div
                          className={`mx-auto h-2 w-full rounded-full ${
                            reached ? "bg-[#10B981]" : "bg-slate-200"
                          }`}
                        />
                        <p
                          className={`mt-2 text-[11px] font-semibold ${
                            reached ? "text-[#065F46]" : "text-slate-400"
                          }`}
                        >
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
      </div>
    </section>
  );
}
