"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/menu";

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

type AdminStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "ready"
  | "completed"
  | "cancelled";

const STATUS_ACTIONS: Array<{
  status: AdminStatus;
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
    label: "Cooking",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Ready",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Complete",
    style: "border-[#18181B] bg-[#18181B] text-white hover:bg-[#B91C1C]",
  },
  {
    status: "cancelled",
    label: "Cancel",
    style: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
  },
];

function normalizeDashboard(raw: unknown): {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
} {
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

function statusBadgeStyle(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900";
    case "in_progress":
      return "bg-amber-100 text-amber-900";
    case "ready":
      return "bg-sky-100 text-sky-900";
    case "completed":
      return "bg-[#18181B] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#FEF3C7] text-[#92400E]";
  }
}

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "inquiries">("orders");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        setActivePin(null);
      } else {
        const normalized = normalizeDashboard(json.data);
        setRecords(normalized.records);
        setInquiries(normalized.inquiries);
        setActivePin(pinToUse);
      }
    } catch {
      setError("Network error connecting to TFC staff server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(referenceCode: string, status: AdminStatus) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not update order status.");
      } else {
        setRecords((prev) =>
          prev.map((rec) =>
            rec.reference_code === referenceCode ? { ...rec, status } : rec
          )
        );
        setToast(`Updated ${referenceCode} to "${status}"`);
      }
    } catch {
      setError("Network error updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [records, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const pending = records.filter((r) => r.status === "pending").length;
    const active = records.filter((r) =>
      ["confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const completed = records.filter((r) => r.status === "completed").length;
    const revenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return { total: records.length, pending, active, completed, revenue };
  }, [records]);

  // PIN Login View
  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#18181B] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#27272A]/80 p-8 shadow-2xl backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B91C1C]">
              <Flame className="h-6 w-6 text-[#F59E0B]" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-white">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                Kitchen &amp; Counter Staff Portal
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-stone-300">
            Enter your staff PIN to manage live takeaway orders, Kumba
            deliveries, table reservations, and catering inquiries.
          </p>

          {error && (
            <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-3 text-xs font-semibold text-red-200">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void fetchDashboard(pin);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-400">
                Staff PIN
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (Demo: 2370)"
                  className="w-full rounded-xl border border-white/15 bg-[#18181B] py-3.5 pl-11 pr-4 font-mono text-base tracking-widest text-white outline-none focus:border-[#F59E0B]"
                />
              </div>
              <p className="mt-2 text-xs text-stone-400">
                Demo Staff PIN:{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-bold text-[#F59E0B] hover:underline"
                >
                  2370
                </button>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#991B1B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                "Unlock Staff Dashboard"
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to TFC Restaurant Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard View
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#18181B]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#18181B] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B91C1C]">
              <Flame className="h-5 w-5 text-[#F59E0B]" />
            </div>
            <div>
              <h1 className="font-display text-lg font-extrabold leading-tight">
                TFC Kosala Staff Portal
              </h1>
              <p className="text-xs text-stone-400">
                Pa Mbunda Junction · Live Orders &amp; Tables
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/15"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="hidden rounded-xl border border-white/15 px-3.5 py-2 text-xs font-bold text-stone-300 hover:text-white sm:inline-flex"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
                setRecords([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B91C1C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#991B1B]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Total Orders / Tables
              </span>
              <UtensilsCrossed className="h-4 w-4 text-[#B91C1C]" />
            </div>
            <p className="font-display mt-2 text-3xl font-black text-[#18181B]">
              {stats.total}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Pending / Active
              </span>
              <Clock className="h-4 w-4 text-[#F59E0B]" />
            </div>
            <p className="font-display mt-2 text-3xl font-black text-[#B91C1C]">
              {stats.pending}{" "}
              <span className="text-base font-bold text-stone-400">
                / {stats.active} active
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Est. Order Value
              </span>
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-display mt-2 text-2xl font-black text-[#18181B]">
              {formatXaf(stats.revenue)}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">
                Catering Inquiries
              </span>
              <Inbox className="h-4 w-4 text-[#B91C1C]" />
            </div>
            <p className="font-display mt-2 text-3xl font-black text-[#18181B]">
              {inquiries.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "orders"
                  ? "bg-[#18181B] text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-[#18181B]"
              }`}
            >
              Orders &amp; Table Bookings ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "inquiries"
                  ? "bg-[#18181B] text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-[#18181B]"
              }`}
            >
              Catering &amp; Group Inquiries ({inquiries.length})
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, name, dish..."
                  className="rounded-xl border border-stone-300 bg-white py-2 pl-9 pr-3 text-xs font-medium outline-none focus:border-[#B91C1C]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#B91C1C]"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Cooking</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Orders List */}
        {activeTab === "orders" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                No matching orders or table bookings found.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-extrabold text-[#B91C1C]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider ${statusBadgeStyle(
                            rec.status
                          )}`}
                        >
                          {rec.status}
                        </span>
                        {rec.record_kind && (
                          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-stone-600">
                            {rec.record_kind}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-display text-base font-bold text-[#18181B]">
                        {rec.customer_name || "Guest"}{" "}
                        <span className="font-sans text-xs font-medium text-stone-500">
                          · {rec.customer_phone || "No phone"}
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-stone-700">
                        {rec.summary || "No summary"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-display text-lg font-extrabold text-[#18181B]">
                        {formatXaf(Number(rec.total_xaf) || 0)}
                      </p>
                      <p className="text-xs font-medium text-stone-500">
                        {rec.scheduled_date} {rec.scheduled_time}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
                    <span className="mr-1 text-xs font-bold uppercase tracking-wider text-stone-400">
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
                          void handleStatusChange(
                            rec.reference_code,
                            action.status
                          )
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
          /* Inquiries List */
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                No catering or group inquiries yet.
              </div>
            ) : (
              inquiries.map((inq, index) => (
                <div
                  key={inq.id || index}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-base font-bold text-[#18181B]">
                      {inq.customer_name || "Guest"}
                    </p>
                    <span className="text-xs font-semibold text-stone-500">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">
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
