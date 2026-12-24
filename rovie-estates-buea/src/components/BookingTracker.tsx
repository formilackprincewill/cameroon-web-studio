"use client";

import React, { useState } from "react";
import {
  Calendar,
  Dumbbell,
  Search,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  formatMoney,
  formatSecondaryMoney,
  type Currency,
  type Language,
} from "@/lib/apartments";
import type { Dictionary } from "@/lib/i18n";

interface BookingTrackerProps {
  lang: Language;
  currency: Currency;
  dict: Dictionary["tracker"];
}

interface LookupRecord {
  booking_code?: string;
  guest_name?: string;
  guest_origin?: string;
  apartment_type?: string;
  check_in?: string;
  check_out?: string;
  nights?: number;
  guests?: number;
  discount_pct?: number;
  total_xaf?: number;
  spa_or_gym_addon?: boolean;
  status?: string;
}

const SAMPLE_CODES = ["RVE-2026-1001", "RVE-2026-1002"] as const;

function getStatusClasses(status?: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-mt/15 text-emerald-mt border-emerald-mt/30";
    case "checked_in":
      return "bg-sky-100 text-sky-900 border-sky-300";
    case "completed":
      return "bg-charcoal/10 text-charcoal border-charcoal/20";
    case "cancelled":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-bronze/15 text-bronze border-bronze/35";
  }
}

export default function BookingTracker({
  lang,
  currency,
  dict,
}: BookingTrackerProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LookupRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;

    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/bookings/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data?.found) {
        setErrorMsg(dict.notFound);
        return;
      }
      setResult(data.booking as LookupRecord);
    } catch {
      setErrorMsg(dict.notFound);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusKey = result?.status ?? "pending";
  const statusLabel = dict.statusLabels[statusKey] ?? statusKey;

  return (
    <section id="track" className="scroll-mt-24 bg-ivory py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-travertine bg-white p-6 shadow-[0_18px_50px_-30px_rgba(23,28,27,0.16)] sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
              {dict.eyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-charcoal sm:text-4xl">
              {dict.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-muted">
              {dict.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-charcoal-muted" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={dict.placeholder}
                aria-label={dict.placeholder}
                className="w-full rounded-full border border-travertine-strong bg-ivory-soft py-3.5 pr-4 pl-11 font-mono text-sm uppercase text-charcoal placeholder:font-sans placeholder:normal-case placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
              />
            </div>
            <button
              type="submit"
              disabled={loading || code.trim().length < 5}
              className="rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-ivory transition hover:bg-emerald-mt disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? dict.searching : dict.searchCta}
            </button>
          </form>

          {/* Sample Test Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-charcoal-muted">
            <span>{dict.demoLabel}</span>
            {SAMPLE_CODES.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => void lookupCode(sample)}
                className="rounded-full border border-travertine-strong bg-ivory px-3 py-1 font-mono text-xs font-medium text-emerald-mt transition hover:border-emerald-mt hover:bg-emerald-mt hover:text-ivory"
              >
                {sample}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mx-auto mt-6 max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-center text-sm text-amber-900"
            >
              {errorMsg}
            </div>
          )}

          {result && (
            <div className="mt-8 rounded-2xl border border-travertine bg-ivory-soft p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-travertine pb-4">
                <div>
                  <span className="font-mono text-lg font-bold tracking-wider text-emerald-mt">
                    {result.booking_code ?? code}
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {typeof result.discount_pct === "number" &&
                      result.discount_pct > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-mt/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-mt">
                          <Sparkles className="h-3 w-3" />
                          {dict.discountBadge.replace(
                            "{pct}",
                            String(result.discount_pct)
                          )}
                        </span>
                      )}
                    {result.spa_or_gym_addon && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-bronze/15 px-2.5 py-0.5 text-[11px] font-semibold text-bronze">
                        <Dumbbell className="h-3 w-3" />
                        {dict.spaBadge}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${getStatusClasses(
                    result.status
                  )}`}
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  {statusLabel}
                </span>
              </div>

              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs font-medium text-charcoal-muted">
                    {dict.guestLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-charcoal">
                    {result.guest_name ?? "—"}
                  </dd>
                  {result.guest_origin && (
                    <p className="text-xs text-charcoal-muted">
                      {result.guest_origin}
                    </p>
                  )}
                </div>
                <div>
                  <dt className="text-xs font-medium text-charcoal-muted">
                    {dict.residenceLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-charcoal">
                    {result.apartment_type ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-charcoal-muted">
                    {dict.datesLabel}
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-semibold text-charcoal">
                    <Calendar className="h-3.5 w-3.5 text-bronze" />
                    <span>
                      {result.check_in ?? "—"} → {result.check_out ?? "—"}
                    </span>
                  </dd>
                  {result.nights && (
                    <p className="text-xs text-charcoal-muted">
                      {result.nights} {lang === "fr" ? "nuits" : "nights"}
                    </p>
                  )}
                </div>
                <div>
                  <dt className="text-xs font-medium text-charcoal-muted">
                    {dict.totalLabel}
                  </dt>
                  <dd className="mt-1 font-bold text-emerald-mt">
                    {typeof result.total_xaf === "number"
                      ? formatMoney(result.total_xaf, currency, lang)
                      : "—"}
                  </dd>
                  {typeof result.total_xaf === "number" && (
                    <p className="text-xs text-charcoal-muted">
                      {formatSecondaryMoney(result.total_xaf, currency, lang)}
                    </p>
                  )}
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
