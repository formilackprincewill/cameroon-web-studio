"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Loader2,
  Search,
  Users,
  XCircle,
} from "lucide-react";
import { BUSINESS_PROFILE, formatXaf } from "@/lib/catalog";
import type { StudioRecordRow } from "@/lib/validation";

interface ReservationTrackerProps {
  externalCode?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; stepIndex: number }
> = {
  pending: {
    label: "Pending Confirmation",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    stepIndex: 0,
  },
  confirmed: {
    label: "Confirmed",
    badgeClass: "bg-emerald/12 text-emerald border-emerald/25",
    stepIndex: 1,
  },
  checked_in: {
    label: "Checked In / Active",
    badgeClass: "bg-lagoon-soft text-lagoon border-lagoon/30",
    stepIndex: 2,
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-emerald text-ivory border-emerald",
    stepIndex: 3,
  },
  cancelled: {
    label: "Cancelled",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
    stepIndex: -1,
  },
};

const STEPS = ["Requested", "Confirmed", "Checked In", "Completed"];

export default function ReservationTracker({
  externalCode,
}: ReservationTrackerProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecordRow | null>(null);

  const performLookup = useCallback(async (targetCode: string) => {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter a booking code such as ELG-2026-1401.");
      return;
    }

    setCode(cleaned);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "Booking code not found.");
        return;
      }
      setRecord(data.record as StudioRecordRow);
    } catch {
      setError("Unable to reach the reservation tracker right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (externalCode) {
      void performLookup(externalCode);
    }
  }, [externalCode, performLookup]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void performLookup(code);
  }

  const normalizedStatus = (record?.status || "pending").toLowerCase();
  const statusInfo = STATUS_META[normalizedStatus] || STATUS_META.pending;

  return (
    <section
      id="tracker"
      className="scroll-mt-24 py-20 sm:py-24 bg-ivory-deep/75 border-y border-emerald/10"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-lagoon">
            Live Reservation Tracker
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-emerald">
            Check Your Stay or Event Status
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            Enter your <span className="font-semibold text-emerald">ELG-2026</span>{" "}
            booking reference for live confirmation status directly from Elongo
            Gardens&apos; desk.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-lagoon" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter booking code (e.g. ELG-2026-1401)"
              aria-label="Booking Reference Code"
              className="w-full rounded-2xl border border-emerald/20 bg-white pl-11 pr-4 py-4 text-sm font-mono uppercase tracking-wider text-charcoal placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/70 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald hover:bg-emerald-light disabled:opacity-60 text-ivory px-7 py-4 text-sm font-semibold transition shadow-md cursor-pointer shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              "Track Booking"
            )}
          </button>
        </form>

        {/* Quick-try sample chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
          <span>Try live sample codes:</span>
          {BUSINESS_PROFILE.sampleTrackingCodes.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => void performLookup(sample)}
              className="rounded-full bg-white hover:bg-emerald hover:text-ivory border border-emerald/20 px-3.5 py-1.5 font-mono font-semibold text-emerald transition cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>

        {error && (
          <div
            role="alert"
            className="mt-6 max-w-2xl mx-auto rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-800 flex items-center gap-3"
          >
            <XCircle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {record && (
          <div className="mt-8 ivory-card rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald/10 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-lg font-bold text-emerald tracking-wide">
                    {record.booking_code}
                  </span>
                  <span className="rounded-full bg-ivory-deep px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {record.record_kind === "wedding"
                      ? "Wedding & Event"
                      : "Resort Stay"}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {record.selection_title}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Reserved for{" "}
                  <span className="font-semibold text-charcoal">
                    {record.customer_name}
                  </span>
                </p>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusInfo.badgeClass}`}
              >
                {normalizedStatus === "cancelled" ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : normalizedStatus === "pending" ? (
                  <Clock3 className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {statusInfo.label}
              </span>
            </div>

            {statusInfo.stepIndex >= 0 && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STEPS.map((label, idx) => {
                  const reached = idx <= statusInfo.stepIndex;
                  return (
                    <div key={label} className="space-y-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          reached ? "bg-lagoon" : "bg-emerald/12"
                        }`}
                      />
                      <p
                        className={`text-[11px] font-semibold ${
                          reached ? "text-emerald" : "text-muted/60"
                        }`}
                      >
                        {label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-3 rounded-2xl bg-ivory p-4 border border-emerald/10">
              <div className="flex items-start gap-2.5">
                <CalendarDays className="h-4 w-4 text-lagoon mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted">
                    Dates
                  </p>
                  <p className="text-sm font-semibold text-charcoal tabular-nums">
                    {record.scheduled_date}
                    {record.end_date ? ` → ${record.end_date}` : ""}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="h-4 w-4 text-lagoon mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted">
                    Guests
                  </p>
                  <p className="text-sm font-semibold text-charcoal tabular-nums">
                    {record.quantity_or_guests} guest
                    {Number(record.quantity_or_guests) > 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted">
                  Total Tariff
                </p>
                <p className="font-serif text-xl font-bold text-emerald tabular-nums">
                  {formatXaf(Number(record.total_xaf || 0))}
                </p>
              </div>
            </div>

            {record.notes && (
              <p className="mt-4 text-xs text-muted bg-white rounded-xl border border-emerald/10 px-4 py-3">
                <span className="font-semibold text-emerald">Guest Notes: </span>
                {record.notes}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
