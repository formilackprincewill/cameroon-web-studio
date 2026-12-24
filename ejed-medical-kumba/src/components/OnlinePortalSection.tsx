"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  GraduationCap,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  ACADEMIC_QUALIFICATIONS,
  APPOINTMENT_TIME_SLOTS,
  CLINIC_DEPARTMENTS,
  EHIMBS_PROGRAMS,
  EJED_INSTITUTION,
  INTAKE_TERMS,
  type SubmissionKind,
  buildWhatsAppUrl,
  formatXaf,
} from "@/lib/ejed-data";

export interface PortalSubmissionReceipt {
  booking_code: string;
  submission_kind: SubmissionKind;
  applicant_name: string;
  applicant_phone: string;
  applicant_email: string | null;
  department_or_program: string;
  preferred_date: string | null;
  preferred_time: string | null;
  academic_qualification: string | null;
  intake_term: string | null;
  fee_xaf: number;
  notes: string | null;
  status: string;
  created_at: string;
}

interface OnlinePortalSectionProps {
  activeTab: SubmissionKind;
  onTabChange: (tab: SubmissionKind) => void;
  selectedDepartment: string;
  onDepartmentChange: (dept: string) => void;
  selectedProgram: string;
  onProgramChange: (program: string) => void;
  onTrackCode: (code: string) => void;
}

function getDefaultAppointmentDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function OnlinePortalSection({
  activeTab,
  onTabChange,
  selectedDepartment,
  onDepartmentChange,
  selectedProgram,
  onProgramChange,
  onTrackCode,
}: OnlinePortalSectionProps) {
  const [preferredDate, setPreferredDate] = useState<string>(getDefaultAppointmentDate);
  const [preferredTime, setPreferredTime] = useState<string>("09:00");
  const [academicQualification, setAcademicQualification] = useState<string>(
    ACADEMIC_QUALIFICATIONS[0]
  );
  const [intakeTerm, setIntakeTerm] = useState<string>(INTAKE_TERMS[0]);

  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<PortalSubmissionReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedDeptObj = useMemo(
    () =>
      CLINIC_DEPARTMENTS.find((d) => d.name === selectedDepartment) ??
      CLINIC_DEPARTMENTS[0],
    [selectedDepartment]
  );

  const selectedProgramObj = useMemo(
    () =>
      EHIMBS_PROGRAMS.find((p) => p.name === selectedProgram) ??
      EHIMBS_PROGRAMS[0],
    [selectedProgram]
  );

  const currentFee =
    activeTab === "appointment"
      ? selectedDeptObj.feeXaf
      : selectedProgramObj.registrationFeeXaf;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const payload =
        activeTab === "appointment"
          ? {
              submission_kind: "appointment" as const,
              applicant_name: applicantName,
              applicant_phone: applicantPhone,
              applicant_email: applicantEmail,
              department_or_program: selectedDeptObj.name,
              preferred_date: preferredDate,
              preferred_time: preferredTime,
              notes,
            }
          : {
              submission_kind: "admission" as const,
              applicant_name: applicantName,
              applicant_phone: applicantPhone,
              applicant_email: applicantEmail,
              department_or_program: selectedProgramObj.name,
              academic_qualification: academicQualification,
              intake_term: intakeTerm,
              notes,
            };

      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMessage(
          data.error ?? "Unable to submit your request. Please check your details."
        );
        if (data.details && typeof data.details === "object") {
          setFieldErrors(data.details);
        }
        return;
      }

      setReceipt(data.submission as PortalSubmissionReceipt);
      setApplicantName("");
      setApplicantPhone("");
      setApplicantEmail("");
      setNotes("");
    } catch {
      setErrorMessage(
        "Network error while connecting to Ejed Medical Foundation portal. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function buildReceiptWhatsAppHref(slip: PortalSubmissionReceipt): string {
    const lines =
      slip.submission_kind === "appointment"
        ? [
            `Hello Ejed Medical Foundation (Ejed Clinic),`,
            `I would like to confirm my clinic appointment:`,
            `• Reference: ${slip.booking_code}`,
            `• Patient: ${slip.applicant_name}`,
            `• Department: ${slip.department_or_program}`,
            `• Preferred Schedule: ${slip.preferred_date} at ${slip.preferred_time}`,
            `• Consultation Fee: ${formatXaf(slip.fee_xaf)}`,
          ]
        : [
            `Hello Ejed Medical Foundation (EHIMBS Admissions),`,
            `I have submitted an online HND application and would like to confirm next steps:`,
            `• Reference: ${slip.booking_code}`,
            `• Applicant: ${slip.applicant_name}`,
            `• Program: ${slip.department_or_program}`,
            `• Qualification: ${slip.academic_qualification}`,
            `• Intake: ${slip.intake_term}`,
            `• Registration Fee: ${formatXaf(slip.fee_xaf)}`,
          ];
    return buildWhatsAppUrl(lines.join("\n"));
  }

  return (
    <section id="portal" className="scroll-mt-24 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7C7B]/25 bg-[#E6F4F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A6261]">
            <FileCheck2 className="h-3.5 w-3.5" />
            Unified Online Desk
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0D2440] sm:text-4xl">
            Book a Clinic Appointment or Apply for EHIMBS HND Admission
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Submit your request directly to our Kumba registry. You will receive an
            instant official <strong className="font-semibold text-[#0D2440]">EJED-2026</strong>{" "}
            reference slip with transparent XAF fees and one-click WhatsApp confirmation.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mx-auto mt-10 max-w-xl">
          <div
            className="grid grid-cols-2 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-sm"
            role="tablist"
            aria-label="Portal Submission Type"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "appointment"}
              onClick={() => {
                onTabChange("appointment");
                setReceipt(null);
                setErrorMessage(null);
                setFieldErrors({});
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                activeTab === "appointment"
                  ? "bg-[#0E7C7B] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#0D2440]"
              }`}
            >
              <Stethoscope className="h-4 w-4" />
              <span>Book Clinic Appointment</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "admission"}
              onClick={() => {
                onTabChange("admission");
                setReceipt(null);
                setErrorMessage(null);
                setFieldErrors({});
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                activeTab === "admission"
                  ? "bg-[#0D2440] text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#0D2440]"
              }`}
            >
              <GraduationCap className="h-4 w-4 text-[#B98B3E]" />
              <span>Apply for HND Admission</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Institutional Summary Rail */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0D2440] text-white shadow-lg">
                <div className="border-b border-white/10 px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B98B3E]">
                    {activeTab === "appointment"
                      ? "Ejed Clinic · Fee Schedule"
                      : "EHIMBS · MINESUP Registry"}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-white">
                    {activeTab === "appointment"
                      ? selectedDeptObj.name
                      : selectedProgramObj.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {activeTab === "appointment"
                      ? selectedDeptObj.summary
                      : selectedProgramObj.summary}
                  </p>
                </div>

                <div className="space-y-4 px-6 py-5">
                  <div className="flex items-baseline justify-between rounded-xl bg-white/5 px-4 py-3.5 ring-1 ring-white/10">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
                      {activeTab === "appointment"
                        ? "Consultation Fee"
                        : "Application / Registration Fee"}
                    </span>
                    <span className="font-editorial text-xl font-bold text-[#F3D79B]">
                      {formatXaf(currentFee)}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-200">
                    {activeTab === "appointment" ? (
                      <>
                        <div className="flex items-start gap-2.5">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4FD1C5]" />
                          <span>Clinic hours: {selectedDeptObj.hours}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4FD1C5]" />
                          <span>
                            Fee is verified server-side and payable at the Ejed Clinic
                            Buea Road reception desk upon arrival.
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-start gap-2.5">
                          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#F3D79B]" />
                          <span>
                            {selectedProgramObj.faculty} · {selectedProgramObj.duration}
                          </span>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4FD1C5]" />
                          <span>
                            {selectedProgramObj.clinicalTrack}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7C7B]">
                  Need Immediate Guidance?
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  Speak directly with our Buea Road reception or EHIMBS Admissions Officer
                  on WhatsApp.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    activeTab === "appointment"
                      ? `Hello Ejed Clinic Kumba, I have a question about booking ${selectedDeptObj.name}.`
                      : `Hello EHIMBS Admissions, I have a question about applying for ${selectedProgramObj.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0E7C7B]/30 bg-[#E6F4F4] px-4 py-2.5 text-sm font-semibold text-[#0A6261] transition-colors hover:bg-[#0E7C7B] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {EJED_INSTITUTION.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right Form or Official Reference Slip */}
          <div className="lg:col-span-8">
            {receipt ? (
              <div className="overflow-hidden rounded-2xl border border-[#0E7C7B]/30 bg-white shadow-lg">
                <div className="bg-[#0D2440] px-6 py-6 text-white sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0E7C7B]/25 ring-1 ring-[#4FD1C5]/40">
                        <CheckCircle2 className="h-6 w-6 text-[#4FD1C5]" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3D79B]">
                          Official Reference Slip Generated
                        </p>
                        <h3 className="mt-0.5 text-xl font-bold">
                          {receipt.submission_kind === "appointment"
                            ? "Ejed Clinic Appointment Logged"
                            : "EHIMBS HND Application Received"}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF4E8] px-3 py-1 text-xs font-semibold text-[#8A6324]">
                      <span className="h-2 w-2 rounded-full bg-[#B98B3E]" />
                      Status: Pending Review
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Copyable Code Banner */}
                  <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[#0E7C7B]/40 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                        Your Official Reference Code
                      </p>
                      <p className="mt-1 font-mono text-2xl font-extrabold tracking-wider text-[#0D2440] sm:text-3xl">
                        {receipt.booking_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.booking_code)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0D2440] shadow-xs transition-colors hover:border-[#0E7C7B] hover:text-[#0E7C7B]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#0E7C7B]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Reference</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Slip Details */}
                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {receipt.submission_kind === "appointment"
                          ? "Patient Name"
                          : "Applicant Name"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                        {receipt.applicant_name}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Phone / WhatsApp
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                        {receipt.applicant_phone}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {receipt.submission_kind === "appointment"
                          ? "Clinical Department"
                          : "HND Program (MINESUP)"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                        {receipt.department_or_program}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {receipt.submission_kind === "appointment"
                          ? "Preferred Date & Time"
                          : "Qualification & Intake"}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                        {receipt.submission_kind === "appointment"
                          ? `${receipt.preferred_date} at ${receipt.preferred_time}`
                          : `${receipt.academic_qualification} · ${receipt.intake_term}`}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF4E8]/60 p-4 sm:col-span-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#8A6324]">
                          Official Verified Fee
                        </dt>
                        <dd className="font-editorial text-lg font-bold text-[#0D2440]">
                          {formatXaf(receipt.fee_xaf)}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildReceiptWhatsAppHref(receipt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0A6261]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Confirm on WhatsApp ({EJED_INSTITUTION.whatsappDisplay})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onTrackCode(receipt.booking_code)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0D2440]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#0D2440] transition-colors hover:bg-slate-50"
                    >
                      <Search className="h-4 w-4" />
                      <span>Track Status</span>
                    </button>
                  </div>

                  <div className="mt-4 text-center">
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="text-xs font-semibold text-slate-500 underline-offset-4 hover:text-[#0D2440] hover:underline"
                    >
                      Submit another appointment or HND application
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="border-b border-[#E2E8F0] pb-5">
                  <h3 className="text-xl font-bold text-[#0D2440]">
                    {activeTab === "appointment"
                      ? "Patient Appointment Registration"
                      : "EHIMBS HND Admissions Application"}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {activeTab === "appointment"
                      ? "Reserve your consultation slot at Ejed Clinic, Buea Road (adjacent to FOKOU), Kumba."
                      : "Apply for a MINESUP-authorized Higher National Diploma with hands-on clinical training at Ejed Clinic."}
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  {activeTab === "appointment" ? (
                    <>
                      {/* Clinic Department */}
                      <div>
                        <label
                          htmlFor="portal-department"
                          className="block text-sm font-semibold text-[#0D2440]"
                        >
                          Clinical Department <span className="text-[#0E7C7B]">*</span>
                        </label>
                        <select
                          id="portal-department"
                          value={selectedDepartment}
                          onChange={(e) => onDepartmentChange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                        >
                          {CLINIC_DEPARTMENTS.map((dept) => (
                            <option key={dept.id} value={dept.name}>
                              {dept.name} — {formatXaf(dept.feeXaf)}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.department_or_program && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {fieldErrors.department_or_program[0]}
                          </p>
                        )}
                      </div>

                      {/* Date & Time */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="portal-date"
                            className="block text-sm font-semibold text-[#0D2440]"
                          >
                            Preferred Date <span className="text-[#0E7C7B]">*</span>
                          </label>
                          <div className="relative mt-1.5">
                            <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                            <input
                              id="portal-date"
                              type="date"
                              required
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              className="w-full rounded-xl border border-[#CBD5E1] bg-white py-3 pl-10 pr-4 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                            />
                          </div>
                          {fieldErrors.preferred_date && (
                            <p className="mt-1 text-xs font-medium text-red-600">
                              {fieldErrors.preferred_date[0]}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="portal-time"
                            className="block text-sm font-semibold text-[#0D2440]"
                          >
                            Preferred Time Slot <span className="text-[#0E7C7B]">*</span>
                          </label>
                          <select
                            id="portal-time"
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                          >
                            {APPOINTMENT_TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot} WAT
                              </option>
                            ))}
                          </select>
                          {fieldErrors.preferred_time && (
                            <p className="mt-1 text-xs font-medium text-red-600">
                              {fieldErrors.preferred_time[0]}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quick Time Chips */}
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          Quick-select consultation time:
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {APPOINTMENT_TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setPreferredTime(slot)}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                preferredTime === slot
                                  ? "border-[#0E7C7B] bg-[#0E7C7B] text-white"
                                  : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:border-[#0E7C7B]/50 hover:text-[#0D2440]"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* EHIMBS Program */}
                      <div>
                        <label
                          htmlFor="portal-program"
                          className="block text-sm font-semibold text-[#0D2440]"
                        >
                          MINESUP HND Program <span className="text-[#B98B3E]">*</span>
                        </label>
                        <select
                          id="portal-program"
                          value={selectedProgram}
                          onChange={(e) => onProgramChange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0D2440] focus:ring-2 focus:ring-[#0D2440]/15"
                        >
                          {EHIMBS_PROGRAMS.map((program) => (
                            <option key={program.id} value={program.name}>
                              {program.name} — {program.faculty}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.department_or_program && (
                          <p className="mt-1 text-xs font-medium text-red-600">
                            {fieldErrors.department_or_program[0]}
                          </p>
                        )}
                      </div>

                      {/* Qualification & Intake Term */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="portal-qualification"
                            className="block text-sm font-semibold text-[#0D2440]"
                          >
                            Academic Qualification{" "}
                            <span className="text-[#B98B3E]">*</span>
                          </label>
                          <select
                            id="portal-qualification"
                            value={academicQualification}
                            onChange={(e) => setAcademicQualification(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0D2440] focus:ring-2 focus:ring-[#0D2440]/15"
                          >
                            {ACADEMIC_QUALIFICATIONS.map((qual) => (
                              <option key={qual} value={qual}>
                                {qual}
                              </option>
                            ))}
                          </select>
                          {fieldErrors.academic_qualification && (
                            <p className="mt-1 text-xs font-medium text-red-600">
                              {fieldErrors.academic_qualification[0]}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="portal-intake"
                            className="block text-sm font-semibold text-[#0D2440]"
                          >
                            Intake Term <span className="text-[#B98B3E]">*</span>
                          </label>
                          <select
                            id="portal-intake"
                            value={intakeTerm}
                            onChange={(e) => setIntakeTerm(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] shadow-xs outline-none transition focus:border-[#0D2440] focus:ring-2 focus:ring-[#0D2440]/15"
                          >
                            {INTAKE_TERMS.map((term) => (
                              <option key={term} value={term}>
                                {term}
                              </option>
                            ))}
                          </select>
                          {fieldErrors.intake_term && (
                            <p className="mt-1 text-xs font-medium text-red-600">
                              {fieldErrors.intake_term[0]}
                            </p>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Personal Contact Fields */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="portal-name"
                        className="block text-sm font-semibold text-[#0D2440]"
                      >
                        {activeTab === "appointment" ? "Patient Full Name" : "Applicant Full Name"}{" "}
                        <span className="text-[#0E7C7B]">*</span>
                      </label>
                      <input
                        id="portal-name"
                        type="text"
                        required
                        placeholder={
                          activeTab === "appointment"
                            ? "e.g., Ndumbe Grace Ebot"
                            : "e.g., Ashu Roland Tabi"
                        }
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                      />
                      {fieldErrors.applicant_name && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {fieldErrors.applicant_name[0]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="portal-phone"
                        className="block text-sm font-semibold text-[#0D2440]"
                      >
                        Phone / WhatsApp Number <span className="text-[#0E7C7B]">*</span>
                      </label>
                      <input
                        id="portal-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                      />
                      {fieldErrors.applicant_phone && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {fieldErrors.applicant_phone[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="portal-email"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      Email Address{" "}
                      <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="portal-email"
                      type="email"
                      placeholder="name@example.com"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.applicant_email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.applicant_email[0]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="portal-notes"
                      className="block text-sm font-semibold text-[#0D2440]"
                    >
                      {activeTab === "appointment"
                        ? "Symptoms, Referral or Clinical Notes"
                        : "Academic Background / Additional Notes"}{" "}
                      <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <textarea
                      id="portal-notes"
                      rows={3}
                      placeholder={
                        activeTab === "appointment"
                          ? "Briefly describe your reason for visit, symptoms, or preferred physician..."
                          : "Share GCE subjects passed, prior clinical interest, or hostel/transfer questions..."
                      }
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0D2440] placeholder:text-slate-400 shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                    />
                    {fieldErrors.notes && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.notes[0]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Official Standard Fee
                    </p>
                    <p className="font-editorial text-xl font-bold text-[#0D2440]">
                      {formatXaf(currentFee)}
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      activeTab === "appointment"
                        ? "bg-[#0E7C7B] hover:bg-[#0A6261]"
                        : "bg-[#0D2440] hover:bg-[#08172B]"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Registering Request...</span>
                      </>
                    ) : activeTab === "appointment" ? (
                      <>
                        <Stethoscope className="h-4 w-4" />
                        <span>Confirm Clinic Appointment</span>
                      </>
                    ) : (
                      <>
                        <GraduationCap className="h-4 w-4 text-[#F3D79B]" />
                        <span>Submit HND Admission Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
