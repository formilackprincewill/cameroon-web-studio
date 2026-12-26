"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/hotel";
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
    label: "Checked In",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "ready",
    label: "Room Ready",
    style:
      "border-indigo-300 bg-indigo-50 text-indigo-900 hover:bg-indigo-100",
  },
  {
    status: "completed",
    label: "Checked Out",
    style:
      "border-[#14213D]/30 bg-[#14213D] text-[#F9F7F3] hover:bg-[#0D1629]",
  },
  {
    status: "cancelled",
    label: "Cancel",
    style: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
  },
];

const STATUS_PILL: Record<string, string> = {
  pending: "border-amber-300 bg-amber-50 text-amber-900",
  confirmed: "border-emerald-300 bg-emerald-50 text-emerald-900",
  in_progress: "border-sky-300 bg-sky-50 text-sky-900",
  ready: "border-indigo-300 bg-indigo-50 text-indigo-900",
  completed: "border-[#14213D]/30 bg-[#14213D] text-[#F9F7F3]",
  cancelled: "border-red-200 bg-red-50 text-red-800",
};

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

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  async function fetchDashboard(pinToUse: string) {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }
      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Network error connecting to Staff Portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(referenceCode: string, status: RecordStatus) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast("");
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not update booking status.");
        return;
      }
      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode ? { ...rec, status } : rec
        ),
      }));
      setToast(`Updated ${referenceCode} → ${status.replace("_", " ")}`);
    } catch {
      setError("Network error updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const stats = useMemo(() => {
    const totalBookings = dashboard.records.length;
    const pendingCount = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const confirmedRevenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return {
      totalBookings,
      pendingCount,
      confirmedRevenue,
      inquiriesCount: dashboard.inquiries.length,
    };
  }, [dashboard]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q)
      );
    });
  }, [dashboard.records, search, statusFilter]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9F7F3] px-4 py-12">
        <div className="w-full max-w-md rounded-sm border border-[#14213D]/15 bg-white p-8 shadow-lg">
          <div className="flex items-center justify-between border-b border-[#14213D]/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#14213D] font-serif text-lg font-semibold text-[#C59B5F]">
                KH
              </div>
              <div>
                <h1 className="font-serif text-xl font-semibold text-[#14213D]">
                  Front-Desk Admin
                </h1>
                <p className="text-xs text-[#A67E45]">{BUSINESS_NAME}</p>
              </div>
            </div>
            <Lock className="h-5 w-5 text-[#C59B5F]" />
          </div>

          <p className="mt-5 text-sm text-[#5A6577]">
            Enter the authorized Kanton Hotel staff PIN to manage guest
            reservations, room check-ins, and corporate group inquiries.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchDashboard(pin);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="staff_pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
              >
                Staff PIN
              </label>
              <input
                id="staff_pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="Enter 4-digit PIN (Demo: 2370)"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-[#F9F7F3] px-4 py-3 font-mono text-base tracking-[0.3em] text-[#14213D] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-sm border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#14213D] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F9F7F3] transition-colors hover:bg-[#0D1629] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
                  Unlock Staff Portal
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-[#14213D]/10 pt-4 text-xs text-[#5A6577]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#A67E45]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Hotel Site
            </Link>
            <span>Demo PIN: 2370</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F3] pb-16">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#14213D] text-[#F9F7F3]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#C59B5F]/60 bg-[#0D1629] font-serif text-base font-semibold text-[#C59B5F]">
              KH
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold text-white">
                {BUSINESS_NAME} — Staff Portal
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C59B5F]">
                Live Reservations & Front-Desk Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#C59B5F] ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setToast("");
              }}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#C59B5F] px-3 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#d4ab6f]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-[#14213D]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
              <span>Total Reservations</span>
              <BedDouble className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#14213D]">
              {stats.totalBookings}
            </p>
          </div>

          <div className="rounded-sm border border-[#14213D]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
              <span>Pending Confirmation</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#14213D]">
              {stats.pendingCount}
            </p>
          </div>

          <div className="rounded-sm border border-[#14213D]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
              <span>Active Room Value</span>
              <TrendingUp className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="mt-2 font-serif text-2xl font-semibold text-[#14213D]">
              {formatXaf(stats.confirmedRevenue)}
            </p>
          </div>

          <div className="rounded-sm border border-[#14213D]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
              <span>Group Inquiries</span>
              <Inbox className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-[#14213D]">
              {stats.inquiriesCount}
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#14213D]/10 pb-4">
          <div className="inline-flex rounded-sm border border-[#14213D]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                activeTab === "bookings"
                  ? "bg-[#14213D] text-[#F9F7F3]"
                  : "text-[#1F2937]/75 hover:text-[#14213D]"
              }`}
            >
              Room Reservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider ${
                activeTab === "inquiries"
                  ? "bg-[#14213D] text-[#F9F7F3]"
                  : "text-[#1F2937]/75 hover:text-[#14213D]"
              }`}
            >
              Group Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5A6577]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search code, guest, phone..."
                  className="rounded-sm border border-[#14213D]/15 bg-white py-2 pl-8 pr-3 text-xs text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm border border-[#14213D]/15 bg-white px-3 py-2 text-xs text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Checked In</option>
                <option value="ready">Room Ready</option>
                <option value="completed">Checked Out</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-sm border border-[#14213D]/10 bg-white p-10 text-center text-sm text-[#5A6577]">
                No room reservations match your current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-sm border border-[#14213D]/12 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#14213D]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                            STATUS_PILL[rec.status] || STATUS_PILL.pending
                          }`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        {rec.scheduled_date && (
                          <span className="text-xs text-[#5A6577]">
                            Check-in: <strong>{rec.scheduled_date}</strong>{" "}
                            {rec.scheduled_time ? `(${rec.scheduled_time})` : ""}
                          </span>
                        )}
                      </div>

                      <p className="font-serif text-lg font-semibold text-[#14213D]">
                        {rec.customer_name || "Guest"}{" "}
                        <span className="font-sans text-xs font-normal text-[#5A6577]">
                          · {rec.customer_phone || "No phone"}
                          {rec.customer_email ? ` · ${rec.customer_email}` : ""}
                        </span>
                      </p>

                      <p className="text-sm text-[#1F2937]/85">
                        {rec.summary || "Room reservation"}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:items-end">
                      {typeof rec.total_xaf === "number" && (
                        <p className="font-serif text-xl font-bold text-[#14213D]">
                          {formatXaf(rec.total_xaf)}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {STATUS_ACTIONS.map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            disabled={
                              updatingCode === rec.reference_code ||
                              rec.status === action.status
                            }
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                action.status
                              )
                            }
                            className={`rounded-sm border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:opacity-45 ${action.style}`}
                          >
                            {updatingCode === rec.reference_code
                              ? "..."
                              : action.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-sm border border-[#14213D]/10 bg-white p-10 text-center text-sm text-[#5A6577]">
                No corporate, conference, or long-stay inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-sm border border-[#14213D]/12 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-serif text-lg font-semibold text-[#14213D]">
                      {inq.customer_name || "Prospective Client"}
                    </p>
                    <p className="text-xs text-[#5A6577]">
                      {inq.customer_phone || ""}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2937]/85">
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
