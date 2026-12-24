"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Calendar,
  GraduationCap,
  Loader2,
  MessageCircle,
  Search,
  Stethoscope,
} from "lucide-react";
import {
  EJED_INSTITUTION,
  SAMPLE_TRACKING_CODES,
  buildWhatsAppUrl,
  formatXaf,
  getStatusMeta,
} from "@/lib/ejed-data";

export interface TrackedSubmission {
  id: string;
  booking_code: string;
  submission_kind: "appointment" | "admission";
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
  created_at: string | null;
}

interface StatusTrackerSectionProps {
  externalCode: string | null;
}

const PROGRESS_STEPS = [
  { key: "pending", label: "Received" },
  { key: "in_review", label: "In Review / Confirmed" },
  { key: "completed", label: "Completed" },
];

function getStepIndex(status: string): number {
  if (status === "completed") return 2;
  if (status === "confirmed" || status === "in_review") return 1;
  return 0;
}

export function StatusTrackerSection({ externalCode }: StatusTrackerSectionProps) {
  const [codeInput, setCodeInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<TrackedSubmission | null>(null);

  async function runLookup(rawCode: string) {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMessage("Please enter a reference code such as EJED-2026-801.");
      return;
    }

    setCodeInput(cleaned);
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await fetch(
        `/api/submissions/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setResult(null);
        setErrorMessage(
          data.error ?? "No record found matching that reference code."
        );
        return;
      }
      setResult(data.submission as TrackedSubmission);
    } catch {
      setResult(null);
      setErrorMessage(
        "Unable to reach Ejed Medical Foundation registry right now. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (externalCode) {
      void runLookup(externalCode);
    }
  }, [externalCode]);

  const statusMeta = result ? getStatusMeta(result.status) : null;
  const activeStep = result ? getStepIndex(result.status) : 0;

  return (
    <section
      id="track"
      className="scroll-mt-24 border-y border-[#E2E8F0] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B98B3E]/30 bg-[#FAF4E8] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6324]">
            <Search className="h-3.5 w-3.5" />
            Live Registry Verification
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0D2440] sm:text-4xl">
            Track Your Appointment or HND Admission Status
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Enter your official <span className="font-mono font-semibold text-[#0D2440]">EJED-2026-XXXX</span>{" "}
            reference code to verify live confirmation status from our Kumba desk.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-sm sm:p-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runLookup(codeInput);
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="Enter Reference Code (e.g., EJED-2026-801)"
                aria-label="Booking or Application Reference Code"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white py-3.5 pl-11 pr-4 font-mono text-sm font-semibold tracking-wide text-[#0D2440] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 shadow-xs outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D2440] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#08172B] disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Check Live Status</span>
              )}
            </button>
          </form>

          {/* 1-Click Sample Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-slate-500">Try verified live samples:</span>
            {SAMPLE_TRACKING_CODES.map((sample) => (
              <button
                key={sample.code}
                type="button"
                onClick={() => void runLookup(sample.code)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-1.5 font-medium text-[#0D2440] transition hover:border-[#0E7C7B] hover:bg-[#E6F4F4] hover:text-[#0A6261]"
              >
                {sample.kind === "appointment" ? (
                  <Stethoscope className="h-3.5 w-3.5 text-[#0E7C7B]" />
                ) : (
                  <GraduationCap className="h-3.5 w-3.5 text-[#B98B3E]" />
                )}
                <span className="font-mono font-bold">{sample.code}</span>
                <span className="text-slate-500">({sample.label})</span>
              </button>
            ))}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {result && statusMeta && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#0D2440] px-6 py-4 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                    {result.submission_kind === "appointment" ? (
                      <Stethoscope className="h-5 w-5 text-[#4FD1C5]" />
                    ) : (
                      <GraduationCap className="h-5 w-5 text-[#F3D79B]" />
                    )}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                      {result.submission_kind === "appointment"
                        ? "Ejed Clinic Appointment"
                        : "EHIMBS HND Admission"}
                    </p>
                    <p className="font-mono text-lg font-bold tracking-wider text-white">
                      {result.booking_code}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusMeta.bgClass} ${statusMeta.textClass}`}
                >
                  <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
                  {statusMeta.label}
                </span>
              </div>

              <div className="p-6">
                {/* Progress Timeline (unless cancelled) */}
                {result.status !== "cancelled" && (
                  <div className="mb-6 grid grid-cols-3 gap-2">
                    {PROGRESS_STEPS.map((step, index) => {
                      const reached = index <= activeStep;
                      return (
                        <div key={step.key} className="space-y-1.5">
                          <div
                            className={`h-1.5 rounded-full transition-colors ${
                              reached ? "bg-[#0E7C7B]" : "bg-slate-200"
                            }`}
                          />
                          <p
                            className={`text-xs font-semibold ${
                              reached ? "text-[#0D2440]" : "text-slate-400"
                            }`}
                          >
                            {step.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <dl className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {result.submission_kind === "appointment"
                        ? "Patient Name"
                        : "Applicant Name"}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                      {result.applicant_name}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {result.submission_kind === "appointment"
                        ? "Clinical Department"
                        : "MINESUP Program"}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0D2440]">
                      {result.department_or_program}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {result.submission_kind === "appointment"
                        ? "Scheduled Date & Time"
                        : "Qualification & Intake"}
                    </dt>
                    <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                      <Calendar className="h-4 w-4 text-[#0E7C7B]" />
                      {result.submission_kind === "appointment"
                        ? `${result.preferred_date ?? "TBD"} ${
                            result.preferred_time ? `at ${result.preferred_time}` : ""
                          }`
                        : `${result.academic_qualification ?? "Submitted"} · ${
                            result.intake_term ?? "Upcoming Intake"
                          }`}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Official Fee
                    </dt>
                    <dd className="mt-1 font-editorial text-base font-bold text-[#0D2440]">
                      {formatXaf(result.fee_xaf)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                  <p className="text-xs text-slate-500">
                    Present your reference code at Ejed Medical Foundation, Buea Road
                    (adjacent to FOKOU), Kumba.
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ejed Medical Foundation, I am following up on reference ${result.booking_code} (${result.department_or_program}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E6F4F4] px-3.5 py-2 text-xs font-semibold text-[#0A6261] transition hover:bg-[#0E7C7B] hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Follow up on WhatsApp ({EJED_INSTITUTION.whatsappDisplay})</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
