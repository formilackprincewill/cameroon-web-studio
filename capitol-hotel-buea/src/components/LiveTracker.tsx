"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Search,
  Users,
} from "lucide-react";
import { buildWhatsAppLink, formatXaf } from "@/lib/catalog";
import type { StudioRecord } from "@/lib/types";

const SAMPLE_CODES = ["CAP-2026-1301", "CAP-2026-1302"] as const;

const STATUS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "confirmed", label: "Confirmed" },
  { key: "checked_in", label: "Checked In" },
  { key: "completed", label: "Completed" },
] as const;

function getStepIndex(status: string): number {
  const s = status.toLowerCase();
  if (s === "completed" || s === "delivered") return 3;
  if (s === "checked_in" || s === "in_progress") return 2;
  if (s === "confirmed") return 1;
  return 0;
}

export function LiveTracker() {
  const [codeInput, setCodeInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [record, setRecord] = useState<StudioRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const performLookup = useCallback(async (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      setError("Please enter your booking reference (e.g. CAP-2026-1301).");
      return;
    }

    setCodeInput(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(clean)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok || !data.record) {
        setError(
          data.error ||
            `No reservation found for "${clean}". Check your code or contact reception.`
        );
        return;
      }
      setRecord(data.record);
    } catch {
      setError(
        "Unable to reach the reservation tracker right now. Please try again shortly."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    function onExternalLookup(evt: Event) {
      const custom = evt as CustomEvent<{ code: string }>;
      if (custom.detail?.code) {
        void performLookup(custom.detail.code);
      }
    }
    window.addEventListener("capitol:lookup-code", onExternalLookup);
    return () => {
      window.removeEventListener("capitol:lookup-code", onExternalLookup);
    };
  }, [performLookup]);

  const isCancelled =
    record && record.status.toLowerCase() === "cancelled";
  const currentStep = record ? getStepIndex(record.status) : 0;

  return (
    <section id="track" className="scroll-mt-24 bg-ivory py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
            Live Reservation Lookup
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-mahogany sm:text-4xl">
            Track Your Capitol Hotel Booking
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-umber">
            Enter your <span className="font-semibold text-mahogany">CAP-2026-XXXX</span>{" "}
            confirmation code to verify room allocation, banquet preparation, or
            check-in readiness in real time.
          </p>
        </div>

        {/* Search Card */}
        <div className="mt-10 rounded-sm border border-mahogany/12 bg-alabaster p-6 shadow-sm sm:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void performLookup(codeInput);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-umber/70" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Enter Booking Code (e.g. CAP-2026-1301)"
                aria-label="Booking Code"
                className="w-full rounded-sm border border-mahogany/20 bg-ivory py-3.5 pl-10 pr-4 font-mono text-sm uppercase tracking-wider text-mahogany placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-umber/60 focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-mahogany px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-forest disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-gold" />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Check Status</span>
              )}
            </button>
          </form>

          {/* Sample Lookup Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-umber">
            <span className="font-medium">Try live sample codes:</span>
            {SAMPLE_CODES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => void performLookup(sample)}
                className="rounded-full border border-gold/40 bg-ivory px-3 py-1 font-mono text-xs font-semibold text-mahogany transition hover:border-mahogany hover:bg-mahogany hover:text-ivory"
              >
                {sample}
              </button>
            ))}
          </div>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-sm border border-amber-300 bg-amber-50/80 px-4 py-3.5 text-sm text-amber-950"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <p>{error}</p>
            </div>
          )}

          {/* Result Panel */}
          {record && (
            <div className="mt-7 overflow-hidden rounded-sm border border-mahogany/12 bg-ivory">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mahogany/10 bg-mahogany px-5 py-4 text-ivory">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {record.record_kind === "banquet"
                      ? "Banquet & Conference Hall"
                      : "Room Residence Stay"}
                  </span>
                  <p className="mt-0.5 font-mono text-lg font-bold tracking-wider">
                    {record.booking_code}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest ${
                    isCancelled
                      ? "bg-red-900/70 text-red-100"
                      : "bg-forest text-sage"
                  }`}
                >
                  {record.status.replace("_", " ")}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {/* Stepper */}
                {isCancelled ? (
                  <div className="mb-6 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    This reservation is currently marked as{" "}
                    <strong>Cancelled</strong>. Contact Clerks Quarters
                    reception if you would like to reinstate your booking.
                  </div>
                ) : (
                  <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {STATUS_STEPS.map((step, idx) => {
                      const reached = idx <= currentStep;
                      return (
                        <div
                          key={step.key}
                          className={`rounded-sm border px-3.5 py-3 text-center transition ${
                            reached
                              ? "border-forest/40 bg-sage/60 text-forest-dark"
                              : "border-mahogany/10 bg-alabaster text-umber/60"
                          }`}
                        >
                          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 ${
                                reached ? "text-forest" : "text-umber/35"
                              }`}
                            />
                            <span>{step.label}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-umber">
                      Guest / Organizer
                    </p>
                    <p className="mt-1 font-semibold text-mahogany">
                      {record.customer_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-umber">
                      Reserved Selection
                    </p>
                    <p className="mt-1 font-semibold text-mahogany">
                      {record.selection_title}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-umber">
                      Schedule
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-mahogany">
                      <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                      <span>
                        {record.scheduled_date}
                        {record.end_date &&
                        record.end_date !== record.scheduled_date
                          ? ` → ${record.end_date}`
                          : ""}
                      </span>
                    </p>
                    {record.scheduled_time && (
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-umber">
                        <Clock className="h-3 w-3" />
                        <span>{record.scheduled_time}</span>
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-umber">
                      Guests &amp; Total
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-forest">
                      {formatXaf(Number(record.total_xaf) || 0)}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-umber">
                      <Users className="h-3 w-3" />
                      <span>{record.quantity_or_guests} Guests</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-mahogany/10 pt-4">
                  <p className="text-xs text-umber">
                    Need an early check-in, airport transfer, or Cameroonian
                    dinner waiting in your room?
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      `Hello Capitol Hotel Residence, I am following up on reservation ${record.booking_code} (${record.selection_title}).`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ivory transition hover:bg-mahogany"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
                    <span>Message Desk on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
