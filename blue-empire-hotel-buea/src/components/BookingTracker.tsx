"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  BedDouble,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Users,
  Wine,
} from "lucide-react";
import { DEMO_TRACKING_CODES, formatXaf } from "@/lib/hotel-data";

interface LookedUpBooking {
  booking_code?: string;
  booking_kind?: string;
  guest_name?: string;
  selection_name?: string;
  check_in?: string;
  check_out?: string | null;
  nights?: number;
  preferred_time?: string | null;
  guests?: number;
  total_xaf?: number;
  status?: string;
  created_at?: string;
}

interface BookingTrackerProps {
  externalCode?: string | null;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; note: string }
> = {
  pending: {
    label: "Pending Front Desk Review",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    note: "Received by Blue Empire reception. Expect prompt confirmation or message us on WhatsApp.",
  },
  confirmed: {
    label: "Confirmed",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    note: "Your reservation is confirmed. Present this booking reference at our Molyko front desk.",
  },
  checked_in: {
    label: "Checked In / Seated",
    badgeClass: "bg-teal/15 text-teal border-teal/35",
    note: "Welcome to Blue Empire Hotel! Enjoy your stay, outdoor pool, and rooftop lounge.",
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-sapphire/10 text-sapphire border-sapphire/25",
    note: "Thank you for visiting Blue Empire Hotel Buea. We look forward to welcoming you again.",
  },
  cancelled: {
    label: "Cancelled",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
    note: "This reservation was cancelled. Reach out on WhatsApp if you would like to rebook.",
  },
};

export function BookingTracker({ externalCode }: BookingTrackerProps) {
  const [codeInput, setCodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<LookedUpBooking | null>(null);

  const performLookup = useCallback(async (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      setErrorMsg("Enter a booking reference such as BEH-2026-401.");
      return;
    }

    setCodeInput(clean);
    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/bookings/lookup?code=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || `No reservation found matching "${clean}".`
        );
        return;
      }
      setResult(data.booking as LookedUpBooking);
    } catch {
      setErrorMsg("Unable to reach the reservation lookup service right now.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (externalCode) {
      performLookup(externalCode);
    }
  }, [externalCode, performLookup]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    performLookup(codeInput);
  }

  const normalizedStatus = (result?.status || "pending").toLowerCase();
  const statusInfo = STATUS_META[normalizedStatus] ?? STATUS_META.pending;
  const isRooftop = (result?.booking_kind || "").toLowerCase() === "rooftop";

  return (
    <section
      id="track"
      className="scroll-mt-24 border-y border-sapphire/10 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal">
            Live Reservation Status Tracker
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-sapphire sm:text-4xl">
            Track Your Room or Rooftop Booking
          </h2>
          <p className="mt-2.5 text-sm text-sapphire/75">
            Enter your <span className="font-mono font-semibold">BEH-2026-XXXX</span>{" "}
            reference to verify live front-desk status in real time.
          </p>
        </div>

        {/* Search Box */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-sm border border-sapphire/15 bg-white p-3 shadow-sm sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sapphire/45" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Enter Booking Code (e.g. BEH-2026-401)"
              aria-label="Booking Reference Code"
              className="w-full rounded-sm border border-transparent bg-cream/60 py-3 pl-10 pr-4 font-mono text-sm uppercase tracking-wider text-sapphire placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-sapphire/45 focus:border-teal focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-sapphire px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-sapphire-light disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-gold" />
                Checking...
              </>
            ) : (
              "Check Status"
            )}
          </button>
        </form>

        {/* 1-Click Test Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <span className="text-sapphire/60">Try live demo records:</span>
          {DEMO_TRACKING_CODES.map((chip) => (
            <button
              key={chip.code}
              type="button"
              onClick={() => performLookup(chip.code)}
              className="inline-flex items-center gap-2 rounded-full border border-sapphire/20 bg-white px-3.5 py-1.5 font-medium text-sapphire transition-all hover:border-gold hover:bg-alabaster"
            >
              <span className="font-mono font-semibold text-teal">
                {chip.label}
              </span>
              <span className="text-[11px] text-sapphire/60">
                ({chip.kindLabel})
              </span>
            </button>
          ))}
        </div>

        {/* Error */}
        {errorMsg && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="mt-7 overflow-hidden rounded-sm border border-gold/40 bg-white shadow-[0_16px_42px_rgba(12,24,41,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sapphire/10 bg-sapphire px-6 py-4 text-cream">
              <div className="flex items-center gap-3">
                {isRooftop ? (
                  <Wine className="h-5 w-5 text-gold-light" />
                ) : (
                  <BedDouble className="h-5 w-5 text-gold-light" />
                )}
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    {isRooftop ? "Blue Empire Rooftop Table" : "Hotel Room Stay"}
                  </p>
                  <p className="font-mono text-lg font-bold tracking-wider text-white">
                    {result.booking_code ?? codeInput}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${statusInfo.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusInfo.label}
              </span>
            </div>

            <div className="p-6">
              <p className="rounded-sm bg-alabaster/70 px-4 py-3 text-xs leading-relaxed text-sapphire/80">
                {statusInfo.note}
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sapphire/55">
                    Guest Name
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-sapphire">
                    {result.guest_name || "Valued Guest"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sapphire/55">
                    Selection
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-sapphire">
                    {result.selection_name || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-sapphire/55">
                    {isRooftop ? (
                      <Clock className="h-3 w-3 text-teal" />
                    ) : (
                      <Calendar className="h-3 w-3 text-teal" />
                    )}
                    {isRooftop ? "Visit Date & Time" : "Stay Dates"}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-sapphire">
                    {isRooftop
                      ? `${result.check_in || "—"}${
                          result.preferred_time
                            ? ` · ${result.preferred_time}`
                            : ""
                        }`
                      : `${result.check_in || "—"} → ${result.check_out || "—"}${
                          result.nights ? ` (${result.nights}n)` : ""
                        }`}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-sapphire/55">
                    <Users className="h-3 w-3 text-teal" />
                    Guests & Total
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-sapphire">
                    {result.guests ?? 1} Guests ·{" "}
                    {typeof result.total_xaf === "number"
                      ? result.total_xaf === 0
                        ? "0 XAF Deposit"
                        : formatXaf(result.total_xaf)
                      : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
