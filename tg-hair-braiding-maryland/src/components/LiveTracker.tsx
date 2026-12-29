"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { SAMPLE_TRACKING_CODE, formatUsd } from "@/lib/catalog";

interface TrackedRecord {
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
  { key: "confirmed", label: "Confirmed" },
  { key: "in_progress", label: "In Chair" },
  { key: "completed", label: "Completed" },
];

function getStepIndex(status: string): number {
  const normalized = status.toLowerCase();
  if (normalized === "completed") return 3;
  if (normalized === "in_progress") return 2;
  if (normalized === "confirmed") return 1;
  return 0;
}

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your confirmation code.");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await response.json();

      if (!response.ok || !payload.ok || !payload.record) {
        setError(
          payload.error ||
            `No appointment found for "${cleaned}". Please verify your code.`
        );
        return;
      }

      setRecord(payload.record as TrackedRecord);
    } catch {
      setError("Unable to reach the live status tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const isCancelled = record?.status?.toLowerCase() === "cancelled";
  const currentStep = record ? getStepIndex(record.status) : 0;

  return (
    <section id="track" className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#1F1523]/10 bg-white p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3D6B59]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B4F]" />
              Live Appointment Status Tracker
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-semibold text-[#1F1523]">
              Check Your Braiding Reservation
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#5C4E63]">
              Enter your{" "}
              <strong className="font-semibold text-[#1F1523]">
                TGH-2026-XXXX
              </strong>{" "}
              code to view real-time confirmation status, scheduled chair time,
              and USD estimate.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C4E63]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter code (e.g. ${SAMPLE_TRACKING_CODE})`}
                className="w-full rounded-full border border-[#1F1523]/15 bg-[#FAF9F7] py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-[#1F1523] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#5C4E63]/60 focus:border-[#C89B4F] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-[#1F1523] px-7 py-3.5 text-sm font-semibold text-[#FAF9F7] transition-all hover:bg-[#2E2034] disabled:opacity-60"
            >
              {loading ? "Checking..." : "Track Status"}
            </button>
          </form>

          {/* One-click sample code */}
          <div className="mt-3 text-center text-xs text-[#5C4E63]">
            Want to preview how it works?{" "}
            <button
              type="button"
              onClick={() => {
                setCode(SAMPLE_TRACKING_CODE);
                void lookupCode(SAMPLE_TRACKING_CODE);
              }}
              className="font-semibold text-[#3D6B59] underline decoration-[#C89B4F] underline-offset-4 hover:text-[#1F1523]"
            >
              Try live sample {SAMPLE_TRACKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-700">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-8 rounded-2xl border border-[#1F1523]/10 bg-[#FAF9F7] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1523]/10 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5C4E63]">
                    Confirmation Reference
                  </span>
                  <p className="font-editorial text-2xl font-bold text-[#1F1523]">
                    {record.reference_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                    isCancelled
                      ? "bg-red-100 text-red-700"
                      : record.status === "completed"
                        ? "bg-[#EAF2EE] text-[#3D6B59]"
                        : "bg-[#E8D5B0]/45 text-[#1F1523]"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {record.status.replace("_", " ")}
                </span>
              </div>

              {/* 4-Step Progress Bar */}
              {!isCancelled && (
                <div className="mt-6 grid grid-cols-4 gap-2">
                  {STATUS_STEPS.map((step, index) => {
                    const reached = index <= currentStep;
                    return (
                      <div key={step.key} className="text-center">
                        <div
                          className={`mx-auto h-2 w-full rounded-full transition-colors ${
                            reached ? "bg-[#3D6B59]" : "bg-[#1F1523]/12"
                          }`}
                        />
                        <span
                          className={`mt-2 block text-[11px] font-semibold ${
                            reached ? "text-[#1F1523]" : "text-[#5C4E63]/60"
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                <div className="rounded-xl bg-white p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#5C4E63]">
                    <User className="h-3.5 w-3.5 text-[#C89B4F]" />
                    Client
                  </div>
                  <p className="mt-1 font-semibold text-[#1F1523]">
                    {record.customer_name || "TG Studio Client"}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#5C4E63]">
                    <Calendar className="h-3.5 w-3.5 text-[#C89B4F]" />
                    Scheduled Date & Time
                  </div>
                  <p className="mt-1 font-semibold text-[#1F1523]">
                    {record.scheduled_date || "TBD"}{" "}
                    {record.scheduled_time ? `· ${record.scheduled_time}` : ""}
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-[#5C4E63]">
                    <Clock className="h-3.5 w-3.5 text-[#C89B4F]" />
                    Estimated Total
                  </div>
                  <p className="font-editorial mt-1 text-lg font-bold text-[#3D6B59]">
                    {formatUsd(Number(record.total_xaf ?? 0))}
                  </p>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl bg-white p-4 text-sm">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
                    Booked Style Summary
                  </span>
                  <p className="mt-1 font-medium text-[#1F1523]">
                    {record.summary}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
