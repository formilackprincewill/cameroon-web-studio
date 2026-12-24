"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  Clock,
  GraduationCap,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  EJED_INSTITUTION,
  formatXaf,
  getStatusMeta,
} from "@/lib/ejed-data";
import { EjedCrest } from "./EjedCrest";

interface AdminSubmission {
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

interface AdminInquiry {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string | null;
}

type FilterTab = "all" | "appointment" | "admission";

export function AdminDashboardClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [submissions, setSubmissions] = useState<AdminSubmission[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string, isInitialLogin: boolean) {
    setAuthError(null);
    if (isInitialLogin) {
      setIsAuthenticating(true);
    } else {
      setIsRefreshing(true);
    }

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(data.error ?? "Invalid Staff Portal PIN.");
        if (isInitialLogin) {
          setActivePin(null);
        }
        return;
      }

      setActivePin(pinToUse);
      setSubmissions(Array.isArray(data.submissions) ? data.submissions : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setAuthError("Unable to reach the Ejed Medical Foundation admin API.");
    } finally {
      setIsAuthenticating(false);
      setIsRefreshing(false);
    }
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    const key = `${recordType}:${id}:${newStatus}`;
    setUpdatingKey(key);
    setToastMessage(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setToastMessage(data.error ?? "Failed to update status.");
        return;
      }

