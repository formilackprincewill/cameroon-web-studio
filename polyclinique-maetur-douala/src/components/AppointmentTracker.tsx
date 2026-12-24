"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Loader2,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { CLINIC_INFO, formatXaf } from "@/lib/clinic-data";
import type { StudioRecord } from "@/lib/types";
import { useLanguage } from "./LanguageContext";

interface AppointmentTrackerProps {
  externalCode?: string;
  externalNonce?: number;
}

const PROGRESS_STEPS = ["pending", "confirmed", "in_progress", "completed"] as const;

export function AppointmentTracker({
  externalCode,
  externalNonce,
}: AppointmentTrackerProps) {
  const { lang, t } = useLanguage();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<StudioRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const performLookup = useCallback(
    async (targetCode: string) => {
      const cleaned = targetCode.trim().toUpperCase();
      if (!cleaned) return;
      setCode(cleaned);
      setLoading(true);
      setErrorMsg(null);
      setRecord(null);

      try {
        const res = await fetch(
          `/api/records/lookup?code=${encodeURIComponent(cleaned)}`
        );
        const payload = await res.json();
        if (!res.ok || !payload.found || !payload.record) {
          setErrorMsg(t.tracker.notFound);
          return;
        }
        setRecord(payload.record as StudioRecord);
      } catch {
        setErrorMsg(
          lang === "fr"
            ? "Service de suivi momentanément indisponible. Contactez le +237 6 99 68 15 33."
            : "Lookup temporarily unavailable. Please call +237 6 99 68 15 33."
        );
      } finally {
        setLoading(false);
      }
    },
    [lang, t.tracker.notFound]
  );

  useEffect(() => {
    if (externalCode) {
      void performLookup(externalCode);
    }
  }, [externalCode, externalNonce, performLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(code);
  };

  const statusKey = (record?.status ?? "pending") as keyof typeof t.statuses;
  const activeStepIndex = PROGRESS_STEPS.indexOf(
    (record?.status as (typeof PROGRESS_STEPS)[number]) ?? "pending"
  );
  const isCancelled = record?.status === "cancelled";

  return (
    <section id="suivi" className="scroll-mt-24 border-y border-[#0B2545]/10 bg-[#EBF4F8]/70 py-18 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
            {t.tracker.eyebrow}
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-bold tracking-tight text-[#0B2545]">
            {t.tracker.title}
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.tracker.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#0B2545]/10 bg-white p-3 shadow-sm sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={t.tracker.placeholder}
              aria-label={t.tracker.title}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-[#0B2545] placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#0E7C7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0E7C7B] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t.tracker.searching}
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                {t.tracker.searchBtn}
              </>
            )}
          </button>
        </form>

        {/* Demo Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="font-medium text-slate-600">{t.tracker.demoLabel}</span>
          {CLINIC_INFO.demoCodes.map((demoCode) => (
            <button
              key={demoCode}
              type="button"
              onClick={() => void performLookup(demoCode)}
              className="rounded-full border border-[#0E7C7B]/30 bg-white px-3 py-1 font-mono text-xs font-bold text-[#0B2545] shadow-2xs transition hover:border-[#0E7C7B] hover:bg-[#0E7C7B] hover:text-white cursor-pointer"
            >
              {demoCode}
            </button>
          ))}
        </div>

        {/* Error */}
        {errorMsg && (
          <div
            role="alert"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#C83E3B]/25 bg-white px-5 py-4 text-sm font-medium text-[#C83E3B] shadow-2xs"
          >
            <XCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Result Card */}
        {record && (
          <div className="mt-6 rounded-2xl border border-[#0B2545]/12 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-lg font-extrabold tracking-wider text-[#0B2545]">
                  {record.booking_code}
                </span>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-xs font-bold ${
                      isCancelled
                        ? "bg-[#C83E3B]/10 text-[#C83E3B]"
                        : record.status === "completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : record.status === "confirmed" || record.status === "in_progress"
                        ? "bg-[#0E7C7B]/10 text-[#0E7C7B]"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {t.statuses[statusKey] ?? record.status}
                  </span>
                  {record.metadata?.urgent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E3B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      <AlertTriangle className="h-3 w-3" />
                      {t.tracker.labels.urgent}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-slate-500">
                  {t.tracker.labels.fee}
                </p>
                <p className="font-serif-display text-xl font-bold text-[#0E7C7B]">
                  {formatXaf(Number(record.total_xaf || 0), lang)}
                </p>
              </div>
            </div>

            {/* Stepper */}
            {!isCancelled && (
              <div className="mt-5 grid grid-cols-4 gap-2">
                {PROGRESS_STEPS.map((step, idx) => {
                  const done = activeStepIndex >= idx;
                  return (
                    <div key={step} className="text-center">
                      <div
                        className={`h-2 rounded-full transition ${
                          done ? "bg-[#0E7C7B]" : "bg-slate-200"
                        }`}
                      />
                      <p
                        className={`mt-1.5 text-[11px] font-semibold ${
                          done ? "text-[#0B2545]" : "text-slate-400"
                        }`}
                      >
                        {t.statuses[step]}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {t.tracker.labels.patient}
                </dt>
                <dd className="mt-0.5 font-semibold text-[#0B2545]">
                  {record.customer_name}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {t.tracker.labels.department}
                </dt>
                <dd className="mt-0.5 font-semibold text-[#0B2545]">
                  {record.metadata?.department || record.selection_title}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {t.tracker.labels.schedule}
                </dt>
                <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#0B2545]">
                  <CalendarClock className="h-3.5 w-3.5 text-[#0E7C7B]" />
                  {record.scheduled_date} · {record.scheduled_time}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  {t.tracker.labels.insurance}
                </dt>
                <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#0E7C7B]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {record.metadata?.insurance || "Paiement Direct"}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
