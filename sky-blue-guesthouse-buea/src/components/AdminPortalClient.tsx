"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Calendar,
  CheckCircle2,
  Clock,
  CloudSun,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";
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
    style: "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Checked In",
    style: "border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "ready",
    label: "Room Ready",
    style: "border-indigo-200 bg-indigo-50 text-indigo-900 hover:bg-indigo-100",
  },
  {
    status: "completed",
    label: "Complete",
    style: "border-[#1E40AF] bg-[#1E40AF] text-white hover:bg-[#152D7A]",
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
      return "bg-sky-100 text-sky-900";
    case "ready":
      return "bg-indigo-100 text-indigo-900";
    case "completed":
      return "bg-[#1E40AF] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-amber-100 text-amber-900";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState<string>("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Network error while connecting to reception dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    nextStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not update reservation status.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode
            ? { ...rec, status: nextStatus }
            : rec
        ),
      }));
    } catch {
      setError("Network error while updating reservation status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const stats = useMemo(() => {
    const total = dashboard.records.length;
    const pending = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const confirmed = dashboard.records.filter((r) =>
      ["confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const revenueXaf = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return { total, pending, confirmed, revenueXaf };
  }, [dashboard.records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-mountain-mist px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-white">
                <CloudSun className="h-5 w-5 text-[#38BDF8]" />
              </div>
              <div>
                <p className="font-serif-editorial text-lg font-semibold text-[#0F172A]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C59B5F]">
                  Staff Reception Portal
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1E40AF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site
            </Link>
          </div>

          <div className="mt-7">
            <h1 className="font-serif-editorial text-2xl font-semibold text-[#0F172A]">
              Front Desk Sign-In
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Enter your staff PIN to manage Buea room reservations, guest
              check-ins, and long-stay inquiries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff_pin"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
              >
                Staff PIN
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="staff_pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3 pl-10 pr-4 text-sm tracking-[0.25em] text-[#0F172A] focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#152D7A] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Reception Dashboard"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Demo Staff PIN:{" "}
            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-[#1E40AF]">
              2370
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-white">
              <CloudSun className="h-5 w-5 text-[#38BDF8]" />
            </div>
            <div>
              <h1 className="font-serif-editorial text-lg font-semibold text-[#0F172A]">
                {BUSINESS_NAME} — Reception Desk
              </h1>
              <p className="text-xs text-slate-500">
                Bokwai Garage Junction, Buea · Live Supabase Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setDashboard({ records: [], inquiries: [] });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Total Reservations</span>
              <BedDouble className="h-4 w-4 text-[#1E40AF]" />
            </div>
            <p className="mt-2 font-serif-editorial text-3xl font-bold text-[#0F172A]">
              {stats.total}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Pending Review</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-serif-editorial text-3xl font-bold text-amber-700">
              {stats.pending}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Confirmed / Active</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-serif-editorial text-3xl font-bold text-emerald-700">
              {stats.confirmed}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Active Pipeline</span>
              <TrendingUp className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-[#1E40AF]">
              {formatXaf(stats.revenueXaf)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "records"
                  ? "bg-[#1E40AF] text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              Reservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#1E40AF] text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Guest Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, guest, room..."
                  className="rounded-full border border-slate-300 bg-white py-1.5 pl-9 pr-4 text-xs text-[#0F172A] focus:border-[#1E40AF] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Checked In</option>
                <option value="ready">Room Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                No reservations match your current filter.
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
                        <span className="font-mono text-sm font-bold text-[#1E40AF]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        {rec.scheduled_date && (
                          <span className="text-xs text-slate-500">
                            Check-In: {rec.scheduled_date}{" "}
                            {rec.scheduled_time ? `(${rec.scheduled_time})` : ""}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-serif-editorial text-lg font-semibold text-[#0F172A]">
                        {rec.customer_name || "Guest"}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {rec.customer_phone}
                        {rec.customer_email ? ` · ${rec.customer_email}` : ""}
                      </p>
                      {rec.summary && (
                        <p className="mt-2 text-sm text-slate-700">
                          {rec.summary}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-500">Total</p>
                      <p className="font-serif-editorial text-xl font-bold text-[#0F172A]">
                        {formatXaf(Number(rec.total_xaf) || 0)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Set Status:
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
                          void handleUpdateStatus(
                            rec.reference_code,
                            action.status
                          )
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-45 ${action.style}`}
                      >
                        {updatingCode === rec.reference_code
                          ? "Updating..."
                          : action.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                No guest inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-serif-editorial text-lg font-semibold text-[#0F172A]">
                        {inq.customer_name || "Prospective Guest"}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-slate-600">
                        <Phone className="h-3.5 w-3.5 text-[#1E40AF]" />
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-slate-400">
                        {new Date(inq.created_at).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 rounded-xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700">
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
