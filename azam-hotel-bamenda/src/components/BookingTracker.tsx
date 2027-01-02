"use client";

import { useState, type FormEvent } from "react";
import {
  CalendarCheck,
  MessageCircle,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { buildWhatsAppUrl, formatXaf, HOTEL_INFO } from "@/lib/hotel-data";
import type { StudioRecord } from "@/lib/types";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  checked_in: "bg-sky-100 text-sky-900 border-sky-300",
  completed: "bg-stone-200 text-stone-800 border-stone-300",
  cancelled: "bg-rose-100 text-rose-900 border-rose-300",
};

export default function BookingTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) {
      setError(`Enter a booking code such as ${HOTEL_INFO.demoLookupCode}.`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const data = await response.json();
      if (!response.ok || !data.found || !data.record) {
        setError(
          data.error || `No reservation found for code "${trimmed}".`
        );
        return;
      }
      setRecord(data.record as StudioRecord);
    } catch {
      setError("Network error while looking up your reservation.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  function handleDemoLookup() {
    setCode(HOTEL_INFO.demoLookupCode);
    void lookupCode(HOTEL_INFO.demoLookupCode);
  }

  return (
    <section
      id="track"
      className="scroll-mt-24 border-y border-emerald-deep/10 bg-ivory-soft py-20"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-terracotta">
            Live Reservation Status
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-emerald-deep sm:text-5xl">
            Track Your Azam Hotel Booking
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
            Enter your reservation code to check live confirmation status, stay
            dates, and total estimate directly from our Bamenda front desk.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-emerald-deep/15 bg-white p-6 shadow-lg shadow-emerald-deep/5 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Enter booking code (e.g. ${HOTEL_INFO.demoLookupCode})`}
                aria-label="Booking confirmation code"
                className="w-full rounded-full border border-emerald-deep/20 bg-ivory py-3.5 pl-11 pr-4 text-sm font-semibold uppercase tracking-wider text-emerald-deep placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-emerald-deep px-7 py-3.5 text-sm font-semibold text-ivory transition hover:bg-emerald-mid disabled:opacity-60"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
            <span>Want to preview a live reservation?</span>
            <button
              type="button"
              onClick={handleDemoLookup}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-3.5 py-1.5 font-semibold text-emerald-deep transition hover:bg-gold/20"
            >
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              Try Demo Code: {HOTEL_INFO.demoLookupCode}
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-center text-sm font-medium text-terracotta">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-7 rounded-2xl border border-emerald-deep/15 bg-ivory p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-deep/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted">
                    Booking Code
                  </p>
                  <p className="font-editorial text-2xl font-bold text-emerald-deep">
                    {record.booking_code}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                    STATUS_STYLES[record.status] ??
                    "border-emerald-deep/20 bg-white text-emerald-deep"
                  }`}
                >
                  {record.status.replace("_", " ")}
                </span>
              </div>

              <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 text-gold" />
                  <div>
                    <p className="text-xs text-muted">Guest Name</p>
                    <p className="font-semibold text-emerald-deep">
                      {record.customer_name}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CalendarCheck className="mt-0.5 h-4 w-4 text-gold" />
                  <div>
                    <p className="text-xs text-muted">Stay Dates</p>
                    <p className="font-semibold text-emerald-deep">
                      {record.scheduled_date}
                      {record.end_date ? ` → ${record.end_date}` : ""}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted">Accommodation</p>
                  <p className="font-semibold text-emerald-deep">
                    {record.selection_title}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Estimated Total</p>
                  <p className="font-bold text-terracotta">
                    {formatXaf(record.total_xaf)}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex justify-end border-t border-emerald-deep/10 pt-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Azam Hotel Bamenda Reception, I am checking on reservation ${record.booking_code} for ${record.customer_name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-deep transition hover:text-terracotta"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  Message Reception About This Booking
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
