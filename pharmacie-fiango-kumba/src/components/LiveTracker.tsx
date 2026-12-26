"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  PackageCheck,
  Search,
} from "lucide-react";
import { SAMPLE_REFERENCE_CODE, formatXaf } from "@/lib/catalog";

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
  { key: "confirmed", label: "Verified" },
  { key: "in_progress", label: "Preparing" },
  { key: "ready", label: "Ready for Pickup" },
  { key: "completed", label: "Dispensed" },
];

function getStepIndex(status: string): number {
  const normalized = status.toLowerCase();
  const idx = STEPS.findIndex((s) => s.key === normalized);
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
      setError(`Enter a reference code such as ${SAMPLE_REFERENCE_CODE}.`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = (await res.json()) as {
        ok: boolean;
        record?: LookupRecord;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.record) {
        setError(
          data.error ||
            `No Pharmacie Fiango order or refill found for "${cleaned}".`
        );
        return;
      }

      setRecord(data.record);
    } catch {
      setError("Could not reach the pharmacy tracker. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const isCancelled = record?.status?.toLowerCase() === "cancelled";
  const currentStep = record ? getStepIndex(record.status) : 0;

  return (
    <section
      id="tracker"
      className="border-b border-[#0D4F4F]/10 bg-[#F9FBF9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#16A34A]">
            Live Dispensary Status
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0D4F4F] sm:text-4xl">
            Track Your Order or Refill
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#111827]/70 sm:text-base">
            Check whether your prescription pack or pharmacist consultation is
            verified and ready at our Bai Bikom counter before leaving home.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#0D4F4F]/15 bg-white p-3 shadow-xs sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D4F4F]/50" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Enter reference code (e.g. ${SAMPLE_REFERENCE_CODE})`}
              className="w-full rounded-xl border border-transparent bg-[#F9FBF9] py-3 pl-10 pr-4 font-mono text-sm uppercase text-[#111827] placeholder:font-sans placeholder:normal-case placeholder:text-[#111827]/45 focus:border-[#0D4F4F]/30 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D4F4F] px-6 py-3 text-sm font-semibold text-[#F9FBF9] transition hover:bg-[#083737] disabled:opacity-70"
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

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#111827]/65">
          <span>Try live sample code:</span>
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_REFERENCE_CODE);
              void runLookup(SAMPLE_REFERENCE_CODE);
            }}
            className="rounded-full border border-[#0D4F4F]/20 bg-white px-3 py-1 font-mono font-semibold text-[#0D4F4F] transition hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            {SAMPLE_REFERENCE_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {record && (
          <div className="mt-7 rounded-3xl border border-[#0D4F4F]/15 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0D4F4F]/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
                  Dispensary Record Found
                </p>
                <p className="font-mono mt-1 text-2xl font-bold text-[#0D4F4F]">
                  {record.reference_code}
                </p>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-[#111827]/75">
                    Patient / Recipient:{" "}
                    <span className="font-semibold text-[#111827]">
                      {record.customer_name}
                    </span>
                  </p>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide ${
                  isCancelled
                    ? "bg-red-50 text-red-800 ring-1 ring-red-200"
                    : "bg-[#16A34A]/12 text-[#15803D] ring-1 ring-[#16A34A]/25"
                }`}
              >
                {isCancelled ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : (
                  <PackageCheck className="h-3.5 w-3.5" />
                )}
                {record.status.replace("_", " ")}
              </span>
            </div>

            {!isCancelled && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {STEPS.map((step, idx) => {
                  const completed = idx <= currentStep;
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                          completed
                            ? "bg-[#16A34A] text-white"
                            : "bg-[#0D4F4F]/10 text-[#0D4F4F]/50"
                        }`}
                      >
                        {completed ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          idx + 1
                        )}
                      </div>
                      <p
                        className={`mt-2 text-[11px] font-medium ${
                          completed ? "text-[#0D4F4F]" : "text-[#111827]/45"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid gap-4 rounded-2xl bg-[#F9FBF9] p-4 text-sm sm:grid-cols-3">
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium text-[#111827]/60">
                  Order / Service Summary
                </dt>
                <dd className="mt-1 font-medium text-[#111827]">
                  {record.summary || "Pharmacy prescription / consultation"}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-xs font-medium text-[#111827]/60">
                  <Clock className="h-3.5 w-3.5" />
                  Scheduled Window
                </dt>
                <dd className="mt-1 font-medium text-[#111827]">
                  {record.scheduled_date || "Today"}{" "}
                  {record.scheduled_time ? `at ${record.scheduled_time}` : ""}
                </dd>
                {typeof record.total_xaf === "number" &&
                  record.total_xaf > 0 && (
                    <p className="mt-1 text-xs font-semibold text-[#0D4F4F]">
                      Guide Total: {formatXaf(record.total_xaf)}
                    </p>
                  )}
              </div>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