      if (recordType === "booking") {
        setSubmissions((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row))
        );
      } else {
        setInquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row))
        );
      }
      setToastMessage(`Status updated to "${getStatusMeta(newStatus).label}".`);
    } catch {
      setToastMessage("Network error while updating record status.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const kpis = useMemo(() => {
    const totalFees = submissions
      .filter((s) => s.status !== "cancelled")
      .reduce((acc, s) => acc + (Number.isFinite(s.fee_xaf) ? s.fee_xaf : 0), 0);
    const pendingReview = submissions.filter((s) => s.status === "pending").length;
    const confirmedOrReview = submissions.filter(
      (s) => s.status === "confirmed" || s.status === "in_review"
    ).length;
    const appointmentsCount = submissions.filter(
      (s) => s.submission_kind === "appointment"
    ).length;
    const admissionsCount = submissions.filter(
      (s) => s.submission_kind === "admission"
    ).length;

    return {
      totalFees,
      pendingReview,
      confirmedOrReview,
      inquiriesCount: inquiries.length,
      appointmentsCount,
      admissionsCount,
    };
  }, [submissions, inquiries]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      if (filterTab !== "all" && item.submission_kind !== filterTab) {
        return false;
      }
      if (!q) return true;
      return (
        item.booking_code.toLowerCase().includes(q) ||
        item.applicant_name.toLowerCase().includes(q) ||
        item.applicant_phone.toLowerCase().includes(q) ||
        item.department_or_program.toLowerCase().includes(q)
      );
    });
  }, [submissions, filterTab, searchQuery]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
        <header className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
            <Link href="/" className="flex items-center gap-3">
              <EjedCrest className="h-10 w-10" />
              <div>
                <p className="font-editorial text-sm font-bold text-[#0D2440] sm:text-base">
                  Ejed Medical Foundation
                </p>
                <p className="text-[11px] text-slate-500">
                  Clinic &amp; EHIMBS Staff Portal
                </p>
              </div>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0D2440] transition hover:bg-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Public Website</span>
            </Link>
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-14">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-lg">
            <div className="bg-[#0D2440] px-6 py-7 text-center text-white">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#B98B3E]/40">
                <Lock className="h-6 w-6 text-[#F3D79B]" />
              </div>
              <h1 className="mt-4 text-xl font-bold text-white">
                Clinic &amp; Admissions Staff Portal
              </h1>
              <p className="mt-1.5 text-xs text-slate-300">
                Authorized Ejed Clinic receptionists &amp; EHIMBS registrar personnel
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void fetchDashboard(pinInput, true);
              }}
              className="p-6 sm:p-7"
            >
              {authError && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-sm font-semibold text-[#0D2440]"
                >
                  Staff Portal PIN
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter 4-digit Staff PIN"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-center font-mono text-lg font-bold tracking-[0.3em] text-[#0D2440] outline-none transition focus:border-[#0E7C7B] focus:ring-2 focus:ring-[#0E7C7B]/20"
                />
              </div>

              <button
                type="submit"
                disabled={isAuthenticating || pinInput.trim().length < 4}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D2440] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#08172B] disabled:opacity-60"
              >
                {isAuthenticating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Verifying PIN...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4 text-[#4FD1C5]" />
                    <span>Unlock Operations Portal</span>
                  </>
                )}
              </button>

              <div className="mt-5 rounded-xl border border-[#B98B3E]/30 bg-[#FAF4E8] p-3.5 text-center">
                <p className="text-xs font-medium text-[#8A6324]">
                  Demo Admin PIN:{" "}
                  <span className="font-mono font-bold text-[#0D2440]">
                    {EJED_INSTITUTION.demoAdminPin}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setPinInput(EJED_INSTITUTION.demoAdminPin)}
                  className="mt-1.5 text-[11px] font-semibold text-[#0E7C7B] underline-offset-2 hover:underline"
                >
                  Auto-fill Demo PIN ({EJED_INSTITUTION.demoAdminPin})
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0D2440]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#0D2440] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <EjedCrest className="h-10 w-10 shrink-0" />
            <div>
              <h1 className="font-editorial text-base font-bold text-white sm:text-lg">
                Ejed Clinic &amp; EHIMBS Staff Portal
              </h1>
              <p className="text-[11px] text-slate-300">
                Live Appointments, MINESUP HND Admissions &amp; Inquiries Registry
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin, false)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
                setSubmissions([]);
                setInquiries([]);
                setToastMessage(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#F3D79B] transition hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toastMessage && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-[#0E7C7B]/30 bg-[#E6F4F4] px-4 py-3 text-sm font-medium text-[#0A6261]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#0E7C7B]" />
              {toastMessage}
            </span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 4 KPI Summary Cards */}
        <section
          aria-label="Key Performance Indicators"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Fees (Active)
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF4E8] text-[#B98B3E]">
                <Banknote className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl font-bold text-[#0D2440]">
              {formatXaf(kpis.totalFees)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {kpis.appointmentsCount} clinic · {kpis.admissionsCount} HND applications
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pending Review
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF4E8] text-[#8A6324]">
                <Clock className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl font-bold text-[#0D2440]">
              {kpis.pendingReview}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Awaiting clinic or registrar action
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Confirmed / In Review
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F4F4] text-[#0E7C7B]">
                <CheckCircle2 className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl font-bold text-[#0D2440]">
              {kpis.confirmedOrReview}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Scheduled visits &amp; active admission reviews
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                General Inquiries
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-[#0D2440]">
                <Inbox className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-3 font-editorial text-2xl font-bold text-[#0D2440]">
              {kpis.inquiriesCount}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Public contact desk messages
            </p>
          </div>
        </section>

        {/* Submissions Management Panel */}
        <section className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] p-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: "all", label: `All (${submissions.length})` },
                  {
                    key: "appointment",
                    label: `Clinic Appointments (${kpis.appointmentsCount})`,
                  },
                  {
                    key: "admission",
                    label: `HND Admissions (${kpis.admissionsCount})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterTab(tab.key)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    filterTab === tab.key
                      ? "bg-[#0D2440] text-white shadow-xs"
                      : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:text-[#0D2440]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search code, patient/applicant, program..."
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs text-[#0D2440] outline-none transition focus:border-[#0E7C7B] focus:bg-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredSubmissions.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-slate-500">
                No clinic appointments or EHIMBS applications match the current filter.
              </div>
            ) : (
              <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
                <thead className="bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Reference &amp; Pillar</th>
                    <th className="px-5 py-3.5">Patient / Applicant</th>
                    <th className="px-5 py-3.5">Department / Program</th>
                    <th className="px-5 py-3.5">Schedule / Academic Info</th>
                    <th className="px-5 py-3.5">Fee</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] bg-white">
                  {filteredSubmissions.map((row) => {
                    const meta = getStatusMeta(row.status);
                    const isAppointment = row.submission_kind === "appointment";
                    return (
                      <tr key={row.id || row.booking_code} className="hover:bg-[#F8FAFC]/70">
                        <td className="whitespace-nowrap px-5 py-4 align-top">
                          <p className="font-mono text-xs font-bold text-[#0D2440]">
                            {row.booking_code}
                          </p>
                          <span
                            className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              isAppointment
                                ? "bg-[#E6F4F4] text-[#0A6261]"
                                : "bg-[#FAF4E8] text-[#8A6324]"
                            }`}
                          >
                            {isAppointment ? (
                              <Stethoscope className="h-3 w-3" />
                            ) : (
                              <GraduationCap className="h-3 w-3" />
                            )}
                            {isAppointment ? "Ejed Clinic" : "EHIMBS HND"}
                          </span>
                        </td>

                        <td className="px-5 py-4 align-top">
                          <p className="font-semibold text-[#0D2440]">
                            {row.applicant_name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {row.applicant_phone}
                          </p>
                          {row.applicant_email && (
                            <p className="text-[11px] text-slate-400">
                              {row.applicant_email}
                            </p>
                          )}
                        </td>

                        <td className="max-w-xs px-5 py-4 align-top">
                          <p className="font-medium text-[#0D2440]">
                            {row.department_or_program}
                          </p>
                          {row.notes && (
                            <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                              {row.notes}
                            </p>
                          )}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 align-top text-xs text-slate-600">
                          {isAppointment ? (
                            <>
                              <p className="font-semibold text-[#0D2440]">
                                {row.preferred_date ?? "Date TBD"}
                              </p>
                              <p className="text-slate-500">
                                {row.preferred_time ? `${row.preferred_time} WAT` : "—"}
                              </p>
                            </>
                          ) : (
                            <>
                              <p className="font-semibold text-[#0D2440]">
                                {row.academic_qualification ?? "Submitted"}
                              </p>
                              <p className="text-slate-500">
                                {row.intake_term ?? "Upcoming Intake"}
                              </p>
                            </>
                          )}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 align-top font-semibold text-[#0D2440]">
                          {formatXaf(row.fee_xaf)}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 align-top">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.bgClass} ${meta.textClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                            />
                            {meta.label}
                          </span>
                        </td>

                        <td className="px-5 py-4 align-top text-right">
                          <div className="flex flex-wrap justify-end gap-1.5">
                            {(
                              [
                                {
                                  status: "confirmed",
                                  label: "Confirm",
                                  cls: "border-[#0E7C7B]/30 bg-[#E6F4F4] text-[#0A6261] hover:bg-[#0E7C7B] hover:text-white",
                                },
                                {
                                  status: "in_review",
                                  label: "In Review",
                                  cls: "border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-700 hover:text-white",
                                },
                                {
                                  status: "completed",
                                  label: "Complete",
                                  cls: "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white",
                                },
                                {
                                  status: "cancelled",
                                  label: "Cancel",
                                  cls: "border-red-200 bg-red-50 text-red-700 hover:bg-red-700 hover:text-white",
                                },
                              ] as const
                            ).map((action) => {
                              const btnKey = `booking:${row.id}:${action.status}`;
                              const busy = updatingKey === btnKey;
                              const isCurrent = row.status === action.status;
                              return (
                                <button
                                  key={action.status}
                                  type="button"
                                  disabled={isCurrent || updatingKey !== null}
                                  onClick={() =>
                                    void handleStatusUpdate(
                                      "booking",
                                      row.id,
                                      action.status
                                    )
                                  }
                                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${action.cls}`}
                                >
                                  {busy ? "..." : action.label}
                                </button>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* General Inquiries Inbox */}
        <section className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="h-5 w-5 text-[#0E7C7B]" />
              <h2 className="text-lg font-bold text-[#0D2440]">
                General Inquiries Inbox ({inquiries.length})
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Submitted via public website contact desk
            </span>
          </div>

          {inquiries.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No general inquiries recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0]">
              {inquiries.map((inq) => {
                const meta = getStatusMeta(inq.status);
                return (
                  <article
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 p-6 lg:flex-row lg:items-start"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.bgClass} ${meta.textClass}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                          />
                          {meta.label}
                        </span>
                        <h3 className="font-sans text-sm font-bold text-[#0D2440]">
                          {inq.subject}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {inq.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-500">
                        <span className="font-semibold text-[#0D2440]">
                          {inq.sender_name}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {inq.sender_phone}
                        </span>
                        {inq.sender_email && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5" />
                            {inq.sender_email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      {(
                        [
                          { status: "read", label: "Mark Read" },
                          { status: "resolved", label: "Resolve" },
                        ] as const
                      ).map((action) => {
                        const isCurrent = inq.status === action.status;
                        const btnKey = `inquiry:${inq.id}:${action.status}`;
                        return (
                          <button
                            key={action.status}
                            type="button"
                            disabled={isCurrent || updatingKey !== null}
                            onClick={() =>
                              void handleStatusUpdate("inquiry", inq.id, action.status)
                            }
                            className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0D2440] transition hover:border-[#0E7C7B] hover:bg-[#E6F4F4] hover:text-[#0A6261] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            {updatingKey === btnKey ? "..." : action.label}
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
