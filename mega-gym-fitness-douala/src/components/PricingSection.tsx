"use client";

import React, { useState } from "react";
import {
  Check,
  Sparkles,
  ArrowRight,
  Flame,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import {
  MEMBERSHIP_PLANS,
  SINGLE_PASSES,
  formatXaf,
  type BillingCycle,
  type PlanTier,
  type RecurringCycle,
} from "@/lib/catalog";
import { CYCLE_LABELS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

interface PricingSectionProps {
  onSelectPlan: (planTier: PlanTier, billingCycle: BillingCycle) => void;
}

const RECURRING_CYCLES: RecurringCycle[] = [
  "monthly",
  "quarterly",
  "semi_annual",
  "annual",
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { lang, t } = useLanguage();
  const [cycle, setCycle] = useState<RecurringCycle>("annual");

  return (
    <section
      id="tarifs"
      className="relative scroll-mt-20 border-t border-[#262A32] bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A44A]/35 bg-[#D4A44A]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.pricing.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Billing Cycle Switcher */}
        <div className="mt-10 flex flex-col items-center">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A5ACB8]">
            {t.pricing.cyclePrompt}
          </span>
          <div className="inline-grid w-full max-w-2xl grid-cols-2 gap-1.5 rounded-2xl border border-[#262A32] bg-[#14161A] p-1.5 sm:grid-cols-4">
            {RECURRING_CYCLES.map((item) => {
              const active = cycle === item;
              const isAnnual = item === "annual";
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCycle(item)}
                  className={`relative flex flex-col items-center justify-center rounded-xl px-3 py-3 text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? "bg-[#D4A44A] text-[#0B0C0E] shadow-[0_6px_24px_rgba(212,164,74,0.28)]"
                      : "text-[#C8CDD6] hover:bg-[#1B1E24] hover:text-[#F6F7F9]"
                  }`}
                >
                  <span>{CYCLE_LABELS[item][lang]}</span>
                  {isAnnual && (
                    <span
                      className={`mt-0.5 text-[10px] font-extrabold ${
                        active ? "text-[#0B0C0E]/80" : "text-[#D4A44A]"
                      }`}
                    >
                      {lang === "fr" ? "Meilleur Tarif" : "Best Value"}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2 Flagship Membership Tiers */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {MEMBERSHIP_PLANS.map((plan) => {
            const rate = plan.rates[cycle];
            const features = lang === "fr" ? plan.featuresFr : plan.featuresEn;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 transition ${
                  plan.featured
                    ? "border-2 border-[#D4A44A]/80 bg-gradient-to-b from-[#1B1914] via-[#14161A] to-[#0F1115] shadow-[0_24px_80px_rgba(212,164,74,0.14)]"
                    : "border border-[#262A32] bg-gradient-to-b from-[#16191F] to-[#111317] hover:border-[#D4A44A]/40"
                }`}
              >
                {plan.featured && (
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4A44A]/12 blur-3xl" />
                )}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] ${
                        plan.featured
                          ? "bg-[#D4A44A] text-[#0B0C0E]"
                          : "border border-[#262A32] bg-[#1B1E24] text-[#D4A44A]"
                      }`}
                    >
                      {plan.featured && <Flame className="h-3 w-3" />}
                      {lang === "fr" ? plan.badgeFr : plan.badgeEn}
                    </span>

                    {rate.savingsXaf > 0 && (
                      <span className="rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-[11px] font-bold text-emerald-300 tabular-nums">
                        {t.pricing.savePrefix} {formatXaf(rate.savingsXaf, lang)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-3xl">
                    {lang === "fr" ? plan.titleFr : plan.titleEn}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D4A44A]">
                    {lang === "fr" ? plan.subtitleFr : plan.subtitleEn}
                  </p>

                  {/* Pricing Readout */}
                  <div className="mt-6 border-y border-[#262A32]/90 py-6">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-4xl font-bold tracking-tight text-[#F6F7F9] tabular-nums sm:text-5xl">
                        {new Intl.NumberFormat(
                          lang === "fr" ? "fr-FR" : "en-US"
                        ).format(rate.monthlyEquivalentXaf)}
                      </span>
                      <span className="font-display text-lg font-semibold uppercase text-[#D4A44A]">
                        XAF {t.pricing.perMonth}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A5ACB8] tabular-nums">
                      <span>
                        {t.pricing.billedLabel} :{" "}
                        <strong className="text-[#F6F7F9]">
                          {formatXaf(rate.totalXaf, lang)}
                        </strong>{" "}
                        ({CYCLE_LABELS[cycle][lang]})
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-3">
                    {features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm text-[#D5DAE2]"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            plan.featured
                              ? "bg-[#D4A44A]/20 text-[#D4A44A]"
                              : "bg-[#262A32] text-[#D4A44A]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.planTier, cycle)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold uppercase tracking-wider transition ${
                    plan.featured
                      ? "bg-[#D4A44A] text-[#0B0C0E] shadow-[0_10px_30px_rgba(212,164,74,0.28)] hover:bg-[#E8C57B]"
                      : "border border-[#D4A44A]/50 bg-[#1B1E24] text-[#F6F7F9] hover:bg-[#D4A44A] hover:text-[#0B0C0E]"
                  }`}
                >
                  <span>{t.pricing.choosePlan}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Single Passes Strip */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D4A44A]">
                <Ticket className="h-4 w-4" />
                <span>{t.pricing.singlePassesTitle}</span>
              </div>
              <p className="mt-1 text-sm text-[#A5ACB8]">
                {t.pricing.singlePassesSubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SINGLE_PASSES.map((pass) => {
              const features =
                lang === "fr" ? pass.featuresFr : pass.featuresEn;
              return (
                <div
                  key={pass.id}
                  className="club-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4A44A]">
                          {lang === "fr" ? pass.durationFr : pass.durationEn}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[#F6F7F9]">
                          {lang === "fr" ? pass.titleFr : pass.titleEn}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#A5ACB8]">
                          {lang === "fr" ? pass.subtitleFr : pass.subtitleEn}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-xl border border-[#D4A44A]/35 bg-[#D4A44A]/10 px-3.5 py-2 text-right">
                        <div className="font-display text-2xl font-bold text-[#D4A44A] tabular-nums">
                          {formatXaf(pass.priceXaf, lang)}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-xs text-[#C8CDD6] sm:text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A44A]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(pass.planTier, "single_pass")}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#262A32] bg-[#1B1E24] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F6F7F9] transition hover:border-[#D4A44A] hover:bg-[#D4A44A] hover:text-[#0B0C0E]"
                  >
                    <span>{t.pricing.choosePass}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Server-Authoritative Note */}
        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#A5ACB8]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4A44A]" />
          <span>{t.pricing.serverVerifiedNote}</span>
        </div>
      </div>
    </section>
  );
}
