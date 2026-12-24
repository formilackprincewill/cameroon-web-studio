"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  Ticket,
} from "lucide-react";
import { LOUNGE_PROFILE, formatXaf } from "@/lib/catalog";
import type { StudioRecord } from "@/lib/types";

interface LiveTrackerSectionProps {
  initialCode?: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  confirmed: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  in_progress: "border-sky-400/40 bg-sky-500/15 text-sky-200",
  checked_in: "border-teal-400/40 bg-teal-500/15 text-teal-200",
  completed: "border-emerald-300/50 bg-emerald-600/20 text-emerald-100",
  delivered: "border-emerald-300/50 bg-emerald-600/20 text-emerald-100",
  cancelled: "border-red-400/40 bg-red-500/15 text-red-200",
};

export default function LiveTrackerSection({
  initialCode,
}: LiveTrackerSectionProps) {
  const [code, setCode] = useState(initialCode || "");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function runLookup(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) return;

    setCode(trimmed);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "No matching reservation or order found.");
        return;
      }
      setRecord(data.record as StudioRecord);
    } catch {
      setErrorMsg("Unable to connect to the live tracker right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  return (
    <section
      id="track"
      className="border-y border-[#F6F3EC]/10 bg-[#142B20]/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9933C]">
            <Ticket className="h-3.5 w-3.5" />
            Real-Time Lounge &amp; Grill Status
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#F6F3EC] sm:text-4xl">
            Track Your Table or{" "}
            <span className="italic text-[#D9933C]">Grill Order Live</span>
          </h2>
          <p className="mt-2 text-sm text-[#C9C3B6]">
            Enter your <strong className="text-[#F6F3EC]">KLC-2026-XXXX</strong>{" "}
            reference to see live kitchen prep or VIP table confirmation.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9C3B6]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter code (e.g. KLC-2026-2201)"
              className="w-full rounded-full border border-[#F6F3EC]/20 bg-[#101914] py-3.5 pl-11 pr-5 text-sm uppercase tracking-wider text-[#F6F3EC] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#C9C3B6]/50 outline-none focus:border-[#D9933C]"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9933C] px-7 py-3.5 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62] disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Track Status
          </button>
        </form>

        {/* Sample Chip */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#C9C3B6]">
          <span>Try sample code:</span>
          <button
            type="button"
            onClick={() => void runLookup(LOUNGE_PROFILE.sampleBookingCode)}
            className="rounded-full border border-[#D9933C]/45 bg-[#1C3D2E]/70 px-3.5 py-1 font-mono font-semibold text-[#E7AE62] transition hover:bg-[#D9933C] hover:text-[#101914]"
          >
            {LOUNGE_PROFILE.sampleBookingCode}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-red-400/35 bg-red-950/45 px-5 py-4 text-center text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-3xl border border-[#D9933C]/35 bg-[#101914]/90 p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F6F3EC]/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#D9933C]">
                  {record.booking_code} ·{" "}
                  {record.record_kind === "table"
                    ? "VIP Lounge Table"
                    : "Grill & Cocktail Order"}
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#F6F3EC]">
                  {record.selection_title}
                </h3>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                  STATUS_BADGE[record.status] ||
                  "border-[#F6F3EC]/20 bg-[#1C3D2E] text-[#F6F3EC]"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {record.status.replace("_", " ")}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div className="rounded-xl bg-[#15221B] p-3.5">
                <p className="text-xs text-[#C9C3B6]">Guest</p>
                <p className="mt-1 font-semibold text-[#F6F3EC]">
                  {record.customer_name}
                </p>
              </div>
              <div className="rounded-xl bg-[#15221B] p-3.5">
                <p className="flex items-center gap-1 text-xs text-[#C9C3B6]">
                  <Clock className="h-3 w-3 text-[#D9933C]" />
                  Scheduled
                </p>
                <p className="mt-1 font-semibold text-[#F6F3EC]">
                  {record.scheduled_date}
                  {record.scheduled_time ? ` · ${record.scheduled_time}` : ""}
                </p>
              </div>
              <div className="rounded-xl bg-[#15221B] p-3.5">
                <p className="text-xs text-[#C9C3B6]">Verified Total</p>
                <p className="mt-1 font-bold text-[#D9933C]">
                  {record.total_xaf === 0
                    ? "0 XAF Deposit"
                    : formatXaf(record.total_xaf)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
