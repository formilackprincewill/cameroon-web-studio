"use client";

import { useState } from "react";
import { CalendarDays, Plane, Search, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { formatEur, formatXaf, type Language } from "@/lib/units";

interface TrackerSectionProps {
  lang: Language;
  t: Dictionary;
}

interface LookupBooking {
  booking_code: string;
  guest_name: string;
  unit_type: string;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  discount_pct: number;
  total_xaf: number;
  airport_transfer: boolean;
  status: string;
  created_at: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-300 bg-amber-50 text-amber-900",
  confirmed: "border-emerald-300 bg-emerald-50 text-emerald-900",
  checked_in: "border-sky-300 bg-sky-50 text-sky-900",
  completed: "border-stone-300 bg-stone-100 text-stone-800",
  cancelled: "border-rose-300 bg-rose-50 text-rose-900",
};

export default function TrackerSection({ lang, t }: TrackerSectionProps) {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [booking, setBooking] = useState<LookupBooking | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setBooking(null);

    try {
      const res = await fetch(
        `/api/bookings/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data?.found || !data?.booking) {
        setError(t.tracker.notFound);
        return;
      }
      setBooking(data.booking as LookupBooking);
    } catch {
      setError(t.tracker.notFound);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  return (
    <section
      id="suivi"
      className="border-t border-[#E2DDD5] bg-[#F9F8F6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
            {t.tracker.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium text-[#141414] sm:text-5xl">
            {t.tracker.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#555049] sm:text-base">
            {t.tracker.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t.tracker.placeholder}
            aria-label={t.tracker.placeholder}
            className="flex-1 rounded-full border border-[#D6CFC3] bg-white px-5 py-3.5 font-mono text-sm uppercase tracking-wider text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
          />
          <button
            type="submit"
            disabled={loading || code.trim().length < 4}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-semibold text-[#F9F8F6] transition hover:bg-[#2B2825] disabled:opacity-50"
          >
            <Search className="h-4 w-4 text-[#D5B582]" />
            {loading ? t.tracker.searchingBtn : t.tracker.searchBtn}
          </button>
        </form>

        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => {
              setCode("RTF-2026-301");
              void lookupCode("RTF-2026-301");
            }}
            className="text-xs font-medium text-[#8C6A3A] underline decoration-[#A6814C]/50 underline-offset-4 transition hover:text-[#141414]"
          >
            {t.tracker.demoHint}
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-6 max-w-xl rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-center text-sm text-amber-900">
            {error}
          </div>
        )}

        {booking && (
          <div className="mt-8 rounded-2xl border border-[#DDD6CA] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFECE6] pb-5">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6A3A]">
                  {booking.booking_code}
                </p>
                <h3 className="font-display mt-1 text-2xl font-semibold text-[#141414]">
                  {booking.unit_type}
                </h3>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                  STATUS_BADGE[booking.status] ??
                  "border-stone-300 bg-stone-100 text-stone-800"
                }`}
              >
                {t.tracker.statusLabels[booking.status] ?? booking.status}
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                  {t.tracker.fields.guest}
                </p>
                <p className="mt-1 text-sm font-medium text-[#141414]">
                  {booking.guest_name}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                  {t.tracker.fields.dates}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#141414]">
                  <CalendarDays className="h-4 w-4 text-[#A6814C]" />
                  {booking.check_in} → {booking.check_out}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                  {t.tracker.fields.nightsGuests}
                </p>
                <p className="mt-1 text-sm font-medium text-[#141414]">
                  {booking.nights}{" "}
                  {lang === "fr"
                    ? booking.nights > 1
                      ? "nuits"
                      : "nuit"
                    : booking.nights > 1
                      ? "nights"
                      : "night"}{" "}
                  · {booking.guests} {t.residences.guestsWord}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                  {t.tracker.fields.total}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#141414]">
                  {formatXaf(booking.total_xaf, lang)}{" "}
                  <span className="font-normal text-[#8C6A3A]">
                    (~{formatEur(booking.total_xaf, lang)})
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                  {t.tracker.fields.airport}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#141414]">
                  <Plane className="h-4 w-4 text-[#A6814C]" />
                  {booking.airport_transfer
                    ? t.tracker.fields.yes
                    : t.tracker.fields.no}
                </p>
              </div>
              {booking.discount_pct > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A746B]">
                    {t.tracker.fields.discountApplied}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#A6814C]/15 px-2.5 py-0.5 text-xs font-semibold text-[#7A592A]">
                    <Sparkles className="h-3 w-3" />-{booking.discount_pct}%
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
