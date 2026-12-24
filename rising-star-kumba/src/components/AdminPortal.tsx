"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Wallet,
  XCircle,
} from "lucide-react";
import { ACADEMY_INFO, formatXaf } from "@/lib/academy";

interface AdminRecord {
  id: string;
  reference_code: string;
  record_type?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  service_name: string;
  preferred_date?: string;
  preferred_time?: string;
  party_size?: number;
  amount_xaf?: number;
  status: string;
  notes?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject: string;
  message: string;
  created_at?: string;
}

function normalizeDashboard(raw: unknown): {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
} {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const recordsRaw = obj.records ?? obj.bookings ?? obj.applications ?? [];
  const inquiriesRaw = obj.inquiries ?? obj.messages ?? [];

  return {
    records: Array.isArray(recordsRaw) ? (recordsRaw as AdminRecord[]) : [],
    inquiries: Array.isArray(inquiriesRaw) ? (inquiriesRaw as AdminInquiry[]) : [],
  };
}

function statusPillClasses(status: string): string {
  const s = (status || "pending").toLowerCase();
  if (s === "confirmed") return "bg-[#1B5E4B]/12 text-[#1B5E4B] border-[#1B5E4B]/30";
  if (s === "completed") return "bg-[#102442]/12 text-[#102442] border-[#102442]/30";
  if (s === "cancelled") return "bg-red-50 text-red-700 border-red-200";
  return "bg-[#C99535]/15 text-[#8A6114] border-[#C99535]/40";
}

