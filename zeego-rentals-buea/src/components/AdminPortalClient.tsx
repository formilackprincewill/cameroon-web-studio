"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CarFront,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/fleet";
import type { RecordStatus } from "@/lib/validation";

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

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const STATUS_ACTIONS: Array<{
  status: RecordStatus;
  label: string;
  style: string;
}> = [
  {
    status: "confirmed",
    label: "Confirm",
    style:
      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Assign Driver",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Dispatched",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Complete",
    style:
      "border-[#0F141E]/30 bg-[#0F141E] text-white hover:bg-[#1E293B]",
  },
  {
    status: "cancelled",
    label: "Cancel",
    style: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
  },
];

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = (
    Array.isArray(obj.records)
      ? obj.records
      : Array.isArray(obj.bookings)
        ? obj.bookings
        : Array.isArray(obj.orders)
          ? obj.orders
          : []
  ) as AdminRecord[];
  const inquiries = (
    Array.isArray(obj.inquiries) ? obj.inquiries : []
  ) as AdminInquiry[];
  return { records, inquiries };
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900";
    case "in_progress":
      return "bg-amber-100 text-amber-900";
    case "ready":
      return "bg-sky-100 text-sky-900";
    case "completed":
      return "bg-[#0F141E] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-slate-200 text-slate-800";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [activeView, setActiveView] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Invalid staff PIN.");
        return;
      }
      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setErrorMsg("Unable to reach dispatch API. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    status: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Failed to update status.");
        return;
      }
      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode ? { ...rec, status } : rec
          ),
        };
      });
    } catch {
      setErrorMsg("Network error updating booking status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, searchQuery, statusFilter]);

  const metrics = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const totalRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    const activeCount = records.filter((r) =>
      ["pending", "confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    return {
      totalBookings: records.length,
      activeCount,
      totalRevenue,
      inquiriesCount: inquiries.length,
    };
  }, [dashboard]);

  if (!dashboard || !activePin) {
    return (
      <div className="min-h-screen bg-obsidian-grid flex items-center justify-center px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#171F2E]/95 p-8 shadow-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BUSINESS_NAME}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#059669] text-white shadow-lg shadow-[#059669]/25">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                Mayor Street Dispatch Desk
              </p>
              <h1 className="font-display text-2xl font-extrabold text-white">
                Staff Admin Portal
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-300">
            Enter your ZeeGo staff PIN to manage vehicle reservations, assign
            chauffeurs, and review corporate charter inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Dispatch PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN (Demo: 2370)"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F141E] px-4 py-3 text-center font-mono text-lg font-bold tracking-widest text-white focus:border-[#059669] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-xs font-semibold text-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#059669]/25 transition hover:bg-[#047857] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Dispatch Dashboard"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-400">
            Demo Staff PIN:{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-mono font-bold text-[#F59E0B] underline underline-offset-2"
            >
              2370
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-white/10 bg-[#0F141E] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#059669] text-white">
              <CarFront className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-none">
                ZeeGo Dispatch Admin
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Mayor Street, Molyko · Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setDashboard(null);
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI METRICS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Total Bookings
              </span>
              <CarFront className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#0F141E]">
              {metrics.totalBookings}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Active / Open
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#0F141E]">
              {metrics.activeCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Booked Revenue
              </span>
              <TrendingUp className="h-4 w-4 text-[#059669]" />
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-[#059669]">
              {formatXaf(metrics.totalRevenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Charter Inquiries
              </span>
              <Inbox className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#0F141E]">
              {metrics.inquiriesCount}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        {/* VIEW SWITCHER */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveView("bookings")}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                activeView === "bookings"
                  ? "bg-[#0F141E] text-white"
                  : "text-slate-600 hover:text-[#0F141E]"
              }`}
            >
              Reservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView("inquiries")}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                activeView === "inquiries"
                  ? "bg-[#0F141E] text-white"
                  : "text-slate-600 hover:text-[#0F141E]"
              }`}
            >
              Corporate Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeView === "bookings" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, client, vehicle..."
                  className="rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0F141E] focus:border-[#059669] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-[#0F141E] focus:border-[#059669] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Driver Assigned</option>
                <option value="ready">Dispatched</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* BOOKINGS LIST */}
        {activeView === "bookings" ? (
          <div className="mt-5 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No matching vehicle bookings found.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-extrabold text-[#0F141E]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${statusBadgeClass(rec.status)}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        {rec.record_kind && (
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-600">
                            {rec.record_kind}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#0F141E]">
                        {rec.summary || "Vehicle Reservation"}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">
                          {rec.customer_name || "Guest"}
                        </span>
                        {rec.customer_phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-[#059669]" />
                            {rec.customer_phone}
                          </span>
                        )}
                        {rec.scheduled_date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#059669]" />
                            {rec.scheduled_date}
                          </span>
                        )}
                        {rec.scheduled_time && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
                            {rec.scheduled_time}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-display text-xl font-extrabold text-[#059669]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <span className="mr-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Update:
                    </span>
                    {STATUS_ACTIONS.map((action) => (
                      <button
                        key={action.status}
                        type="button"
                        disabled={
                          updatingCode === rec.reference_code ||
                          rec.status === action.status
                        }
                        onClick={() =>
                          handleStatusUpdate(rec.reference_code, action.status)
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:opacity-45 ${action.style}`}
                      >
                        {updatingCode === rec.reference_code
                          ? "..."
                          : action.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          /* INQUIRIES LIST */
          <div className="mt-5 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No corporate or charter inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-base font-bold text-[#0F141E]">
                      {inq.customer_name || "Corporate Inquiry"}
                    </p>
                    <span className="text-xs font-semibold text-[#059669]">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
