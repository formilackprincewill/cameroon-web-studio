"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CarFront,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/inventory";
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
    label: "Inspecting",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Ready",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Delivered",
    style: "border-[#0C1118] bg-[#0C1118] text-white hover:bg-[#1E293B]",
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
      return "bg-[#0C1118] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-amber-50 text-[#D97706] border border-amber-200";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [tab, setTab] = useState<"bookings" | "inquiries">("bookings");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function loadDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    setStatusNotice(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid staff PIN.");
        return;
      }

      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(data.data));
    } catch {
      setError("Network error while connecting to Miky Auto staff portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin.trim());
  }

  async function handleStatusChange(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setError(null);
    setStatusNotice(null);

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

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to update appointment status.");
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
      setStatusNotice(
        `Updated ${referenceCode} to "${newStatus.replace("_", " ")}".`
      );
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const list = dashboard?.records ?? [];
    return list.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q)
      );
    });
  }, [dashboard, search, statusFilter]);

  const metrics = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const pipelineXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return {
      totalBookings: records.length,
      pendingCount,
      pipelineXaf,
      inquiriesCount: inquiries.length,
    };
  }, [dashboard]);

  // PIN Lock Screen
  if (!activePin || !dashboard) {
    return (
      <div className="showroom-grid flex min-h-screen flex-col items-center justify-center bg-[#0C1118] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#141C27] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Showroom
            </Link>
            <span className="rounded-full bg-[#DC2626]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
              Staff Only
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-lg shadow-red-900/40">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-extrabold tracking-tight text-white">
                {BUSINESS_NAME} Admin
              </h1>
              <p className="text-xs text-slate-400">
                Buea Dealership Operations Desk
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-bold uppercase tracking-wider text-slate-400"
              >
                Showroom Staff PIN
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="staff-pin"
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter staff PIN (Demo: 2370)"
                  className="w-full rounded-xl border border-white/15 bg-[#0C1118] py-3 pl-10 pr-4 font-display text-sm font-bold tracking-widest text-white focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/30"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-950/60 px-4 py-3 text-xs font-medium text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#B91C1C] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking Desk...
                </>
              ) : (
                "Unlock Staff Portal"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-400">
            Demo Staff PIN:{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-display font-bold text-[#F59E0B] underline decoration-dotted hover:text-amber-300"
            >
              2370
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C1118]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0C1118] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              title="Back to Showroom"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <div className="font-editorial text-lg font-extrabold tracking-tight">
                MIKY <span className="text-[#DC2626]">AUTO</span>{" "}
                <span className="text-xs font-semibold text-[#F59E0B]">
                  STAFF PORTAL
                </span>
              </div>
              <div className="text-[11px] text-slate-400">
                Buea Inspections, Pre-Orders &amp; Trade-In Leads
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#B91C1C]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
              <span>Total Bookings</span>
              <CarFront className="h-4 w-4 text-[#DC2626]" />
            </div>
            <div className="font-editorial mt-2 text-3xl font-extrabold text-[#0C1118]">
              {metrics.totalBookings}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
              <span>Pending Review</span>
              <Clock className="h-4 w-4 text-[#D97706]" />
            </div>
            <div className="font-editorial mt-2 text-3xl font-extrabold text-[#D97706]">
              {metrics.pendingCount}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
              <span>Active Pipeline</span>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="font-editorial mt-2 text-2xl font-extrabold text-[#0C1118]">
              {formatXaf(metrics.pipelineXaf)}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
              <span>Trade-In / Import Leads</span>
              <Inbox className="h-4 w-4 text-slate-600" />
            </div>
            <div className="font-editorial mt-2 text-3xl font-extrabold text-[#0C1118]">
              {metrics.inquiriesCount}
            </div>
          </div>
        </div>

        {/* Notices */}
        {statusNotice && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {statusNotice}
          </div>
        )}
        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            {error}
          </div>
        )}

        {/* Tabs & Controls */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                tab === "bookings"
                  ? "bg-[#0C1118] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              Inspections &amp; Pre-Orders ({metrics.totalBookings})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                tab === "inquiries"
                  ? "bg-[#0C1118] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              Trade-In &amp; Import Inquiries ({metrics.inquiriesCount})
            </button>
          </div>

          {tab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search code, client, vehicle..."
                  className="rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs font-medium text-[#0C1118] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0C1118]"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Inspecting / In Progress</option>
                <option value="ready">Ready</option>
                <option value="completed">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {tab === "bookings" ? (
          <div className="mt-5 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No showroom bookings match the current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const isBusy = updatingCode === rec.reference_code;
                const cleanPhone = (rec.customer_phone || "").replace(
                  /[^\d]/g,
                  ""
                );
                return (
                  <div
                    key={rec.reference_code}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-editorial text-base font-extrabold text-[#DC2626]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${statusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status.replace("_", " ")}
                          </span>
                          {rec.record_kind && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                              {rec.record_kind.replace("_", " ")}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display mt-1.5 text-base font-bold text-[#0C1118]">
                          {rec.summary || "Showroom Appointment"}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span>
                            <strong>Client:</strong>{" "}
                            {rec.customer_name || "N/A"}
                          </span>
                          <span>
                            <strong>Phone:</strong>{" "}
                            {rec.customer_phone || "N/A"}
                          </span>
                          {rec.scheduled_date && (
                            <span>
                              <strong>Slot:</strong> {rec.scheduled_date}{" "}
                              {rec.scheduled_time ? `· ${rec.scheduled_time}` : ""}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Est. Value
                        </div>
                        <div className="font-editorial text-lg font-extrabold text-[#0C1118]">
                          {typeof rec.total_xaf === "number"
                            ? formatXaf(rec.total_xaf)
                            : "—"}
                        </div>
                        {cleanPhone && (
                          <a
                            href={`https://wa.me/${cleanPhone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Client
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                      <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Update Status:
                      </span>
                      {STATUS_ACTIONS.map((action) => (
                        <button
                          key={action.status}
                          type="button"
                          disabled={isBusy || rec.status === action.status}
                          onClick={() =>
                            handleStatusChange(rec.reference_code, action.status)
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:opacity-45 ${action.style}`}
                        >
                          {isBusy ? "..." : action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          /* Inquiries Inbox */
          <div className="mt-5 space-y-4">
            {(dashboard.inquiries ?? []).length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No trade-in or custom import inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-display text-base font-bold text-[#0C1118]">
                      {inq.customer_name || "Prospect"}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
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
