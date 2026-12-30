"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { DEMO_BOOKING_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_STYLES: Record<string, string> = {
  confirmed: "bg-[#E6F0EC] text-[#1B5E4A] border-[#1B5E4A]/30",
  checked_in: "bg-[#E6F0EC] text-[#1B5E4A] border-[#1B5E4A]/30",
  completed: "bg-[#0F2537]/10 text-[#0F2537] border-[#0F2537]/20",
  pending: "bg-[#C89246]/15 text-[#9A6A22] border-[#C89246]/40",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export function BookingTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg(`Please enter a reservation code such as ${DEMO_BOOKING_CODE}.`);
      return;
    }

    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { method: "GET" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || `No reservation found for "${cleaned}".`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Unable to reach our reservation desk right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const normalizedStatus = (record?.status || "pending").toLowerCase();
  const statusBadgeClass =
    STATUS_STYLES[normalizedStatus] ||
    "bg-[#F2ECE1] text-[#0F2537] border-[#0F2537]/15";

  return (
    <section
      id="track-booking"
      className="scroll-mt-24 border-y border-[#0F2537]/10 bg-[#F2ECE1]/70 py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#1B5E4A]">
            Live Front-Desk Lookup
          </p>
          <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#0F2537] sm:text-5xl">
            Track Your Reservation
          </h2>
          <p className="mt-3 text-sm text-[#0F2537]/75 sm:text-base">
            Enter your <span className="font-mono font-semibold">VGH-2026-XXXX</span>{" "}
            reference code to verify your booking status in real time.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F2537]/45" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Enter booking code (e.g. ${DEMO_BOOKING_CODE})`}
              aria-label="Booking reference code"
              className="w-full rounded-full border border-[#0F2537]/15 bg-white py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-[#0F2537] shadow-sm placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0F2537]/45 focus:border-[#C89246] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2537] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-sm transition-colors hover:bg-[#1B5E4A] disabled:opacity-60"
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

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#0F2537]/70">
          <span>Want to preview a live confirmed reservation?</span>
          <button
            type="button"
            onClick={() => void runLookup(DEMO_BOOKING_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C89246]/50 bg-white px-3.5 py-1 font-mono text-xs font-semibold text-[#0F2537] shadow-xs transition-colors hover:border-[#C89246] hover:bg-[#FAF7F2]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C89246]" />
            Try Demo: {DEMO_BOOKING_CODE}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        {record && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#0F2537]/12 bg-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0F2537]/10 bg-[#0F2537] px-6 py-4 text-[#FAF7F2]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFB16D]">
                  Victoria Guest House Hotel · Limbe
                </p>
                <p className="mt-0.5 font-mono text-xl font-bold tracking-wider">
                  {record.reference_code || code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${statusBadgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {normalizedStatus.replace("_", " ")}
              </span>
            </div>

            <div className="grid gap-5 p-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-[#C89246]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F2537]/55">
                    Guest Name
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F2537]">
                    {record.customer_name || "Registered Guest"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C89246]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F2537]/55">
                    Scheduled Check-In
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F2537]">
                    {record.scheduled_date || "Confirmed"}{" "}
                    {record.scheduled_time ? `· ${record.scheduled_time}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C89246]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F2537]/55">
                    Estimated Total
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1B5E4A]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Confirmed at Desk"}
                  </p>
                </div>
              </div>
            </div>

            {record.summary && (
              <div className="border-t border-[#0F2537]/10 bg-[#FAF7F2] px-6 py-4 text-sm text-[#0F2537]/80">
                <span className="font-semibold text-[#0F2537]">Stay Details: </span>
                {record.summary}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
