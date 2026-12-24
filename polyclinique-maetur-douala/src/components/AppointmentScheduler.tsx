"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  MessageCircle,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  CONSULTATION_SERVICES,
  formatXaf,
  INSURANCE_OPTIONS,
  MEDICAL_DEPARTMENTS,
  TIME_SLOTS,
  type ConsultationServiceId,
  type InsuranceOption,
} from "@/lib/clinic-data";
import { useLanguage } from "./LanguageContext";

interface AppointmentSchedulerProps {
  preselectedDepartmentId: string;
  preselectedServiceId: ConsultationServiceId;
  preselectedUrgent: boolean;
  selectionNonce: number;
  onTrackBooking: (code: string) => void;
}

interface BookingReceipt {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  department: string;
  insurance: string;
  urgent: boolean;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function AppointmentScheduler({
  preselectedDepartmentId,
  preselectedServiceId,
  preselectedUrgent,
  selectionNonce,
  onTrackBooking,
}: AppointmentSchedulerProps) {
  const { lang, t } = useLanguage();

  const [departmentId, setDepartmentId] = useState<string>(preselectedDepartmentId);
  const [serviceId, setServiceId] = useState<ConsultationServiceId>(preselectedServiceId);
  const [insurance, setInsurance] = useState<InsuranceOption>("Paiement Direct");
  const [urgent, setUrgent] = useState<boolean>(preselectedUrgent);
  const [scheduledDate, setScheduledDate] = useState<string>(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState<string>("09:30");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDepartmentId(preselectedDepartmentId);
    setServiceId(preselectedServiceId);
    setUrgent(preselectedUrgent);
    if (preselectedUrgent) {
      setScheduledTime("Urgence 24/7");
    }
    setReceipt(null);
    setErrorMsg(null);
  }, [preselectedDepartmentId, preselectedServiceId, preselectedUrgent, selectionNonce]);

  const activeDepartment = useMemo(
    () =>
      MEDICAL_DEPARTMENTS.find((d) => d.id === departmentId) ?? MEDICAL_DEPARTMENTS[1],
    [departmentId]
  );

  const activeService = useMemo(
    () =>
      CONSULTATION_SERVICES.find((s) => s.id === serviceId) ?? CONSULTATION_SERVICES[0],
    [serviceId]
  );

