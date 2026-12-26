"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { SAMPLE_LOOKUP_CODE, formatXaf } from "@/lib/menu";

interface LookupRecord {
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
  { key: "in_progress", label: "Preparing" },
  { key: "ready", label: "Ready" },
  { key: "completed", label: "Completed" },
];

export function BookingLookupSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;
    setCode(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Booking not found.");
        return;
      }
      setRecord(data.record as LookupRecord);
    } catch {
      setError("Could not reach the booking tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const currentStepIndex = record?.status
    ? STEPS.findIndex((s) => s.key === record.status)
    : -1;

  return (
    <section
      id="lookup"
      className="relative border-t border-[#D4A359]/15 bg-[#120D0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4A359]">
            Live Guest Concierge
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-medium text-[#FAF6F0] sm:text-4xl">
            Track Your Reservation or{" "}
            <span className="italic text-[#D4A359]">Takeaway Order</span>
          </h2>
          <p className="mt-3 text-sm text-[#B9AEA0]">
            Enter your LA CENA code to check live confirmation, kitchen
            preparation, or VIP booth readiness.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-3.5 left-4 h-4 w-4 text-[#D4A359]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Enter code (e.g. ${SAMPLE_LOOKUP_CODE})`}
              className="w-full rounded-full border border-[#D4A359]/35 bg-[#0D0A0B] py-3.5 pr-4 pl-11 font-mono text-sm uppercase tracking-wider text-[#FAF6F0] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#6E645A] focus:border-[#D4A359] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A359] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0B] transition-all hover:bg-[#E8C78B] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Check Status"
            )}
          </button>
        </form>

        {/* Quick Demo Pill */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#B9AEA0]">
          <span>Try live sample code:</span>
          <button
            type="button"
            onClick={() => void runLookup(SAMPLE_LOOKUP_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A359]/40 bg-[#1C1518] px-3 py-1 font-mono text-xs text-[#E8C78B] transition-colors hover:bg-[#D4A359] hover:text-[#0D0A0B]"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_LOOKUP_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-500/35 bg-red-950/35 p-4 text-center text-sm text-red-200">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-2xl border border-[#D4A359]/40 bg-[#161113] p-6 sm:p-8 shadow-2xl">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#FAF6F0]/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A359]">
                  {record.record_kind || "Booking"}
                </p>
                <h3 className="font-mono mt-1 text-2xl font-bold text-[#FAF6F0]">
                  {record.reference_code || code}
                </h3>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-[#B9AEA0]">
                    Guest:{" "}
                    <span className="text-[#FAF6F0]">
                      {record.customer_name}
                    </span>
                  </p>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                  record.status === "cancelled"
                    ? "bg-red-500/20 text-red-200"
                    : record.status === "completed" || record.status === "ready"
                      ? "bg-emerald-500/20 text-emerald-200"
                      : "bg-[#D4A359]/20 text-[#E8C78B]"
                }`}
              >
                {record.status === "cancelled" ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : record.status === "completed" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {(record.status || "pending").replace("_", " ")}
              </span>
            </div>

            {/* Visual Status Stepper */}
            {record.status !== "cancelled" && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {STEPS.map((step, idx) => {
                  const active = idx <= currentStepIndex;
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto h-2 rounded-full ${
                          active ? "bg-[#D4A359]" : "bg-[#FAF6F0]/10"
                        }`}
                      />
                      <p
                        className={`mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          active ? "text-[#E8C78B]" : "text-[#6E645A]"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#0D0A0B] p-4 sm:grid-cols-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8D8276]">
                  Scheduled
                </p>
                <p className="mt-1 text-sm font-medium text-[#FAF6F0]">
                  {record.scheduled_date || "—"}{" "}
                  {record.scheduled_time ? `at ${record.scheduled_time}` : ""}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8D8276]">
                  Estimated Total
                </p>
                <p className="mt-1 text-sm font-semibold text-[#D4A359]">
                  {typeof record.total_xaf === "number" && record.total_xaf > 0
                    ? formatXaf(record.total_xaf)
                    : "Pay at Table"}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8D8276]">
                  Summary
                </p>
                <p className="mt-1 text-sm text-[#FAF6F0]">
                  {record.summary || "LA CENA Reservation"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
