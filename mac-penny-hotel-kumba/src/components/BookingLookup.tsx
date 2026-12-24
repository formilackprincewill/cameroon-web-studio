"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Users,
} from "lucide-react";
import { formatXaf } from "@/lib/rooms";
import type { BookingStatus, HotelBookingRecord } from "@/lib/types";

interface BookingLookupProps {
  recentCode?: string | null;
}

const STATUS_META: Record<
  BookingStatus,
  { label: string; badgeClass: string; note: string }
> = {
  pending: {
    label: "Pending Front-Desk Confirmation",
    badgeClass: "bg-gold/20 text-gold-light border-gold/40",
    note: "Received by our front desk. You may also WhatsApp us for instant confirmation.",
  },
  confirmed: {
    label: "Confirmed",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    note: "Your room is reserved and ready for your arrival date.",
  },
  checked_in: {
    label: "Checked In",
    badgeClass: "bg-sky-500/20 text-sky-200 border-sky-400/40",
    note: "Currently checked in at Mac Penny Hotel, Kumba. Enjoy your stay!",
  },
  completed: {
    label: "Completed",
    badgeClass: "bg-alabaster/15 text-alabaster border-alabaster/30",
    note: "Thank you for staying with Mac Penny Hotel. We hope to welcome you again.",
  },
  cancelled: {
    label: "Cancelled",
    badgeClass: "bg-red-500/20 text-red-200 border-red-400/40",
    note: "This reservation has been cancelled. Contact reception to rebook.",
  },
};

export function BookingLookup({ recentCode }: BookingLookupProps) {
  const [code, setCode] = useState(recentCode ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booking, setBooking] = useState<HotelBookingRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Please enter your booking confirmation code.");
      return;
    }

    setCode(cleaned);
    setError(null);
    setBooking(null);
    setLoading(true);

    try {
      const res = await fetch(
        `/api/bookings/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();

      if (!res.ok || !data.found || !data.booking) {
        setError(
          data.error ??
            `No reservation found for code "${cleaned}". Please verify your code.`
        );
        return;
      }

      setBooking(data.booking as HotelBookingRecord);
    } catch {
      setError(
        "Unable to check reservation status right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusMeta = booking
    ? STATUS_META[booking.status] ?? STATUS_META.pending
    : null;

  return (
    <section
      id="check-booking"
      className="bg-obsidian py-20 text-alabaster sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-light">
            Live Reservation Tracker
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-alabaster sm:text-4xl">
            Check Your Booking Status
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-alabaster/70">
            Enter your Mac Penny Hotel confirmation code to view your stay
            dates, total XAF tariff, and real-time front-desk approval status.
          </p>
        </div>

        {/* Lookup Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-alabaster/45" />
            <input
              type="text"
              aria-label="Booking confirmation code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter code (e.g. MPH-2026-201)"
              className="w-full rounded-sm border border-alabaster/20 bg-obsidian-soft py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-alabaster placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-alabaster/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light disabled:opacity-60"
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

        {/* Quick Demo / Recent Code Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-alabaster/60">
          <span>Try sample code:</span>
          <button
            type="button"
            onClick={() => void runLookup("MPH-2026-201")}
            className="rounded-full border border-gold/35 bg-obsidian-soft px-3 py-1 font-mono text-[11px] text-gold-light transition-colors hover:border-gold hover:bg-gold/15"
          >
            MPH-2026-201
          </button>
          {recentCode && recentCode !== "MPH-2026-201" && (
            <button
              type="button"
              onClick={() => void runLookup(recentCode)}
              className="rounded-full border border-emerald-400/40 bg-forest/50 px-3 py-1 font-mono text-[11px] text-emerald-200 transition-colors hover:bg-forest"
            >
              Your Booking: {recentCode}
            </button>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div
            role="alert"
            className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 rounded-sm border border-red-400/35 bg-red-950/50 px-4 py-3.5 text-sm text-red-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
            <span>{error}</span>
          </div>
        )}

        {/* Found Booking Result Card */}
        {booking && statusMeta && (
          <div className="mx-auto mt-8 max-w-2xl animate-fade-up rounded-sm border border-gold/35 bg-obsidian-soft p-6 shadow-2xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-alabaster/10 pb-5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Reservation Verified
                </span>
                <h3 className="mt-1 font-mono text-2xl font-bold tracking-wider text-alabaster">
                  {booking.booking_code}
                </h3>
                <p className="mt-1 text-sm text-alabaster/75">
                  Guest:{" "}
                  <strong className="font-semibold text-alabaster">
                    {booking.guest_name}
                  </strong>
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                {booking.status === "confirmed" ||
                booking.status === "checked_in" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {statusMeta.label}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-alabaster/50">
                  Room Tier
                </span>
                <p className="mt-1 font-semibold text-alabaster">
                  {booking.room_type}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-alabaster/50">
                  <Calendar className="h-3 w-3 text-gold-light" />
                  Stay Dates
                </span>
                <p className="mt-1 font-semibold text-alabaster">
                  {booking.check_in} → {booking.check_out}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-alabaster/50">
                  <Users className="h-3 w-3 text-gold-light" />
                  Nights / Guests
                </span>
                <p className="mt-1 font-semibold text-alabaster">
                  {booking.nights} nt{booking.nights > 1 ? "s" : ""} ·{" "}
                  {booking.guests} guest{booking.guests > 1 ? "s" : ""}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-alabaster/50">
                  Total Tariff
                </span>
                <p className="mt-1 font-display text-lg font-bold text-gold-light">
                  {formatXaf(booking.total_xaf)}
                </p>
              </div>
            </div>

            <p className="mt-5 rounded-sm bg-obsidian/70 px-4 py-3 text-xs text-alabaster/75">
              {statusMeta.note}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
