"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  Hash,
  Search,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { formatXaf, HOTEL_INFO } from "@/lib/hotel-data";
import type { StudioRecord } from "@/lib/types";

const STATUS_STYLES: Record<
  string,
  { label: string; badgeClass: string; stepIndex: number }
> = {
  pending: {
    label: "Pending Reception Review",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    stepIndex: 0,
  },
  confirmed: {
    label: "Confirmed",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    stepIndex: 1,
  },
  checked_in: {
    label: "Checked In",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    stepIndex: 2,
  },
  in_progress: {
    label: "In Progress",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    stepIndex: 2,
  },
  completed: {
    label: "Completed Stay",
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    stepIndex: 3,
  },
  cancelled: {
    label: "Cancelled",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
    stepIndex: -1,
  },
};

const TIMELINE_STEPS = ["Requested", "Confirmed", "Checked In", "Completed"];

export default function BookingTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  const performLookup = async (lookupCode: string) => {
    const trimmed = lookupCode.trim().toUpperCase();
    if (!trimmed) {
      setErrorMsg(`Please enter a booking code (e.g. ${HOTEL_INFO.demoLookupCode}).`);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();

      if (!response.ok || !data.found || !data.record) {
        setErrorMsg(
          data.error ||
            `No reservation found for "${trimmed}". Try demo code ${HOTEL_INFO.demoLookupCode}.`
        );
        return;
      }

      setRecord(data.record as StudioRecord);
    } catch {
      setErrorMsg("Unable to reach the reservation tracker right now.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void performLookup(code);
  };

  const handleDemoLookup = () => {
    setCode(HOTEL_INFO.demoLookupCode);
    void performLookup(HOTEL_INFO.demoLookupCode);
  };

  const statusMeta = record
    ? STATUS_STYLES[record.status] ?? {
        label: record.status,
        badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
        stepIndex: 0,
      }
    : null;

  return (
    <section
      id="tracker"
      className="border-b border-[#0F1D33]/10 bg-[#F3F0E8] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6E56]">
            Live Reservation Status
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-[#0F1D33] sm:text-5xl">
            Track Your Mondial Booking
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#0F1D33]/75">
            Enter your Mondial Hotel booking code to verify real-time
            confirmation status, room assignment, and stay dates directly from
            our Mankon front desk.
          </p>
        </div>

        {/* Lookup Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-sm border border-[#0F1D33]/12 bg-white p-4 shadow-md sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F1D33]/40" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Enter code e.g. ${HOTEL_INFO.demoLookupCode}`}
                className="w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] py-3 pl-10 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-[#0F1D33] placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0F1D33]/45 focus:border-[#0F6E56] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0F1D33] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] transition-colors hover:bg-[#1A2D4D] disabled:opacity-60"
            >
              <Search className="h-4 w-4" />
              {loading ? "Checking..." : "Track Status"}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0F1D33]/65">
            <span>
              Looking to test the live tracker?
            </span>
            <button
              type="button"
              onClick={handleDemoLookup}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#C99A49]/60 bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F1D33] transition-colors hover:border-[#C99A49] hover:bg-[#C99A49]/15"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C99A49]" />
              Try Demo: {HOTEL_INFO.demoLookupCode}
            </button>
          </div>
        </form>

        {/* Error */}
        {errorMsg && (
          <div
            role="alert"
            className="mt-4 rounded-sm border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800"
          >
            {errorMsg}
          </div>
        )}

        {/* Result Card */}
        {record && statusMeta && (
          <div className="mt-6 overflow-hidden rounded-sm border border-[#0F1D33]/15 bg-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F1D33]/10 bg-[#0F1D33] px-6 py-4 text-[#FAF9F6]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C99A49]">
                  Booking Reference
                </p>
                <p className="font-mono text-xl font-bold tracking-wider">
                  {record.booking_code}
                </p>
              </div>
              <span
                className={`rounded-xs border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${statusMeta.badgeClass}`}
              >
                {statusMeta.label}
              </span>
            </div>

            {/* Progress Bar */}
            {statusMeta.stepIndex >= 0 && (
              <div className="border-b border-[#0F1D33]/10 bg-[#FAF9F6] px-6 py-4">
                <div className="grid grid-cols-4 gap-2">
                  {TIMELINE_STEPS.map((step, idx) => {
                    const active = idx <= statusMeta.stepIndex;
                    return (
                      <div key={step} className="flex flex-col items-center text-center">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                            active
                              ? "bg-[#0F6E56] text-[#FAF9F6]"
                              : "border border-[#0F1D33]/20 bg-white text-[#0F1D33]/40"
                          }`}
                        >
                          {active ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                        </div>
                        <span
                          className={`mt-1.5 text-[11px] font-medium ${
                            active ? "text-[#0F1D33]" : "text-[#0F1D33]/45"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid gap-4 p-6 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 text-[#0F6E56]" />
                <div>
                  <p className="text-xs text-[#0F1D33]/60">Primary Guest</p>
                  <p className="font-semibold text-[#0F1D33]">
                    {record.customer_name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 text-[#C99A49]" />
                <div>
                  <p className="text-xs text-[#0F1D33]/60">Room / Package</p>
                  <p className="font-semibold text-[#0F1D33]">
                    {record.selection_title}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 text-[#0F6E56]" />
                <div>
                  <p className="text-xs text-[#0F1D33]/60">Stay Dates</p>
                  <p className="font-semibold text-[#0F1D33]">
                    {record.scheduled_date}
                    {record.end_date ? ` → ${record.end_date}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 text-[#0F6E56]" />
                <div>
                  <p className="text-xs text-[#0F1D33]/60">Guests & Total</p>
                  <p className="font-semibold text-[#0F1D33]">
                    {record.quantity_or_guests} Guest
                    {record.quantity_or_guests > 1 ? "s" : ""} ·{" "}
                    <span className="text-[#0F6E56]">
                      {formatXaf(record.total_xaf)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:col-span-2">
                <Clock className="mt-0.5 h-4 w-4 text-[#C99A49]" />
                <div>
                  <p className="text-xs text-[#0F1D33]/60">Check-in Policy</p>
                  <p className="text-xs text-[#0F1D33]/80">
                    Check-in from {HOTEL_INFO.checkInTime} · Check-out by{" "}
                    {HOTEL_INFO.checkOutTime} · 24/7 Reception at Veterinary
                    Junction, Mankon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