  const handleDepartmentChange = (nextId: string) => {
    setDepartmentId(nextId);
    const dept = MEDICAL_DEPARTMENTS.find((d) => d.id === nextId);
    if (dept) {
      setServiceId(dept.serviceId);
      if (dept.defaultUrgent) {
        setUrgent(true);
        setScheduledTime("Urgence 24/7");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          service_id: serviceId,
          department: activeDepartment.nameFr,
          insurance,
          urgent,
          preferred_language: lang,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          notes: notes.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        const firstFieldErr = payload.fieldErrors
          ? Object.values(payload.fieldErrors).flat()[0]
          : null;
        setErrorMsg(
          (typeof firstFieldErr === "string" && firstFieldErr) ||
            payload.error ||
            (lang === "fr"
              ? "Impossible d'enregistrer ce rendez-vous."
              : "Could not register this appointment.")
        );
        return;
      }

      setReceipt({
        booking_code: payload.booking_code,
        customer_name: payload.record.customer_name,
        customer_phone: payload.record.customer_phone,
        selection_title: payload.record.selection_title,
        scheduled_date: payload.record.scheduled_date,
        scheduled_time: payload.record.scheduled_time,
        total_xaf: payload.record.total_xaf,
        department: activeDepartment.nameFr,
        insurance,
        urgent,
      });
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Erreur réseau. Veuillez réessayer ou appeler le +237 6 99 68 15 33."
          : "Network error. Please retry or call +237 6 99 68 15 33."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.booking_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const whatsappReceiptUrl = receipt
    ? buildWhatsAppLink(
        lang === "fr"
          ? `Bonjour Polyclinique du Rond-Point Maetur, je souhaite confirmer mon rendez-vous ${receipt.booking_code}.\nPatient : ${receipt.customer_name}\nDépartement : ${receipt.department}\nConsultation : ${receipt.selection_title}\nDate & Heure : ${receipt.scheduled_date} à ${receipt.scheduled_time}\nAssurance : ${receipt.insurance}${receipt.urgent ? "\nPRIORITÉ : URGENT" : ""}`
          : `Hello Polyclinique du Rond-Point Maetur, please confirm my appointment ${receipt.booking_code}.\nPatient: ${receipt.customer_name}\nDepartment: ${receipt.department}\nConsultation: ${receipt.selection_title}\nDate & Time: ${receipt.scheduled_date} at ${receipt.scheduled_time}\nInsurance: ${receipt.insurance}${receipt.urgent ? "\nPRIORITY: URGENT" : ""}`
      )
    : CLINIC_INFO.whatsappUrl;

  return (
    <section id="rdv" className="scroll-mt-24 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0E7C7B]">
            {t.booking.eyebrow}
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
            {t.booking.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Panel: Authoritative Tariffs + Live Summary */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#0B2545]/10 bg-[#0B2545] p-6 text-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <Stethoscope className="h-5 w-5 text-[#5EEAD4]" />
                  <h3 className="font-serif-display text-lg font-bold">
                    {t.booking.summaryTitle}
                  </h3>
                </div>
                {urgent && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E3B] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    <AlertTriangle className="h-3 w-3" />
                    {t.admin.urgentBadge}
                  </span>
                )}
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sky-200/75">{t.booking.departmentLabel}</dt>
                  <dd className="text-right font-semibold text-white">
                    {lang === "fr" ? activeDepartment.nameFr : activeDepartment.nameEn}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sky-200/75">{t.booking.serviceLabel}</dt>
                  <dd className="text-right font-medium text-sky-100">
                    {lang === "fr" ? activeService.titleFr : activeService.titleEn}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sky-200/75">{t.booking.insuranceLabel}</dt>
                  <dd className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#5EEAD4]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {insurance}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-sky-200/75">{t.booking.dateLabel}</dt>
                  <dd className="font-semibold text-white">
                    {scheduledDate} · {scheduledTime}
                  </dd>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-sky-200/80">
                    {t.tracker.labels.fee}
                  </dt>
                  <dd className="font-serif-display text-2xl font-bold text-[#5EEAD4]">
                    {formatXaf(activeService.priceXaf, lang)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#0B2545]/10 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-[#0B2545]">
                <FileText className="h-4 w-4 text-[#0E7C7B]" />
                <h3 className="font-serif-display text-base font-bold">
                  {t.booking.tariffsTitle}
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {t.booking.tariffsNote}
              </p>

              <ul className="mt-4 divide-y divide-slate-100">
                {CONSULTATION_SERVICES.map((svc) => {
                  const isSelected = svc.id === serviceId;
                  return (
                    <li key={svc.id} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setServiceId(svc.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-xs transition cursor-pointer ${
                          isSelected
                            ? "bg-[#EBF4F8] font-semibold text-[#0B2545]"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <span className="leading-snug">
                          {lang === "fr" ? svc.titleFr : svc.titleEn}
                        </span>
                        <span
                          className={`shrink-0 font-bold ${
                            isSelected ? "text-[#0E7C7B]" : "text-[#0B2545]"
                          }`}
                        >
                          {formatXaf(svc.priceXaf, lang)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Panel: Interactive Scheduler Form or Receipt */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div className="rounded-2xl border-2 border-[#0E7C7B]/30 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0E7C7B]/10 text-[#0E7C7B]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-serif-display text-2xl font-bold text-[#0B2545]">
                      {t.booking.successTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {t.booking.successSubtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#0E7C7B]/25 bg-[#EBF4F8] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0E7C7B]">
                    {t.booking.bookingCodeLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-2xl font-extrabold tracking-wider text-[#0B2545] sm:text-3xl">
                      {receipt.booking_code}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B2545]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2545] hover:bg-slate-50 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0E7C7B]" />
                          {t.booking.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t.booking.copyCode}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.tracker.labels.patient}
                    </dt>
                    <dd className="font-semibold text-[#0B2545]">{receipt.customer_name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.tracker.labels.department}
                    </dt>
                    <dd className="font-semibold text-[#0B2545]">{receipt.department}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.tracker.labels.schedule}
                    </dt>
                    <dd className="font-semibold text-[#0B2545]">
                      {receipt.scheduled_date} · {receipt.scheduled_time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {t.tracker.labels.insurance}
                    </dt>
                    <dd className="inline-flex items-center gap-1.5 font-semibold text-[#0E7C7B]">
                      {receipt.insurance}
                      {receipt.urgent && (
                        <span className="rounded bg-[#C83E3B] px-1.5 py-0.5 text-[10px] font-bold text-white">
                          URGENT
                        </span>
                      )}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 flex items-center justify-between border-t border-slate-200 pt-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.tracker.labels.fee}
                    </dt>
                    <dd className="font-serif-display text-lg font-bold text-[#0B2545]">
                      {formatXaf(receipt.total_xaf, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappReceiptUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-5 py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0A6160]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.booking.whatsappBtn}
                  </a>
                  <button
                    type="button"
                    onClick={() => onTrackBooking(receipt.booking_code)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B2545]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#0B2545] transition hover:bg-[#EBF4F8] cursor-pointer"
                  >
                    <Search className="h-4 w-4" />
                    {t.booking.trackThisBtn}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setNotes("");
                  }}
                  className="mt-4 w-full text-center text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-[#0B2545] cursor-pointer"
                >
                  {t.booking.newBookingBtn}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#0B2545]/10 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Department Selector */}
                  <div>
                    <label
                      htmlFor="rdv-department"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.departmentLabel} *
                    </label>
                    <select
                      id="rdv-department"
                      value={departmentId}
                      onChange={(e) => handleDepartmentChange(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    >
                      {MEDICAL_DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {lang === "fr" ? dept.nameFr : dept.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Insurance Provider Selector */}
                  <div>
                    <label
                      htmlFor="rdv-insurance"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.insuranceLabel} *
                    </label>
                    <select
                      id="rdv-insurance"
                      value={insurance}
                      onChange={(e) => setInsurance(e.target.value as InsuranceOption)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    >
                      {INSURANCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Consultation Service Selector */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rdv-service"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.serviceLabel} *
                    </label>
                    <select
                      id="rdv-service"
                      value={serviceId}
                      onChange={(e) =>
                        setServiceId(e.target.value as ConsultationServiceId)
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    >
                      {CONSULTATION_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {lang === "fr" ? svc.titleFr : svc.titleEn} —{" "}
                          {formatXaf(svc.priceXaf, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label
                      htmlFor="rdv-date"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#0E7C7B]" />
                      {t.booking.dateLabel} *
                    </label>
                    <input
                      id="rdv-date"
                      type="date"
                      required
                      min={getTodayIso()}
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label
                      htmlFor="rdv-time"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#0E7C7B]" />
                      {t.booking.timeLabel} *
                    </label>
                    <select
                      id="rdv-time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Urgent Flag */}
                  <div className="sm:col-span-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                        urgent
                          ? "border-[#C83E3B]/50 bg-[#C83E3B]/5"
                          : "border-slate-200 bg-slate-50/70 hover:border-slate-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={urgent}
                        onChange={(e) => {
                          setUrgent(e.target.checked);
                          if (e.target.checked) setScheduledTime("Urgence 24/7");
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#C83E3B]"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-[#0B2545]">
                          {t.booking.urgentLabel}
                        </span>
                        <p className="mt-0.5 text-slate-600">{t.booking.urgentHint}</p>
                      </div>
                    </label>
                    {urgent && (
                      <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#C83E3B]/10 px-3 py-2 text-xs font-semibold text-[#C83E3B]">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        <span>{t.booking.urgentAlert}</span>
                      </div>
                    )}
                  </div>

                  {/* Patient Name */}
                  <div>
                    <label
                      htmlFor="rdv-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.nameLabel} *
                    </label>
                    <input
                      id="rdv-name"
                      type="text"
                      required
                      minLength={2}
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.booking.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] placeholder:text-slate-400 focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                  </div>

                  {/* Patient Phone */}
                  <div>
                    <label
                      htmlFor="rdv-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.phoneLabel} *
                    </label>
                    <input
                      id="rdv-phone"
                      type="tel"
                      required
                      minLength={8}
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t.booking.phonePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] placeholder:text-slate-400 focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rdv-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.emailLabel}
                    </label>
                    <input
                      id="rdv-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder={t.booking.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] placeholder:text-slate-400 focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                  </div>

                  {/* Notes */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="rdv-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B2545]"
                    >
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="rdv-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B2545] placeholder:text-slate-400 focus:border-[#0E7C7B] focus:outline-none focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-[#C83E3B]/30 bg-[#C83E3B]/10 px-4 py-3 text-sm font-medium text-[#C83E3B]"
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0A6160] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  {submitting ? t.booking.submittingBtn : t.booking.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
