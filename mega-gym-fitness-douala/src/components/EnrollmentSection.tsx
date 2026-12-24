"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Loader2,
  ShieldCheck,
  Sparkles,
  Calendar,
  MapPin,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import {
  CLUB_PROFILE,
  FITNESS_GOALS,
  MEMBERSHIP_PLANS,
  SINGLE_PASSES,
  formatXaf,
  isSinglePassPlan,
  resolvePlanPriceXaf,
  type BillingCycle,
  type PlanTier,
  type RecurringCycle,
} from "@/lib/catalog";
import { CYCLE_LABELS } from "@/lib/i18n";
import { useLanguage } from "./LanguageContext";

interface EnrollmentSectionProps {
  selectedPlan: PlanTier;
  selectedCycle: BillingCycle;
  selectedGoal: string;
  selectionPulse: number;
  onPlanChange: (plan: PlanTier, cycle: BillingCycle) => void;
  onGoalChange: (goal: string) => void;
}

interface CreatedEnrollment {
  booking_code: string;
  member_name: string;
  member_phone: string;
  member_email: string | null;
  plan_tier: string;
  billing_cycle: BillingCycle;
  start_date: string;
  fitness_goal: string | null;
  total_xaf: number;
  status: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function EnrollmentSection({
  selectedPlan,
  selectedCycle,
  selectedGoal,
  selectionPulse,
  onPlanChange,
  onGoalChange,
}: EnrollmentSectionProps) {
  const { lang, t } = useLanguage();

  const [startDate, setStartDate] = useState<string>(() => getTodayIsoDate());
  const [memberName, setMemberName] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedEnrollment | null>(null);
  const [copied, setCopied] = useState(false);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (selectionPulse > 0) {
      setCreated(null);
      setErrorMsg(null);
      setHighlight(true);
      const timer = window.setTimeout(() => setHighlight(false), 1200);
      return () => window.clearTimeout(timer);
    }
  }, [selectionPulse]);

  const singlePass = isSinglePassPlan(selectedPlan);
  const effectiveCycle: BillingCycle = singlePass
    ? "single_pass"
    : selectedCycle === "single_pass"
    ? "monthly"
    : selectedCycle;

  const computedTotalXaf = useMemo(() => {
    return resolvePlanPriceXaf(selectedPlan, effectiveCycle) ?? 0;
  }, [selectedPlan, effectiveCycle]);

  const selectedPlanSavings = useMemo(() => {
    if (singlePass || effectiveCycle === "single_pass") return 0;
    const plan = MEMBERSHIP_PLANS.find((p) => p.planTier === selectedPlan);
    return plan?.rates[effectiveCycle as RecurringCycle]?.savingsXaf ?? 0;
  }, [selectedPlan, effectiveCycle, singlePass]);

  const handlePlanSelect = (nextPlan: PlanTier) => {
    if (isSinglePassPlan(nextPlan)) {
      onPlanChange(nextPlan, "single_pass");
    } else {
      const nextCycle: BillingCycle =
        effectiveCycle === "single_pass" ? "monthly" : effectiveCycle;
      onPlanChange(nextPlan, nextCycle);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          member_name: memberName,
          member_phone: memberPhone,
          member_email: memberEmail.trim() || null,
          plan_tier: selectedPlan,
          billing_cycle: effectiveCycle,
          start_date: startDate,
          fitness_goal: selectedGoal || null,
          preferred_language: lang,
          notes: notes.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || t.enroll.errorFallback);
        return;
      }

      setCreated(data.enrollment as CreatedEnrollment);
    } catch {
      setErrorMsg(t.enroll.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!created?.booking_code) return;
    try {
      await navigator.clipboard.writeText(created.booking_code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const buildWhatsAppActivationHref = (record: CreatedEnrollment) => {
    const textFr = `Bonjour Mega Gym Fitness (B'ssadi Galleries) ! Je viens de pré-enregistrer mon inscription en ligne.\n• Code Pass : ${record.booking_code}\n• Nom : ${record.member_name}\n• Formule : ${record.plan_tier}\n• Périodicité : ${CYCLE_LABELS[record.billing_cycle].fr}\n• Démarrage : ${record.start_date}\n• Total officiel : ${formatXaf(record.total_xaf, "fr")}\nMerci d'activer mon accès membre.`;
    const textEn = `Hello Mega Gym Fitness (B'ssadi Galleries)! I just completed my online pre-enrollment.\n• Pass Code: ${record.booking_code}\n• Name: ${record.member_name}\n• Plan: ${record.plan_tier}\n• Cycle: ${CYCLE_LABELS[record.billing_cycle].en}\n• Start Date: ${record.start_date}\n• Official Total: ${formatXaf(record.total_xaf, "en")}\nPlease activate my member pass.`;
    return `${CLUB_PROFILE.whatsappUrl}?text=${encodeURIComponent(
      lang === "fr" ? textFr : textEn
    )}`;
  };

  return (
    <section
      id="inscrire"
      className="scroll-mt-20 border-t border-[#262A32] bg-[#0B0C0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A44A]/35 bg-[#D4A44A]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.enroll.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
            {t.enroll.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
            {t.enroll.subtitle}
          </p>
        </div>

        {/* Success Digital Pass View */}
        {created ? (
          <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border-2 border-[#D4A44A]/75 bg-gradient-to-br from-[#1C1A14] via-[#14161A] to-[#0E1014] p-7 shadow-[0_24px_90px_rgba(212,164,74,0.18)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262A32] pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/40">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-400">
                    {t.enroll.successBadge}
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F6F7F9]">
                    {t.enroll.successTitle}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-[#D4A44A]/40 bg-[#D4A44A]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E8C57B]">
                B&apos;ssadi Galleries
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#C8CDD6]">
              {t.enroll.successDesc}
            </p>

            {/* Official Pass Code Box */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4A44A]/45 bg-[#0B0C0E]/90 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A5ACB8]">
                  {t.enroll.codeLabel}
                </div>
                <div className="mt-1 font-display text-3xl font-bold tracking-[0.12em] text-[#D4A44A] tabular-nums sm:text-4xl">
                  {created.booking_code}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 rounded-xl border border-[#262A32] bg-[#14161A] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F6F7F9] transition hover:border-[#D4A44A] hover:text-[#D4A44A]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-400">{t.enroll.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.enroll.copyCode}</span>
                  </>
                )}
              </button>
            </div>

            {/* Pass Breakdown */}
            <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#262A32] bg-[#14161A]/75 p-5 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                  {t.lookup.fieldMember}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#F6F7F9]">
                  {created.member_name} · {created.member_phone}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                  {t.lookup.fieldTotal}
                </dt>
                <dd className="mt-1 font-display text-xl font-bold text-[#D4A44A] tabular-nums">
                  {formatXaf(created.total_xaf, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                  {t.lookup.fieldPlan}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#E2E6ED]">
                  {created.plan_tier}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                  {t.lookup.fieldStart} / {t.lookup.fieldCycle}
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#E2E6ED]">
                  {created.start_date} · {CYCLE_LABELS[created.billing_cycle][lang]}
                </dd>
              </div>
            </dl>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppActivationHref(created)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0C0E] shadow-[0_12px_32px_rgba(212,164,74,0.28)] transition hover:bg-[#E8C57B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {t.enroll.whatsappActivate} ({CLUB_PROFILE.phoneDisplay})
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCreated(null);
                  setMemberName("");
                  setMemberPhone("");
                  setMemberEmail("");
                  setNotes("");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#262A32] bg-[#14161A] px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#C8CDD6] transition hover:border-[#D4A44A]/50 hover:text-[#F6F7F9]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.enroll.newEnrollment}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Enrollment Form + Sticky Summary */
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmit}
              className={`rounded-3xl border bg-[#14161A] p-6 transition sm:p-8 lg:col-span-8 ${
                highlight
                  ? "border-[#D4A44A] shadow-[0_0_40px_rgba(212,164,74,0.2)]"
                  : "border-[#262A32]"
              }`}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Plan Selector */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-plan"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#D4A44A]"
                  >
                    {t.enroll.planLabel} *
                  </label>
                  <select
                    id="enroll-plan"
                    value={selectedPlan}
                    onChange={(e) => handlePlanSelect(e.target.value as PlanTier)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm font-medium text-[#F6F7F9] focus:border-[#D4A44A] focus:outline-none"
                  >
                    <optgroup
                      label={lang === "fr" ? "Abonnements Club" : "Club Memberships"}
                    >
                      {MEMBERSHIP_PLANS.map((p) => (
                        <option key={p.id} value={p.planTier}>
                          {p.planTier}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup
                      label={
                        lang === "fr"
                          ? "Pass Journée & Séance Hammam"
                          : "Day Pass & Hammam Session"
                      }
                    >
                      {SINGLE_PASSES.map((p) => (
                        <option key={p.id} value={p.planTier}>
                          {p.planTier} — {formatXaf(p.priceXaf, lang)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {/* Billing Cycle */}
                <div>
                  <label
                    htmlFor="enroll-cycle"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.cycleLabel} *
                  </label>
                  <select
                    id="enroll-cycle"
                    value={effectiveCycle}
                    disabled={singlePass}
                    onChange={(e) =>
                      onPlanChange(selectedPlan, e.target.value as BillingCycle)
                    }
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm font-medium text-[#F6F7F9] focus:border-[#D4A44A] focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {singlePass ? (
                      <option value="single_pass">
                        {CYCLE_LABELS.single_pass[lang]}
                      </option>
                    ) : (
                      (
                        ["monthly", "quarterly", "semi_annual", "annual"] as RecurringCycle[]
                      ).map((c) => (
                        <option key={c} value={c}>
                          {CYCLE_LABELS[c][lang]} —{" "}
                          {formatXaf(resolvePlanPriceXaf(selectedPlan, c) ?? 0, lang)}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                {/* Preferred Start Date */}
                <div>
                  <label
                    htmlFor="enroll-start-date"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.startDateLabel} *
                  </label>
                  <input
                    id="enroll-start-date"
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm text-[#F6F7F9] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>

                {/* Fitness Goal */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-goal"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.goalLabel}
                  </label>
                  <select
                    id="enroll-goal"
                    value={selectedGoal}
                    onChange={(e) => onGoalChange(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm text-[#F6F7F9] focus:border-[#D4A44A] focus:outline-none"
                  >
                    {FITNESS_GOALS.map((g) => (
                      <option key={g.value} value={g.value}>
                        {lang === "fr" ? g.labelFr : g.labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Member Name */}
                <div>
                  <label
                    htmlFor="enroll-name"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.nameLabel} *
                  </label>
                  <input
                    id="enroll-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder={t.enroll.namePlaceholder}
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>

                {/* Phone / WhatsApp */}
                <div>
                  <label
                    htmlFor="enroll-phone"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.phoneLabel} *
                  </label>
                  <input
                    id="enroll-phone"
                    type="tel"
                    required
                    minLength={6}
                    maxLength={40}
                    placeholder={t.enroll.phonePlaceholder}
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-email"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.emailLabel}
                  </label>
                  <input
                    id="enroll-email"
                    type="email"
                    placeholder={t.enroll.emailPlaceholder}
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3.5 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enroll-notes"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#C8CDD6]"
                  >
                    {t.enroll.notesLabel}
                  </label>
                  <textarea
                    id="enroll-notes"
                    rows={3}
                    maxLength={600}
                    placeholder={t.enroll.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-[#262A32] bg-[#0B0C0E] px-4 py-3 text-sm text-[#F6F7F9] placeholder:text-[#6B7280] focus:border-[#D4A44A] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0C0E] shadow-[0_12px_32px_rgba(212,164,74,0.24)] transition hover:bg-[#E8C57B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.enroll.submitLoading}</span>
                  </>
                ) : (
                  <span>{t.enroll.submitIdle}</span>
                )}
              </button>
            </form>

            {/* Right Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#D4A44A]/40 bg-gradient-to-b from-[#1A1814] to-[#111317] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#262A32] pb-4">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-[#F6F7F9]">
                    {t.enroll.summaryTitle}
                  </h3>
                  <ShieldCheck className="h-5 w-5 text-[#D4A44A]" />
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A5ACB8]">
                      {t.enroll.planLabel}
                    </div>
                    <div className="mt-1 font-semibold text-[#F6F7F9]">
                      {selectedPlan}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#262A32]/70 pt-3">
                    <span className="text-xs text-[#A5ACB8]">
                      {t.enroll.summaryCycle}
                    </span>
                    <span className="font-semibold text-[#E2E6ED]">
                      {CYCLE_LABELS[effectiveCycle][lang]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#262A32]/70 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A5ACB8]">
                      <Calendar className="h-3.5 w-3.5 text-[#D4A44A]" />
                      {t.enroll.startDateLabel}
                    </span>
                    <span className="font-semibold text-[#E2E6ED] tabular-nums">
                      {startDate}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-[#262A32]/70 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#A5ACB8]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4A44A]" />
                      {t.enroll.summaryLocation}
                    </span>
                    <span className="text-right text-xs font-medium text-[#E2E6ED]">
                      {CLUB_PROFILE.shortLocation}
                    </span>
                  </div>
                </div>

                {/* Total Box */}
                <div className="mt-6 rounded-2xl border border-[#D4A44A]/35 bg-[#0B0C0E]/90 p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A5ACB8]">
                    {t.enroll.summaryTotal}
                  </div>
                  <div className="mt-1 font-display text-4xl font-bold text-[#D4A44A] tabular-nums">
                    {formatXaf(computedTotalXaf, lang)}
                  </div>
                  {selectedPlanSavings > 0 && (
                    <div className="mt-2 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 tabular-nums">
                      {t.pricing.savePrefix}{" "}
                      {formatXaf(selectedPlanSavings, lang)}
                    </div>
                  )}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#A5ACB8]">
                  {t.enroll.summaryPaymentNote}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
