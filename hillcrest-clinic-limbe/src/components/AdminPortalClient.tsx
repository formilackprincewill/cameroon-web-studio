"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Inbox,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/clinic-data";
import type { AdminStatusValue } from "@/lib/validation";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

interface DashboardData {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const STATUS_OPTIONS: Array<{ value: AdminStatusValue; label: string }> = [
  { value: "pending", label: "Pending Triage" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in_progress", label: "In Care / Lab" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function normalizeDashboard(raw: unknown): DashboardData {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = (
    Array.isArray(obj.records)
      ? obj.records
      : Array.isArray(obj.bookings)
        ? obj.bookings
        : []
  ) as AdminRecord[];
  const inquiries = (
    Array.isArray(obj.inquiries) ? obj.inquiries : []
  ) as AdminInquiry[];
  return { records, inquiries };
}

function getStatusBadgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-[#ECFDF5] text-[#059669] border-[#059669]/25";
    case "in_progress":
      return "bg-sky-50 text-[#0B4F6C] border-[#0B4F6C]/25";
    case "completed":
      return "bg-slate-900 text-white border-slate-900";
    case "cancelled":
      return "bg-red-50 text-red-700 border-red-200";
    default:
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export function AdminPortalClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  async function fetchDashboard(pin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setActivePin(pin);
    } catch {
      setError("Network error connecting to the clinic admin server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pinInput.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    newStatus: AdminStatusValue
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToastMessage(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status: newStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not update appointment status.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: newStatus }
              : rec
          ),
        };
      });
      setToastMessage(
        `Updated ${referenceCode} to "${newStatus.replace("_", " ")}".`
      );
    } catch {
      setError("Network error while updating appointment status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPinInput("");
    setError(null);
    setToastMessage(null);
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      const matchesStatus =
        statusFilter === "all" ||
        rec.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesQuery =
        !q ||
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [dashboard, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const confirmedCount = records.filter(
      (r) => r.status === "confirmed" || r.status === "in_progress"
    ).length;
    const revenueXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

    return {
      total: records.length,
      pendingCount,
      confirmedCount,
      inquiriesCount: inquiries.length,
      revenueXaf,
    };
  }, [dashboard]);

  // PIN Login Gate
  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/60 sm:p-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#0B4F6C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Clinic Site</span>
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#059669]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Staff Only
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]">
                Staff Clinical Operations Portal
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Enter your authorized clinic PIN to view patient appointments, update
            triage status, and review corporate referral inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Staff Access PIN
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  placeholder="Enter 4-digit PIN (Demo: 2370)"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3 pl-10 pr-4 font-mono text-sm tracking-widest text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Demo Clinic Staff PIN:{" "}
                <button
                  type="button"
                  onClick={() => setPinInput("2370")}
                  className="font-mono font-bold text-[#0B4F6C] underline"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0B4F6C] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#07394F] disabled:opacity-60"
            >
              {loading ? "Verifying PIN..." : "Unlock Staff Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#0F172A]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs font-medium text-slate-500">
                Limbe Clinical Triage, Appointments &amp; Corporate Desk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#0B4F6C] hover:text-[#0B4F6C]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <Link
              href="/"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toastMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#ECFDF5] px-4 py-3 text-sm font-medium text-[#059669]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Appointments
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#0F172A]">
              {stats.total}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Scheduled &amp; urgent visits
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Pending Triage
            </p>
            <p className="mt-2 text-3xl font-extrabold text-amber-900">
              {stats.pendingCount}
            </p>
            <p className="mt-1 text-xs text-amber-700">
              Awaiting confirmation
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200/80 bg-[#ECFDF5]/60 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
              Confirmed / Active
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#047857]">
              {stats.confirmedCount}
            </p>
            <p className="mt-1 text-xs text-[#059669]">
              In clinic or confirmed
            </p>
          </div>
          <div className="rounded-2xl border border-[#0B4F6C]/20 bg-[#0B4F6C]/[0.04] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B4F6C]">
              Booked Value (Est.)
            </p>
            <p className="mt-2 text-2xl font-extrabold text-[#0B4F6C]">
              {formatXaf(stats.revenueXaf)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {stats.inquiriesCount} corporate/referral inquiries
            </p>
          </div>
        </div>

        {/* Appointments Table */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-[#0B4F6C]" />
              <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Patient Appointments &amp; Lab Bookings
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search code, patient, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-[#F8FAFC] py-2 pl-9 pr-3 text-xs text-[#0F172A] focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#0B4F6C] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No appointments match your current filter.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Reference &amp; Patient</th>
                    <th className="px-5 py-3.5">Service &amp; Summary</th>
                    <th className="px-5 py-3.5">Schedule</th>
                    <th className="px-5 py-3.5">Fee</th>
                    <th className="px-5 py-3.5">Status Control</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.reference_code} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4 align-top">
                        <p className="font-mono text-xs font-bold text-[#0B4F6C]">
                          {rec.reference_code}
                        </p>
                        <p className="mt-0.5 font-semibold text-[#0F172A]">
                          {rec.customer_name || "Patient"}
                        </p>
                        {rec.customer_phone && (
                          <a
                            href={`tel:${rec.customer_phone}`}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0B4F6C]"
                          >
                            <Phone className="h-3 w-3" />
                            <span>{rec.customer_phone}</span>
                          </a>
                        )}
                      </td>
                      <td className="max-w-xs px-5 py-4 align-top">
                        <p className="text-xs font-medium leading-relaxed text-slate-700">
                          {rec.summary || "Clinical visit"}
                        </p>
                        <span className="mt-1.5 inline-block rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                          {rec.record_kind || "consultation"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 align-top text-xs text-slate-700">
                        <div className="flex items-center gap-1.5 font-semibold">
                          <CalendarClock className="h-3.5 w-3.5 text-[#0B4F6C]" />
                          <span>{rec.scheduled_date || "TBD"}</span>
                        </div>
                        <p className="mt-0.5 text-slate-500">
                          {rec.scheduled_time || ""}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 align-top font-bold text-[#0F172A]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </td>
                      <td className="px-5 py-4 align-top">
                        <div className="flex flex-col gap-2">
                          <span
                            className={`inline-flex w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-bold capitalize ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status.replace("_", " ")}
                          </span>
                          <select
                            aria-label={`Update status for ${rec.reference_code}`}
                            disabled={updatingCode === rec.reference_code}
                            value={rec.status}
                            onChange={(e) =>
                              void handleUpdateStatus(
                                rec.reference_code,
                                e.target.value as AdminStatusValue
                              )
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#0B4F6C] focus:outline-none disabled:opacity-50"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                Set: {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Corporate & Referral Inquiries */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Inbox className="h-5 w-5 text-[#059669]" />
            <h2 className="font-editorial text-xl font-semibold text-[#0F172A]">
              Corporate Insurance &amp; Referral Inquiries ({dashboard.inquiries.length})
            </h2>
          </div>

          {dashboard.inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No corporate or referral inquiries recorded yet.
            </p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || `${inq.customer_name}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#0F172A]">
                        {inq.customer_name || "Corporate Contact"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {inq.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
