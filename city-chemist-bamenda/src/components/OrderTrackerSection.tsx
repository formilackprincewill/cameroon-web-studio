"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  PackageCheck,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { formatXaf, PHARMACY_INFO } from "@/lib/pharmacy-data";
import type { StudioRecord, StudioRecordStatus } from "@/lib/types";

const STATUS_BADGE: Record<
  StudioRecordStatus,
  { label: string; classes: string; step: number }
> = {
  pending: {
    label: "Pending Pharmacist Review",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
    step: 1,
  },
  confirmed: {
    label: "Confirmed & Reserved",
    classes: "bg-emerald-50 text-[#064E3B] border-emerald-200",
    step: 2,
  },
  in_progress: {
    label: "Preparing at Dispensing Counter",
    classes: "bg-sky-50 text-sky-800 border-sky-200",
    step: 3,
  },
  checked_in: {
    label: "Ready for Counter Pickup",
    classes: "bg-emerald-100 text-[#064E3B] border-emerald-300",
    step: 3,
  },
  completed: {
    label: "Dispensed & Completed",
    classes: "bg-[#064E3B] text-white border-[#064E3B]",
    step: 4,
  },
  delivered: {
    label: "Delivered / Collected",
    classes: "bg-[#064E3B] text-white border-[#064E3B]",
    step: 4,
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-red-50 text-red-700 border-red-200",
    step: 0,
  },
};

const PROGRESS_STEPS = [
  "Received",
  "Verified",
  "Dispensing",
  "Ready / Collected",
];

export default function OrderTrackerSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Please enter an order code (e.g. ${PHARMACY_INFO.demoLookupCode}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await response.json();

      if (!response.ok || !data.ok || !data.record) {
        setError(
          data.error ||
            `No City Chemist Pharmacy order found for "${cleaned}".`
        );
        return;
      }

      setRecord(data.record as StudioRecord);
    } catch {
      setError("Network error while checking order status. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoLookup() {
    setCode(PHARMACY_INFO.demoLookupCode);
    void runLookup(PHARMACY_INFO.demoLookupCode);
  }

  const statusMeta = record
    ? STATUS_BADGE[record.status] ?? STATUS_BADGE.pending
    : null;

  return (
    <section
      id="track-order"
      className="border-y border-[#064E3B]/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
            Live Prescription & Order Status
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl">
            Track Your Pharmacy Order
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Enter your <strong className="text-[#064E3B]">CCP-2027-XXXX</strong>{" "}
            reference code to see real-time preparation and counter readiness
            updates from our Bamenda dispensing team.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Enter order code (e.g. ${PHARMACY_INFO.demoLookupCode})`}
                aria-label="Order or prescription code"
                className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-11 pr-4 text-sm font-semibold uppercase tracking-wide text-slate-900 placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#059669] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <PackageCheck className="h-4 w-4" />
                  Check Status
                </>
              )}
            </button>
          </form>

          {/* One-click Demo Button */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Want to test live order tracking right now?</span>
            <button
              type="button"
              onClick={handleDemoLookup}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#FBF7F0] px-3.5 py-1.5 text-xs font-semibold text-[#8A652F] transition hover:border-[#C59B5F] hover:bg-[#C59B5F]/15"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
              Try Demo Code: {PHARMACY_INFO.demoLookupCode}
            </button>
          </div>

          {error && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {record && statusMeta && (
            <div className="mt-6 rounded-2xl border border-[#064E3B]/15 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#059669]">
                    Reference Code
                  </p>
                  <p className="font-display mt-1 text-2xl font-bold text-[#064E3B]">
                    {record.booking_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusMeta.classes}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusMeta.label}
                </span>
              </div>

              {/* Progress Steps */}
              {statusMeta.step > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PROGRESS_STEPS.map((stepLabel, idx) => {
                    const reached = idx + 1 <= statusMeta.step;
                    return (
                      <div
                        key={stepLabel}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold ${
                          reached
                            ? "border-emerald-200 bg-emerald-50 text-[#064E3B]"
                            : "border-slate-200 bg-slate-50 text-slate-400"
                        }`}
                      >
                        <span className="block text-[10px] uppercase tracking-wider opacity-70">
                          Step {idx + 1}
                        </span>
                        {stepLabel}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F8FAFC] p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Order / Prescription Item
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#064E3B]">
                    {record.selection_title}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Estimated Total
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#059669]">
                    {formatXaf(record.total_xaf)}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] p-4">
                  <User className="mt-0.5 h-4 w-4 text-[#059669]" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Patient / Customer
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">
                      {record.customer_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FAFC] p-4">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#059669]" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Pickup Schedule
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">
                      {record.scheduled_date} · {record.scheduled_time}
                    </p>
                  </div>
                </div>
              </div>

              {record.notes && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs text-slate-600">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>
                    <strong className="text-slate-800">Notes:</strong>{" "}
                    {record.notes}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
