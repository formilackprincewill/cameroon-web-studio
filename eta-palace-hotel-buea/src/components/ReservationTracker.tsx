"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  BedDouble,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Users,
  XCircle,
} from "lucide-react";
import { formatXaf, type Language } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import type { BookingRecord } from "@/lib/validation";

interface ReservationTrackerProps {
  lang: Language;
  externalCode?: string | null;
}

const STATUS_BADGE_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  checked_in: "bg-sky-100 text-sky-900 border-sky-300",
  completed: "bg-[#2E3B4E]/15 text-[#2E3B4E] border-[#2E3B4E]/30",
  cancelled: "bg-rose-100 text-rose-900 border-rose-300",
};

export function ReservationTracker({
  lang,
  externalCode,
}: ReservationTrackerProps) {
  const t = getDictionary(lang).tracker;
  const [codeInput, setCodeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BookingRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const performLookup = useCallback(
    async (rawCode: string) => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) return;

      setCodeInput(cleaned);
      setLoading(true);
      setErrorMsg(null);
      setResult(null);

      try {
        const res = await fetch(
          `/api/bookings/lookup?code=${encodeURIComponent(cleaned)}`
        );
        const data = await res.json();
        if (!res.ok) {
          setErrorMsg(res.status === 404 ? t.notFound : data?.error || t.notFound);
          return;
        }
        setResult(data.booking as BookingRecord);
      } catch {
        setErrorMsg(t.notFound);
      } finally {
        setLoading(false);
      }
    },
    [t.notFound]
  );

  useEffect(() => {
    if (externalCode) {
      performLookup(externalCode);
    }
  }, [externalCode, performLookup]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(codeInput);
  }

  const statusKey = (result?.status ?? "pending") as keyof typeof t.statusLabels;
  const statusLabel =
    t.statusLabels[statusKey] ?? result?.status ?? "Pending";

  return (
    <section id="track" className="py-20 lg:py-24 bg-[#F8F6F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1417]">
            {t.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C5350] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-lg border border-[#1D1417]/10">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#B68938] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.folioLabel}
                className="w-full rounded-xl bg-[#F8F6F2] border border-[#1D1417]/15 pl-12 pr-4 py-3.5 text-sm font-mono uppercase tracking-wider text-[#1D1417] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#5C5350]/60 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || codeInput.trim().length < 4}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#1D1417] hover:bg-[#2A1E22] disabled:opacity-50 text-[#F8F6F2] font-semibold text-sm transition cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D4AA5A]" />
                  {t.searching}
                </>
              ) : (
                t.searchBtn
              )}
            </button>
          </form>

          {/* 1-Click Live Test Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="text-[#5C5350] font-medium">{t.tryDemo}</span>
            <button
              type="button"
              onClick={() => performLookup("EPH-2026-701")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFECE6] hover:bg-[#1D1417] hover:text-[#F8F6F2] text-[#1D1417] font-mono font-semibold border border-[#1D1417]/15 transition cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#B68938]" />
              {t.demoConference}
            </button>
            <button
              type="button"
              onClick={() => performLookup("EPH-2026-702")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFECE6] hover:bg-[#1D1417] hover:text-[#F8F6F2] text-[#1D1417] font-mono font-semibold border border-[#1D1417]/15 transition cursor-pointer"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#B68938]" />
              {t.demoRoom}
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-start gap-2.5"
            >
              <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {result && (
            <div className="mt-6 rounded-2xl bg-[#F8F6F2] border border-[#B68938]/35 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#1D1417]/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-lg font-bold text-[#1D1417] tracking-wider">
                      {result.booking_code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#2E3B4E] text-[#F8F6F2]">
                      {result.booking_kind === "conference" ? (
                        <>
                          <Building2 className="w-3 h-3 text-[#D4AA5A]" />
                          {t.kindConference}
                        </>
                      ) : (
                        <>
                          <BedDouble className="w-3 h-3 text-[#D4AA5A]" />
                          {t.kindRoom}
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1D1417] mt-2">
                    {result.selection_name}
                  </h3>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                    STATUS_BADGE_STYLES[result.status] ??
                    STATUS_BADGE_STYLES.pending
                  }`}
                >
                  {result.status === "confirmed" ||
                  result.status === "checked_in" ||
                  result.status === "completed" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                  {statusLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-5 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5C5350]">
                    {t.guestLabel}
                  </p>
                  <p className="font-semibold text-[#1D1417] mt-1">
                    {result.guest_name}
                  </p>
                  {result.organization && (
                    <p className="text-xs text-[#2E3B4E] font-medium mt-0.5">
                      {result.organization}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5C5350]">
                    {t.datesLabel}
                  </p>
                  <p className="font-semibold text-[#1D1417] mt-1 inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B68938]" />
                    {result.check_in}
                    {result.check_out ? ` → ${result.check_out}` : ""}
                  </p>
                  <p className="text-xs text-[#5C5350] mt-0.5">
                    {result.nights_or_days}{" "}
                    {result.booking_kind === "room"
                      ? lang === "fr"
                        ? "nuit(s)"
                        : "night(s)"
                      : lang === "fr"
                        ? "jour(s)"
                        : "day(s)"}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5C5350]">
                    {lang === "fr" ? "Participants / Hôtes" : "Guests / Attendees"}
                  </p>
                  <p className="font-semibold text-[#1D1417] mt-1 inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#B68938]" />
                    {result.guests}
                  </p>
                  <p className="text-xs text-[#5C5350] mt-0.5 uppercase">
                    {lang === "fr" ? "Langue" : "Language"}:{" "}
                    {result.preferred_language}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5C5350]">
                    {t.totalLabel}
                  </p>
                  <p className="font-display text-xl font-bold text-[#1D1417] mt-1">
                    {formatXaf(result.total_xaf, lang)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
