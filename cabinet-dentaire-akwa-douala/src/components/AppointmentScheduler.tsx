"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Baby,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  CLINIC_INFO,
  CLINIC_TIME_SLOTS,
  DENTAL_TREATMENTS,
  formatXaf,
  type AppointmentRecord,
  type ClinicTimeSlot,
  type PatientType,
} from "@/lib/clinic-data";
import { useLanguage } from "./LanguageProvider";

interface AppointmentSchedulerProps {
  selectedTreatmentName: string;
  onTreatmentChange: (name: string) => void;
  patientType: PatientType;
  onPatientTypeChange: (type: PatientType) => void;
  isUrgent: boolean;
  onUrgentChange: (urgent: boolean) => void;
  onTrackCode?: (code: string) => void;
}

function getNextValidClinicDate(): string {
  const d = new Date();
  // Advance to tomorrow if late in the day, skip Sunday (0)
  if (d.getHours() >= 17) {
    d.setDate(d.getDate() + 1);
  }
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function getTodayIso(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function AppointmentScheduler({
  selectedTreatmentName,
  onTreatmentChange,
  patientType,
  onPatientTypeChange,
  isUrgent,
  onUrgentChange,
  onTrackCode,
}: AppointmentSchedulerProps) {
  const { lang, t } = useLanguage();
  const [preferredDate, setPreferredDate] = useState<string>(() =>
    getNextValidClinicDate()
  );
  const [preferredTime, setPreferredTime] = useState<ClinicTimeSlot>("09:30");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    bookingCode: string;
    appointment: AppointmentRecord;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedTreatment = useMemo(
    () =>
      DENTAL_TREATMENTS.find((item) => item.name === selectedTreatmentName) ??
      DENTAL_TREATMENTS[0],
    [selectedTreatmentName]
  );

  const selectedDayOfWeek = useMemo(() => {
    if (!preferredDate) return null;
    const d = new Date(`${preferredDate}T12:00:00`);
    return Number.isNaN(d.getTime()) ? null : d.getDay();
  }, [preferredDate]);

  const isSunday = selectedDayOfWeek === 0;
  const isSaturday = selectedDayOfWeek === 6;

  const availableTimeSlots = useMemo(() => {
    if (isSaturday) {
      return CLINIC_TIME_SLOTS.filter((slot) => Number(slot.split(":")[0]) < 13);
    }
    return [...CLINIC_TIME_SLOTS];
  }, [isSaturday]);

  const handleDateChange = (val: string) => {
    setPreferredDate(val);
    const d = new Date(`${val}T12:00:00`);
    if (!Number.isNaN(d.getTime()) && d.getDay() === 6) {
      if (Number(preferredTime.split(":")[0]) >= 13) {
        setPreferredTime("09:30");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (isSunday) {
      setErrorMsg(t.scheduler.sundayWarning);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_name: patientName,
          patient_phone: patientPhone,
          patient_email: patientEmail,
          patient_type: patientType,
          treatment_name: selectedTreatment.name,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          is_urgent: isUrgent,
          preferred_language: lang,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const firstDetail =
          Array.isArray(data.details) && data.details[0]?.message
            ? data.details[0].message
            : null;
        setErrorMsg(firstDetail ?? data.error ?? "Une erreur est survenue.");
        return;
      }

      setConfirmation({
        bookingCode: data.booking_code,
        appointment: data.appointment,
        whatsappUrl: data.whatsapp_url,
      });
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Connexion interrompue. Veuillez réessayer ou contacter le cabinet sur WhatsApp."
          : "Network error. Please retry or message our clinic on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.bookingCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setPatientName("");
    setPatientPhone("");
    setPatientEmail("");
    setNotes("");
    setErrorMsg(null);
  };

  return (
    <section
      id="rdv"
      className="relative scroll-mt-24 border-t border-[#13222E]/8 bg-[#FAFBFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0E6B6B] uppercase">
            <span className="h-px w-6 bg-[#B79056]" />
            {t.scheduler.eyebrow}
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#13222E] sm:text-5xl">
            {t.scheduler.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4E606E]">
            {t.scheduler.subtitle}
          </p>
        </div>

        {confirmation ? (
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#0E6B6B]/20 bg-white shadow-[0_24px_70px_-30px_rgba(19,34,46,0.18)]">
            <div className="bg-[#0E6B6B] px-6 py-7 text-white sm:px-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#ECF5F3]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#F6DFB7]" />
                    {t.scheduler.slipBadge}
                  </span>
                  <h3 className="font-editorial mt-3 text-3xl font-semibold sm:text-4xl">
                    {t.scheduler.slipTitle}
                  </h3>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-left backdrop-blur-xs">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-white/75 uppercase">
                    {t.scheduler.slipRefLabel}
                  </p>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="font-mono text-2xl font-bold tracking-wider text-white">
                      {confirmation.bookingCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0E6B6B] transition hover:bg-[#ECF5F3] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          {t.scheduler.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t.scheduler.copyCode}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#13222E]/8 bg-[#FAFBFC] p-4">
                  <p className="text-xs font-medium text-[#4E606E]">
                    {t.scheduler.profileLabel}
                  </p>
                  <p className="mt-1.5 font-semibold text-[#13222E]">
                    {confirmation.appointment.patient_name}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECF5F3] px-2.5 py-0.5 text-xs font-semibold text-[#0E6B6B]">
                      {confirmation.appointment.patient_type === "child"
                        ? t.lookup.pediatricBadge
                        : t.lookup.adultBadge}
                    </span>
                    {confirmation.appointment.is_urgent && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F2] px-2.5 py-0.5 text-xs font-bold text-[#B8383B]">
                        <AlertTriangle className="h-3 w-3" />
                        {t.lookup.urgentBadge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#13222E]/8 bg-[#FAFBFC] p-4">
                  <p className="text-xs font-medium text-[#4E606E]">
                    {t.scheduler.treatmentSummaryLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#13222E]">
                    {confirmation.appointment.treatment_name}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#13222E]/8 bg-[#FAFBFC] p-4">
                  <p className="text-xs font-medium text-[#4E606E]">
                    {t.scheduler.slotLabel}
                  </p>
                  <p className="mt-1.5 font-semibold text-[#13222E]">
                    {confirmation.appointment.preferred_date}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#0E6B6B]">
                    {confirmation.appointment.preferred_time}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B79056]/25 bg-[#FBF6EE] p-4">
                  <p className="text-xs font-medium text-[#4E606E]">
                    {t.scheduler.summaryFee}
                  </p>
                  <p className="font-editorial mt-1 text-2xl font-semibold text-[#13222E]">
                    {formatXaf(confirmation.appointment.estimated_fee_xaf, lang)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#4E606E]">
                    {CLINIC_INFO.addressLine1}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0E6B6B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#094E4E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.scheduler.whatsappConfirm}
                </a>
                {onTrackCode && (
                  <button
                    type="button"
                    onClick={() => onTrackCode(confirmation.bookingCode)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#13222E]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#13222E] transition hover:border-[#0E6B6B] hover:text-[#0E6B6B] cursor-pointer"
                  >
                    <Search className="h-4 w-4" />
                    {t.scheduler.trackNow}
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold text-[#4E606E] transition hover:text-[#13222E] cursor-pointer"
                >
                  {t.scheduler.bookAnother}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#13222E]/10 bg-white p-6 shadow-[0_18px_55px_-30px_rgba(19,34,46,0.16)] sm:p-8 lg:col-span-8"
            >
              {/* Patient Type Toggle */}
              <div>
                <label className="block text-xs font-semibold tracking-[0.14em] text-[#4E606E] uppercase">
                  {t.scheduler.patientTypeLabel}
                </label>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => onPatientTypeChange("adult")}
                    aria-pressed={patientType === "adult"}
                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                      patientType === "adult"
                        ? "border-[#0E6B6B] bg-[#ECF5F3]/75 ring-1 ring-[#0E6B6B]"
                        : "border-[#13222E]/10 bg-[#FAFBFC] hover:border-[#0E6B6B]/40"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        patientType === "adult"
                          ? "bg-[#0E6B6B] text-white"
                          : "bg-white text-[#4E606E] border border-[#13222E]/10"
                      }`}
                    >
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#13222E]">
                        {t.scheduler.adult}
                      </p>
                      <p className="text-xs text-[#4E606E]">{t.scheduler.adultHint}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onPatientTypeChange("child")}
                    aria-pressed={patientType === "child"}
                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                      patientType === "child"
                        ? "border-[#0E6B6B] bg-[#ECF5F3]/75 ring-1 ring-[#0E6B6B]"
                        : "border-[#13222E]/10 bg-[#FAFBFC] hover:border-[#0E6B6B]/40"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        patientType === "child"
                          ? "bg-[#0E6B6B] text-white"
                          : "bg-white text-[#4E606E] border border-[#13222E]/10"
                      }`}
                    >
                      <Baby className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#13222E]">
                        {t.scheduler.child}
                      </p>
                      <p className="text-xs text-[#4E606E]">{t.scheduler.childHint}</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Treatment Select */}
              <div className="mt-6">
                <label
                  htmlFor="treatment_name"
                  className="block text-xs font-semibold tracking-[0.14em] text-[#4E606E] uppercase"
                >
                  {t.scheduler.treatmentLabel}
                </label>
                <select
                  id="treatment_name"
                  value={selectedTreatment.name}
                  onChange={(e) => onTreatmentChange(e.target.value)}
                  className="mt-2.5 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3.5 text-sm font-medium text-[#13222E] transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                >
                  {DENTAL_TREATMENTS.map((treatment) => (
                    <option key={treatment.id} value={treatment.name}>
                      {lang === "fr" ? treatment.name : treatment.nameEn} —{" "}
                      {formatXaf(treatment.feeXaf, lang)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time Slots */}
              <div className="mt-6 grid gap-6 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="preferred_date"
                    className="block text-xs font-semibold tracking-[0.14em] text-[#4E606E] uppercase"
                  >
                    {t.scheduler.dateLabel}
                  </label>
                  <div className="relative mt-2.5">
                    <Calendar className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0E6B6B]" />
                    <input
                      id="preferred_date"
                      type="date"
                      required
                      min={getTodayIso()}
                      value={preferredDate}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] py-3 pr-3.5 pl-10 text-sm font-medium text-[#13222E] transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  {isSunday && (
                    <p className="mt-2 text-xs font-medium text-[#B8383B]">
                      {t.scheduler.sundayWarning}
                    </p>
                  )}
                  {isSaturday && (
                    <p className="mt-2 text-xs font-medium text-[#0E6B6B]">
                      {t.scheduler.saturdayNotice}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-7">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-[#4E606E] uppercase">
                    {t.scheduler.timeLabel}
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {CLINIC_TIME_SLOTS.map((slot) => {
                      const disabled =
                        isSunday || !availableTimeSlots.includes(slot);
                      const active = preferredTime === slot && !disabled;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={disabled}
                          onClick={() => setPreferredTime(slot)}
                          className={`flex items-center justify-center gap-1 rounded-xl border py-2.5 text-sm font-semibold transition ${
                            disabled
                              ? "cursor-not-allowed border-[#13222E]/5 bg-[#F3F5F7] text-[#4E606E]/40 line-through"
                              : active
                                ? "cursor-pointer border-[#0E6B6B] bg-[#0E6B6B] text-white shadow-xs"
                                : "cursor-pointer border-[#13222E]/12 bg-[#FAFBFC] text-[#13222E] hover:border-[#0E6B6B] hover:bg-[#ECF5F3]/50"
                          }`}
                        >
                          <Clock className="h-3.5 w-3.5 opacity-75" />
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Urgent Toothache Toggle */}
              <div className="mt-6">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isUrgent}
                  onClick={() => onUrgentChange(!isUrgent)}
                  className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isUrgent
                      ? "border-[#B8383B]/45 bg-[#FDF2F2]"
                      : "border-[#13222E]/10 bg-[#FAFBFC] hover:border-[#B8383B]/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isUrgent
                          ? "bg-[#B8383B] text-white"
                          : "bg-white text-[#B8383B] border border-[#B8383B]/20"
                      }`}
                    >
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isUrgent ? "text-[#902528]" : "text-[#13222E]"
                        }`}
                      >
                        {t.scheduler.urgentTitle}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4E606E]">
                        {t.scheduler.urgentDesc}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                      isUrgent ? "bg-[#B8383B]" : "bg-[#13222E]/20"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                        isUrgent ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </span>
                </button>
              </div>

              {/* Patient Contact Fields */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient_name"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                  >
                    {t.scheduler.nameLabel} *
                  </label>
                  <input
                    id="patient_name"
                    type="text"
                    required
                    minLength={2}
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder={t.scheduler.namePlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient_phone"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                  >
                    {t.scheduler.phoneLabel} *
                  </label>
                  <input
                    id="patient_phone"
                    type="tel"
                    required
                    minLength={7}
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder={t.scheduler.phonePlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient_email"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                  >
                    {t.scheduler.emailLabel}
                  </label>
                  <input
                    id="patient_email"
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder={t.scheduler.emailPlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="patient_notes"
                    className="block text-xs font-semibold tracking-[0.12em] text-[#4E606E] uppercase"
                  >
                    {t.scheduler.notesLabel}
                  </label>
                  <input
                    id="patient_notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.scheduler.notesPlaceholder}
                    className="mt-2 w-full rounded-xl border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-3 text-sm text-[#13222E] placeholder:text-[#4E606E]/55 transition focus:border-[#0E6B6B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-[#B8383B]/25 bg-[#FDF2F2] px-4 py-3 text-sm font-medium text-[#902528]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="mt-7">
                <button
                  type="submit"
                  disabled={submitting || isSunday}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0E6B6B] px-7 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#094E4E] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#F6DFB7]" />
                  {submitting ? t.scheduler.submitting : t.scheduler.submit}
                </button>
              </div>
            </form>

            {/* Live Clinical Summary Card */}
            <aside className="rounded-3xl border border-[#0E6B6B]/15 bg-[#13222E] p-6 text-white shadow-[0_24px_65px_-30px_rgba(19,34,46,0.45)] sm:p-8 lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B79056] uppercase">
                {t.scheduler.summaryTitle}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-semibold text-white">
                {t.scheduler.summaryClinic}
              </h3>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/65">{t.scheduler.profileLabel}</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#ECF5F3]">
                    {patientType === "child" ? t.scheduler.child : t.scheduler.adult}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/65">
                    {t.scheduler.treatmentSummaryLabel}
                  </span>
                  <span className="text-right font-medium text-white">
                    {lang === "fr"
                      ? selectedTreatment.name
                      : selectedTreatment.nameEn}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/65">{t.scheduler.slotLabel}</span>
                  <span className="text-right font-medium text-white">
                    {preferredDate || "—"} · {preferredTime}
                  </span>
                </div>

                {isUrgent && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#F2A6A8]/30 bg-[#B8383B]/25 px-3 py-2 text-xs font-semibold text-[#FFD7D8]">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    {t.scheduler.summaryUrgentTag}
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-white/12 bg-white/6 p-4">
                <p className="text-xs text-white/65">{t.scheduler.summaryFee}</p>
                <p className="font-editorial mt-1 text-3xl font-semibold text-[#F6DFB7]">
                  {formatXaf(selectedTreatment.feeXaf, lang)}
                </p>
                <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-white/75">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8FD4CC]" />
                  {t.scheduler.summaryReassurance}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5 text-xs text-white/70 space-y-1.5">
                <p className="font-semibold text-white">{CLINIC_INFO.addressLine1}</p>
                <p>
                  {lang === "fr"
                    ? CLINIC_INFO.addressLandmarkFr
                    : CLINIC_INFO.addressLandmarkEn}
                </p>
                <p className="pt-1 font-medium text-[#8FD4CC]">
                  WhatsApp : {CLINIC_INFO.whatsappNumber}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