export default function AdminPortal() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(data.error ?? "Invalid Admissions Portal PIN.");
        return;
      }

      const normalized = normalizeDashboard(data.dashboard);
      setRecords(normalized.records);
      setInquiries(normalized.inquiries);
      setActivePin(pinToUse);
    } catch {
      setAuthError("Network error while connecting to Admissions Portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pinInput.trim());
  }

  async function handleUpdateStatus(recordId: string, nextStatus: string) {
    if (!activePin) return;
    setUpdatingId(recordId);
    setActionFeedback(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          recordId,
          status: nextStatus,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setActionFeedback(data.error ?? "Could not update status.");
        return;
      }

      setRecords((prev) =>
        prev.map((r) => (r.id === recordId ? { ...r, status: nextStatus } : r))
      );
      setActionFeedback(`Application status updated to "${nextStatus}".`);
    } catch {
      setActionFeedback("Network error while updating application status.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setPinInput("");
    setRecords([]);
    setInquiries([]);
    setActionFeedback(null);
  }

  const kpis = useMemo(() => {
    const total = records.length;
    const pending = records.filter((r) => (r.status || "").toLowerCase() === "pending").length;
    const confirmedOrDone = records.filter((r) => {
      const s = (r.status || "").toLowerCase();
      return s === "confirmed" || s === "completed";
    }).length;
    const pipelineXaf = records
      .filter((r) => (r.status || "").toLowerCase() !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.amount_xaf) || 0), 0);

    return { total, pending, confirmedOrDone, pipelineXaf };
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesStatus =
        statusFilter === "all" || (r.status || "").toLowerCase() === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (r.reference_code || "").toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.service_name || "").toLowerCase().includes(q) ||
        (r.customer_phone || "").toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [records, statusFilter, searchTerm]);

  if (!activePin) {
    return (
      <div className="min-h-screen bg-[#102442] text-[#FAF9F5] flex flex-col justify-between px-4 py-10">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DFB054] hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Rising Star Academy Website
          </Link>

          <div className="rounded-2xl bg-[#FAF9F5] text-[#102442] p-7 sm:p-8 shadow-2xl border border-[#C99535]/35">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-[#102442] flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-[#C99535]" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1B5E4B]">
                  Rising Star Academy · Kumba
                </p>
                <h1 className="font-editorial text-xl font-bold text-[#102442]">
                  Admissions Admin Portal
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#102442]/75 leading-relaxed">
              Enter the staff security PIN to review student admissions, update enrollment
              statuses, and respond to parent inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-bold uppercase tracking-wider text-[#102442]/75 mb-1.5"
                >
                  Staff Security PIN
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#102442]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-pin"
                    type="password"
                    inputMode="numeric"
                    required
                    placeholder="Enter 4-digit PIN"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-full rounded-xl border border-[#102442]/20 bg-white pl-10 pr-4 py-3 text-sm font-mono tracking-widest text-[#102442] focus:border-[#1B5E4B] focus:outline-none focus:ring-2 focus:ring-[#1B5E4B]/20"
                  />
                </div>
              </div>

              {authError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#102442] px-5 py-3 text-sm font-bold text-[#FAF9F5] hover:bg-[#1B5E4B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <KeyRound className="h-4 w-4 text-[#C99535]" />
                {loading ? "Verifying PIN..." : "Unlock Admissions Portal"}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#102442]/10 flex items-center justify-between text-xs text-[#102442]/65">
              <span>
                Demo PIN: <strong className="font-mono text-[#102442]">{ACADEMY_INFO.demoAdminPin}</strong>
              </span>
              <button
                type="button"
                onClick={() => setPinInput(ACADEMY_INFO.demoAdminPin)}
                className="font-semibold text-[#1B5E4B] hover:underline cursor-pointer"
              >
                Fill Demo PIN
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#FAF9F5]/45 mt-8">
          {ACADEMY_INFO.name} · {ACADEMY_INFO.locationShort}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#102442]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-[#102442] text-[#FAF9F5] border-b border-[#C99535]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#FAF9F5]/10 border border-[#C99535]/40 flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-[#C99535]" />
            </div>
            <div>
              <h1 className="font-editorial font-bold text-base sm:text-lg text-white leading-tight">
                Rising Star Academy — Admissions Portal
              </h1>
              <p className="text-[11px] text-[#DFB054]">
                Barombi-Kang, Buea Road, Kumba · Live Supabase Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FAF9F5]/20 bg-[#FAF9F5]/10 px-3 py-2 text-xs font-semibold text-[#FAF9F5] hover:bg-[#FAF9F5]/20 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FAF9F5]/20 px-3 py-2 text-xs font-semibold text-[#FAF9F5] hover:bg-[#FAF9F5]/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C99535] px-3 py-2 text-xs font-bold text-[#102442] hover:bg-[#DFB054] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-[#102442]/10 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#102442]/60">
                Total Applications
              </p>
              <FileText className="h-4 w-4 text-[#102442]" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#102442]">{kpis.total}</p>
            <p className="mt-1 text-xs text-[#102442]/55">Admissions &amp; campus tours</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#C99535]/30 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A6114]">
                Pending Review
              </p>
              <Clock className="h-4 w-4 text-[#C99535]" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#102442]">{kpis.pending}</p>
            <p className="mt-1 text-xs text-[#102442]/55">Awaiting admissions call</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#1B5E4B]/25 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1B5E4B]">
                Confirmed / Enrolled
              </p>
              <CheckCircle2 className="h-4 w-4 text-[#1B5E4B]" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#102442]">
              {kpis.confirmedOrDone}
            </p>
            <p className="mt-1 text-xs text-[#102442]/55">Confirmed or completed</p>
          </div>

          <div className="rounded-2xl bg-[#102442] text-[#FAF9F5] p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#DFB054]">
                Registration Pipeline
              </p>
              <Wallet className="h-4 w-4 text-[#C99535]" />
            </div>
            <p className="mt-2 font-editorial text-2xl font-bold text-white">
              {formatXaf(kpis.pipelineXaf)}
            </p>
            <p className="mt-1 text-xs text-[#FAF9F5]/65">Active non-cancelled fees</p>
          </div>
        </section>

        {actionFeedback && (
          <div className="rounded-xl bg-[#1B5E4B]/10 border border-[#1B5E4B]/30 px-4 py-3 text-sm font-medium text-[#1B5E4B] flex items-center justify-between">
            <span>{actionFeedback}</span>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-xs font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Applications Table */}
        <section className="rounded-2xl bg-white border border-[#102442]/12 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#102442]/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#102442]">
                Student Admissions &amp; Campus Tour Requests
              </h2>
              <p className="text-xs text-[#102442]/60 mt-0.5">
                Update status with one click; changes sync live to the Parent Application Tracker.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="h-4 w-4 text-[#102442]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ref, parent, program..."
                  className="rounded-lg border border-[#102442]/20 bg-[#FAF9F5] pl-9 pr-3 py-2 text-xs text-[#102442] focus:border-[#1B5E4B] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-[#FAF9F5] p-1 border border-[#102442]/10 text-xs">
                {["all", "pending", "confirmed", "completed", "cancelled"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-md px-2.5 py-1 font-semibold capitalize transition-colors cursor-pointer ${
                      statusFilter === st
                        ? "bg-[#102442] text-white"
                        : "text-[#102442]/70 hover:text-[#102442]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#102442]/10 text-left text-sm">
              <thead className="bg-[#FAF9F5] text-[11px] font-bold uppercase tracking-wider text-[#102442]/65">
                <tr>
                  <th className="px-5 py-3.5">Reference &amp; Parent</th>
                  <th className="px-5 py-3.5">Academic Program</th>
                  <th className="px-5 py-3.5">Schedule &amp; Fee</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">1-Click Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#102442]/8 bg-white">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#102442]/55">
                      No applications match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((rec) => {
                    const isUpdating = updatingId === rec.id;
                    return (
                      <tr key={rec.id} className="hover:bg-[#FAF9F5]/60 transition-colors">
                        <td className="px-5 py-4 align-top">
                          <p className="font-mono text-xs font-bold text-[#102442]">
                            {rec.reference_code}
                          </p>
                          <p className="font-semibold text-[#102442] mt-0.5">{rec.customer_name}</p>
                          <p className="text-xs text-[#102442]/65">{rec.customer_phone}</p>
                          {rec.notes && (
                            <p className="mt-1.5 text-xs text-[#102442]/70 max-w-xs line-clamp-2">
                              {rec.notes}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <p className="font-medium text-[#102442] max-w-xs">{rec.service_name}</p>
                          {rec.party_size && (
                            <p className="text-xs text-[#102442]/55 mt-0.5">
                              Students/Visitors: {rec.party_size}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top whitespace-nowrap">
                          <p className="font-medium text-[#102442]">
                            {rec.preferred_date ?? "—"}
                          </p>
                          <p className="text-xs text-[#102442]/60">
                            {rec.preferred_time ?? "Morning"}
                          </p>
                          <p className="text-xs font-bold text-[#1B5E4B] mt-1">
                            {formatXaf(Number(rec.amount_xaf) || 0)}
                          </p>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${statusPillClasses(
                              rec.status
                            )}`}
                          >
                            {rec.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 align-top text-right">
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            {rec.status !== "confirmed" && (
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleUpdateStatus(rec.id, "confirmed")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#1B5E4B] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#247860] disabled:opacity-50 cursor-pointer"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Confirm
                              </button>
                            )}
                            {rec.status !== "completed" && (
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleUpdateStatus(rec.id, "completed")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#102442] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1A355E] disabled:opacity-50 cursor-pointer"
                              >
                                Enrolled
                              </button>
                            )}
                            {rec.status !== "cancelled" && (
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() => handleUpdateStatus(rec.id, "cancelled")}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 cursor-pointer"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Parent Inquiries Inbox */}
        <section className="rounded-2xl bg-white border border-[#102442]/12 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#102442]/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Inbox className="h-5 w-5 text-[#1B5E4B]" />
              <div>
                <h2 className="font-editorial text-xl font-bold text-[#102442]">
                  Parent Inquiries Inbox
                </h2>
                <p className="text-xs text-[#102442]/60">
                  Direct messages submitted via the Parent Desk ({inquiries.length} total)
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#102442]/10">
            {inquiries.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#102442]/55">
                No parent inquiries recorded yet.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div key={inq.id ?? `${inq.customer_phone}-${idx}`} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-editorial font-bold text-[#102442]">{inq.subject}</p>
                      <p className="text-xs font-semibold text-[#1B5E4B] mt-0.5">
                        From: {inq.customer_name}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#102442]/70">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-[#C99535]" />
                        {inq.customer_phone}
                      </span>
                      {inq.customer_email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5 text-[#1B5E4B]" />
                          {inq.customer_email}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#102442]/80 leading-relaxed bg-[#FAF9F5] rounded-xl p-3.5 border border-[#102442]/8">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
