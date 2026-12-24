"use client";

import { useState, type FormEvent } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  Calendar,
  Users,
  Sparkles,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { HOTEL_PROFILE, formatXaf } from "@/lib/hotel-data";

interface LookupRecord {
  booking_code: string;
  record_kind: string;
  customer_name: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  status: string;
  notes?: string | null;
  created_at?: string;
}

const STATUS_STYLES: Record<string, { label: string; classes: string }> = {
  pending: {
    label: "Pending Confirmation",
    classes: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  },
  confirmed: {
    label: "Confirmed",
    classes: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  },
  checked_in: {
    label: "Checked In",
    classes: "border-sky-400/40 bg-sky-400/15 text-sky-200",
  },
  completed: {
    label: "Completed Stay / Event",
    classes: "border-[#C59A45]/50 bg-[#C59A45]/20 text-[#DEC07D]",
  },
  cancelled: {
    label: "Cancelled",
    classes: "border-rose-500/40 bg-rose-500/15 text-rose-300",
  },
};

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Enter your Charvic booking reference (e.g. CVH-2026-2001).");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Reservation could not be found.");
        return;
      }

      setRecord(data.record as LookupRecord);
    } catch {
      setError("Network error while checking reservation status. Please retry.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoChip() {
    setCode(HOTEL_PROFILE.demoCode);
    void runLookup(HOTEL_PROFILE.demoCode);
  }

  const statusMeta = record
    ? STATUS_STYLES[record.status?.toLowerCase()] ?? {
        label: record.status || "Pending",
        classes: "border-white/20 bg-white/10 text-white",
      }
    : null;

  return (
    <section
      id="tracker"
      className="relative overflow-hidden bg-[#121417] py-20 text-[#F9F7F3]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,70,82,0.38),transparent_55%)]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C59A45]">
            Live Reservation Tracker
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-medium tracking-tight text-[#F9F7F3] sm:text-5xl">
            Verify Your Stay or Event Status
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#F9F7F3]/70 sm:text-base">
            Enter your Charvic reference code to view real-time confirmation status,
            check-in schedule, and package summary.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C59A45]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter reference e.g. CVH-2026-2001"
              className="w-full rounded-sm border border-white/15 bg-white/5 py-3.5 pl-11 pr-4 text-sm font-medium tracking-wider text-[#F9F7F3] placeholder:text-white/40 focus:border-[#C59A45] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C59A45] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#121417] transition-colors hover:bg-[#DEC07D] disabled:opacity-60"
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

        {/* Demo Reference Chip */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#F9F7F3]/65">
          <span>Try sample reservation:</span>
          <button
            type="button"
            onClick={handleDemoChip}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C59A45]/45 bg-[#C59A45]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#DEC07D] transition-colors hover:bg-[#C59A45]/25"
          >
            <Sparkles className="h-3 w-3" />
            {HOTEL_PROFILE.demoCode}
          </button>
        </div>

        {/* Error Box */}
        {error && (
          <div className="mx-auto mt-7 flex max-w-2xl items-start gap-3 rounded-sm border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <p>{error}</p>
          </div>
        )}

        {/* Result Card */}
        {record && statusMeta && (
          <div className="mx-auto mt-8 max-w-3xl rounded-sm border border-[#C59A45]/35 bg-[#191D22] p-6 shadow-2xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59A45]">
                  {record.record_kind === "event"
                    ? "Wedding & Conference Reservation"
                    : "Luxury Room & Suite Stay"}
                </span>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#F9F7F3] sm:text-3xl">
                  {record.selection_title}
                </h3>
                <p className="mt-1 font-mono text-xs text-white/60">
                  Reference: <span className="text-[#DEC07D]">{record.booking_code}</span> · Guest:{" "}
                  <span className="text-white">{record.customer_name}</span>
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${statusMeta.classes}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/55">
                  <Calendar className="h-3.5 w-3.5 text-[#C59A45]" />
                  {record.record_kind === "event" ? "Event Date" : "Stay Dates"}
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {record.scheduled_date}
                  {record.end_date && record.end_date !== record.scheduled_date
                    ? ` → ${record.end_date}`
                    : ""}
                </p>
              </div>

              <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/55">
                  <Users className="h-3.5 w-3.5 text-[#C59A45]" />
                  Guests & Arrival
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {record.quantity_or_guests} Guest{record.quantity_or_guests === 1 ? "" : "s"}
                  {record.scheduled_time ? ` · ${record.scheduled_time}` : ""}
                </p>
              </div>

              <div className="rounded-sm border border-[#C59A45]/30 bg-[#C59A45]/10 p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#DEC07D]">
                  <Clock className="h-3.5 w-3.5 text-[#C59A45]" />
                  Total Tariff
                </div>
                <p className="mt-2 text-base font-bold text-[#F9F7F3]">
                  {formatXaf(record.total_xaf)}
                </p>
              </div>
            </div>

            {record.notes && (
              <div className="mt-5 rounded-sm border border-white/10 bg-white/[0.02] p-3.5 text-xs text-white/75">
                <span className="font-semibold uppercase tracking-wider text-[#C59A45]">
                  Guest Requests:{" "}
                </span>
                {record.notes}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
