"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/menu";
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
      "border-emerald-500/40 bg-emerald-950/50 text-emerald-200 hover:bg-emerald-900/60",
  },
  {
    status: "in_progress",
    label: "Preparing",
    style:
      "border-amber-500/40 bg-amber-950/50 text-amber-200 hover:bg-amber-900/60",
  },
  {
    status: "ready",
    label: "Ready",
    style: "border-sky-500/40 bg-sky-950/50 text-sky-200 hover:bg-sky-900/60",
  },
  {
    status: "completed",
    label: "Complete",
    style:
      "border-[#D4A359] bg-[#D4A359] text-[#0D0A0B] hover:bg-[#E8C78B]",
  },
  {
    status: "cancelled",
    label: "Cancel",
    style: "border-red-500/40 bg-red-950/40 text-red-200 hover:bg-red-900/50",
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
      return "bg-emerald-500/20 text-emerald-200 border border-emerald-500/30";
    case "in_progress":
      return "bg-amber-500/20 text-amber-200 border border-amber-500/30";
    case "ready":
      return "bg-sky-500/20 text-sky-200 border border-sky-500/30";
    case "completed":
      return "bg-[#D4A359]/25 text-[#E8C78B] border border-[#D4A359]/40";
    case "cancelled":
      return "bg-red-500/20 text-red-200 border border-red-500/30";
    default:
      return "bg-[#C85A32]/20 text-[#F2A081] border border-[#C85A32]/40";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        return;
      }
      setAuthenticatedPin(targetPin);
      setDashboard(normalizeDashboard(json.data));
    } catch {
      setError("Could not connect to LA CENA staff portal.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    void loadDashboard(pin.trim());
  }

  async function handleStatusChange(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: newStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to update status.");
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
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.reference_code.toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.customer_phone || "").toLowerCase().includes(q) ||
        (r.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, statusFilter, searchQuery]);

  const metrics = useMemo(() => {
    const records = dashboard?.records ?? [];
    const activeCount = records.filter(
      (r) => r.status !== "completed" && r.status !== "cancelled"
    ).length;
    const totalRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return {
      totalBookings: records.length,
      activeCount,
      totalRevenue,
      inquiriesCount: dashboard?.inquiries.length ?? 0,
    };
  }, [dashboard]);

  if (!authenticatedPin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0D0A0B] px-4 py-12 text-[#FAF6F0]">
        <div className="w-full max-w-md rounded-2xl border border-[#D4A359]/30 bg-[#161113] p-8 shadow-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#B9AEA0] hover:text-[#D4A359]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to LA CENA
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4A359]/50 bg-[#0D0A0B] text-[#D4A359]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl text-[#FAF6F0]">
                Staff Admin Portal
              </h1>
              <p className="text-xs text-[#B9AEA0]">{BUSINESS_NAME}</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A359]">
                Enter Staff PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                required
                className="w-full rounded-xl border border-[#FAF6F0]/15 bg-[#0D0A0B] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-sm text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A359] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0B] transition-all hover:bg-[#E8C78B] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Unlock Hospitality Desk"
              )}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-[#D4A359]/20 bg-[#0D0A0B]/70 p-3.5 text-center text-xs text-[#B9AEA0]">
            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#D4A359]" />
            Demo Staff PIN:{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-mono font-semibold text-[#E8C78B] underline decoration-[#D4A359]/50 underline-offset-2"
            >
              2370
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0A0B] text-[#FAF6F0]">
      {/* Top Bar */}
      <header className="border-b border-[#D4A359]/20 bg-[#120D0F]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F0]/15 px-3 py-1.5 text-xs text-[#B9AEA0] hover:border-[#D4A359] hover:text-[#FAF6F0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site
            </Link>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#FAF6F0]">
                LA CENA — Staff Desk
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359]">
                Molyko, Buea · Live Supabase Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A359]/40 bg-[#161113] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C78B] hover:bg-[#D4A359] hover:text-[#0D0A0B]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F0]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B9AEA0] hover:border-red-400/50 hover:text-red-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5">
            <div className="flex items-center justify-between text-[#D4A359]">
              <span className="text-xs uppercase tracking-[0.16em]">
                Total Records
              </span>
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <p className="font-editorial mt-2 text-3xl text-[#FAF6F0]">
              {metrics.totalBookings}
            </p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5">
            <div className="flex items-center justify-between text-[#C85A32]">
              <span className="text-xs uppercase tracking-[0.16em]">
                Active Queue
              </span>
              <CalendarClock className="h-4 w-4" />
            </div>
            <p className="font-editorial mt-2 text-3xl text-[#FAF6F0]">
              {metrics.activeCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="text-xs uppercase tracking-[0.16em]">
                Booked Value
              </span>
              <TrendingUp className="h-4 w-4" />
            </div>
            <p className="font-editorial mt-2 text-2xl text-[#D4A359]">
              {formatXaf(metrics.totalRevenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5">
            <div className="flex items-center justify-between text-sky-400">
              <span className="text-xs uppercase tracking-[0.16em]">
                Guest Inquiries
              </span>
              <Inbox className="h-4 w-4" />
            </div>
            <p className="font-editorial mt-2 text-3xl text-[#FAF6F0]">
              {metrics.inquiriesCount}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF6F0]/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                activeTab === "records"
                  ? "bg-[#D4A359] text-[#0D0A0B]"
                  : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0]"
              }`}
            >
              Bookings &amp; Orders ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                activeTab === "inquiries"
                  ? "bg-[#D4A359] text-[#0D0A0B]"
                  : "border border-[#FAF6F0]/15 bg-[#161113] text-[#B9AEA0]"
              }`}
            >
              Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#8D8276]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code or guest..."
                  className="rounded-full border border-[#FAF6F0]/15 bg-[#161113] py-2 pr-4 pl-9 text-xs text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#FAF6F0]/15 bg-[#161113] px-3.5 py-2 text-xs text-[#FAF6F0] focus:border-[#D4A359] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Preparing</option>
                <option value="ready">Ready</option>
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
              <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-10 text-center text-sm text-[#B9AEA0]">
                No bookings or orders match the current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5 transition-colors hover:border-[#D4A359]/35"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-bold text-[#D4A359]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        {rec.record_kind && (
                          <span className="rounded-full border border-[#FAF6F0]/15 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#B9AEA0]">
                            {rec.record_kind}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#FAF6F0]">
                        {rec.customer_name || "Guest"} ·{" "}
                        <span className="text-[#B9AEA0]">
                          {rec.customer_phone || "No phone"}
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-[#D8CFC4]">
                        {rec.summary || "LA CENA Booking"}
                      </p>
                      <p className="mt-1 text-xs text-[#8D8276]">
                        Scheduled: {rec.scheduled_date || "—"}{" "}
                        {rec.scheduled_time ? `at ${rec.scheduled_time}` : ""}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-base font-semibold text-[#D4A359]">
                        {typeof rec.total_xaf === "number" && rec.total_xaf > 0
                          ? formatXaf(rec.total_xaf)
                          : "Pay at Table"}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#FAF6F0]/10 pt-4">
                    <span className="mr-1 text-[11px] uppercase tracking-[0.14em] text-[#8D8276]">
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
                        className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all disabled:opacity-40 ${action.style}`}
                      >
                        {action.label}
                      </button>
                    ))}
                    {updatingCode === rec.reference_code && (
                      <Loader2 className="h-4 w-4 animate-spin text-[#D4A359]" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-10 text-center text-sm text-[#B9AEA0]">
                No guest inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? idx}
                  className="rounded-2xl border border-[#FAF6F0]/10 bg-[#161113] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#D4A359]" />
                      <span className="font-medium text-[#FAF6F0]">
                        {inq.customer_name || "Guest"}
                      </span>
                      <span className="text-xs text-[#B9AEA0]">
                        · {inq.customer_phone}
                      </span>
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-[#8D8276]">
                        {new Date(inq.created_at).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#D8CFC4]">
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
