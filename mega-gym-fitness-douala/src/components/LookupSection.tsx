"use client";

import React, { useState } from "react";
import {
  Search,
  Loader2,
  AlertCircle,
  BadgeCheck,
  MessageCircle,
  Ticket,
} from "lucide-react";
import {
  CLUB_PROFILE,
  formatXaf,
  type BillingCycle,
} from "@/lib/catalog";
import { CYCLE_LABELS, STATUS_LABELS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

interface LookupRecord {
  booking_code?: string;
  member_name?: string;
  member_phone?: string;
  plan_tier?: string;
  billing_cycle?: BillingCycle;
  start_date?: string;
  fitness_goal?: string | null;
  total_xaf?: number;
  status?: string;
}

const DEMO_CODES = ["MGF-2026-901", "MGF-2026-902"] as const;

const STATUS_STYLE: Record<string, string> = {
  pending: "border-amber-500/45 bg-amber-500/15 text-amber-300",
  confirmed: "border-sky-500/45 bg-sky-500/15 text-sky-300",
  active: "border-emerald-500/45 bg-emerald-500/15 text-emerald-300",
  completed: "border-[#D4A44A]/50 bg-[#D4A44A]/15 text-[#E8C57B]",
  cancelled: "border-rose-500/45 bg-rose-500/15 text-rose-300",
};

export function LookupSection() {
  const { lang, t } = useLanguage();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  const performLookup = async (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/enrollments/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.enrollment) {
        setErrorMsg(data?.error || t.lookup.notFound);
        return;
      }
      setRecord(data.enrollment as LookupRecord);
    } catch {
      setErrorMsg(t.lookup.notFound);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(code);
  };

  const statusKey = (record?.status ?? "pending").toLowerCase();
  const statusBadgeClass =
    STATUS_STYLE[statusKey] ??
    "border-[#262A32] bg-[#1B1E24] text-[#C8CDD6]";
  const statusLabel = STATUS_LABELS[statusKey]?.[lang] ?? statusKey;

  return (
    <section
      id="suivi"
      className="scroll-mt-20 border-t border-[#262A32] bg-[#0F1115] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
            <Ticket className="h-4 w-4" />
            <span>{t.lookup.eyebrow}</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-4xl">
            {t.lookup.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A5ACB8]">
            {t.lookup.subtitle}
          </p>
        </div>

        {/* Search Card */}
        <div className="mt-8 rounded-3xl border border-[#262A32] bg-[#14161A] p-6 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A5ACB8]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={t.lookup.inputPlaceholder}
                aria-label={t.lookup.title}
                className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] py-3.5 pl-11 pr-4 font-display text-base uppercase tracking-wider text-[#F6F7F9] placeholder:font-sans placeholder:text-sm placeholder:normal-case placeholder:tracking-normal placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0C0E] transition hover:bg-[#E8C57B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.lookup.buttonLoading}</span>
                </>
              ) : (
                <span>{t.lookup.buttonIdle}</span>
              )}
            </button>
          </form>

          {/* 1-Click Test Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#A5ACB8]">
            <span>{t.lookup.demoHint}</span>
            {DEMO_CODES.map((demo) => (
              <button
                key={demo}
                type="button"
                onClick={() => void performLookup(demo)}
                className="rounded-full border border-[#D4A44A]/35 bg-[#D4A44A]/10 px-3 py-1 font-display text-xs font-semibold tracking-wider text-[#E8C57B] transition hover:border-[#D4A44A] hover:bg-[#D4A44A] hover:text-[#0B0C0E]"
              >
                {demo}
              </button>
            ))}
          </div>

          {/* Error */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Result Pass Card */}
          {record && (
            <div className="mt-6 rounded-2xl border border-[#D4A44A]/45 bg-[#0B0C0E] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A32] pb-4">
                <div className="flex items-center gap-2.5">
                  <BadgeCheck className="h-5 w-5 text-[#D4A44A]" />
                  <span className="font-display text-2xl font-bold tracking-wider text-[#D4A44A]">
                    {record.booking_code ?? code}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${statusBadgeClass}`}
                >
                  {statusLabel}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                    {t.lookup.fieldMember}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#F6F7F9]">
                    {record.member_name || "—"}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                    {t.lookup.fieldTotal}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-bold text-[#D4A44A] tabular-nums">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf, lang)
                      : "—"}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                    {t.lookup.fieldStart}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E2E6ED] tabular-nums">
                    {record.start_date || "—"}
                  </dd>
                </div>

                <div className="sm:col-span-2">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                    {t.lookup.fieldPlan}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E2E6ED]">
                    {record.plan_tier || "—"}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                    {t.lookup.fieldCycle}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#E2E6ED]">
                    {record.billing_cycle && CYCLE_LABELS[record.billing_cycle]
                      ? CYCLE_LABELS[record.billing_cycle][lang]
                      : record.billing_cycle || "—"}
                  </dd>
                </div>

                {record.fitness_goal && (
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                      {t.lookup.fieldGoal}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#E2E6ED]">
                      {record.fitness_goal}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 border-t border-[#262A32] pt-4">
                <a
                  href={`${CLUB_PROFILE.whatsappUrl}?text=${encodeURIComponent(
                    lang === "fr"
                      ? `Bonjour Mega Gym Fitness, je souhaite un suivi pour mon code pass ${record.booking_code ?? code}.`
                      : `Hello Mega Gym Fitness, I would like an update on my pass code ${record.booking_code ?? code}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4A44A] transition hover:text-[#E8C57B]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.lookup.whatsappHelp}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
