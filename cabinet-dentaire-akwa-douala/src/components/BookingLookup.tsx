"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Baby,
  Calendar,
  Clock,
  MessageCircle,
  Search,
  User,
} from "lucide-react";
import {
  buildWhatsAppQuickLink,
  formatXaf,
  SAMPLE_BOOKING_CODES,
  type AppointmentRecord,
  type AppointmentStatus,
} from "@/lib/clinic-data";
import { useLanguage } from "./LanguageProvider";

interface BookingLookupProps {
  externalCode?: string | null;
}

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: "border-[#B79056]/35 bg-[#FBF6EE] text-[#8B6428]",
  confirmed: "border-[#0E6B6B]/30 bg-[#ECF5F3] text-[#0E6B6B]",
  completed: "border-[#13222E]/20 bg-[#13222E] text-white",
  cancelled: "border-[#B8383B]/25 bg-[#FDF2F2] text-[#902528]",
};

export function BookingLookup({ externalCode }: BookingLookupProps) {
  const { lang, t } = useLanguage();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AppointmentRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const performLookup = async (targetCode: string) => {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) return;
    setCode(trimmed);
    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const response = await fetch(
        `/api/appointments/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();
      if (!response.ok || !data.found) {
        setErrorMsg(data.error ?? t.lookup.notFoundTitle);
        return;
      }
      setResult(data.appointment);
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Impossible de vérifier votre rendez-vous pour le moment."
          : "Unable to look up your appointment right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalCode) {
      void performLookup(externalCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(code);
  };

  return (
    <section
      id="suivi"
      className="scroll-mt-24 border-t border-[#13222E]/8 bg-[#ECF5F3]/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0E6B6B] uppercase">
            <span className="h-px w-6 bg-[#B79056]" />
            {t.lookup.eyebrow}
            <span className="h-px w-6 bg-[#B79056]" />
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#13222E] sm:text-5xl">
            {t.lookup.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#4E606E]">
            {t.lookup.subtitle}
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#0E6B6B]/15 bg-white p-6 shadow-[0_20px_55px_-30px_rgba(19,34,46,0.18)] sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0E6B6B]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={t.lookup.placeholder}
                aria-label={t.lookup.placeholder}
                className="w-full rounded-full border border-[#13222E]/15 bg-[#FAFBFC] py-3.5 pr-4 pl-11 font-mono text-sm font-semibold tracking-wider text-[#13222E] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-[#4E606E]/60 focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E6B6B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#094E4E] disabled:opacity-60 cursor-pointer"
            >
              {loading ? t.lookup.searching : t.lookup.searchButton}
            </button>
          </form>

          {/* 1-Click Sample Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-[#4E606E]">
              {t.lookup.samplesLabel}
            </span>
            {SAMPLE_BOOKING_CODES.map((sample) => (
              <button
                key={sample.code}
                type="button"
                onClick={() => void performLookup(sample.code)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0E6B6B]/20 bg-[#ECF5F3]/75 px-3 py-1 font-mono text-xs font-semibold text-[#0E6B6B] transition hover:border-[#0E6B6B] hover:bg-[#ECF5F3] cursor-pointer"
              >
                <span>{sample.code}</span>
                <span className="font-sans text-[11px] font-medium text-[#4E606E]">
                  ({lang === "fr" ? sample.labelFr : sample.labelEn})
                </span>
              </button>
            ))}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-[#B8383B]/20 bg-[#FDF2F2] p-4 text-sm text-[#902528]"
            >
              <p className="font-semibold">{t.lookup.notFoundTitle}</p>
              <p className="mt-1 text-xs text-[#902528]/85">{errorMsg}</p>
            </div>
          )}

          {result && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#13222E]/10 bg-[#FAFBFC]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#13222E]/8 bg-white px-5 py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-base font-bold tracking-wider text-[#13222E]">
                    {result.booking_code}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${
                      STATUS_STYLES[result.status]
                    }`}
                  >
                    {t.statuses[result.status]}
                  </span>
                  {result.is_urgent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B8383B] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
                      <AlertTriangle className="h-3 w-3" />
                      {t.lookup.urgentBadge}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF5F3] px-3 py-1 text-xs font-semibold text-[#0E6B6B]">
                  {result.patient_type === "child" ? (
                    <>
                      <Baby className="h-3.5 w-3.5" />
                      {t.lookup.pediatricBadge}
                    </>
                  ) : (
                    <>
                      <User className="h-3.5 w-3.5" />
                      {t.lookup.adultBadge}
                    </>
                  )}
                </span>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#4E606E] uppercase">
                    {t.lookup.patientLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#13222E]">
                    {result.patient_name}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#4E606E] uppercase">
                    {t.lookup.treatmentLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#13222E]">
                    {result.treatment_name}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#4E606E] uppercase">
                    {t.lookup.scheduleLabel}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#13222E]">
                    <Calendar className="h-3.5 w-3.5 text-[#0E6B6B]" />
                    {result.preferred_date}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#0E6B6B]">
                    <Clock className="h-3 w-3" />
                    {result.preferred_time}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#4E606E] uppercase">
                    {t.lookup.feeLabel}
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold text-[#13222E]">
                    {formatXaf(result.estimated_fee_xaf, lang)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#13222E]/8 bg-white px-5 py-3.5">
                <p className="text-xs text-[#4E606E]">
                  62 Rue Boué de Lapeyrère / Rue Mermoz (derrière Drugstore), Akwa
                </p>
                <a
                  href={buildWhatsAppQuickLink(lang, result.is_urgent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E6B6B] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {t.lookup.whatsappHelp}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
