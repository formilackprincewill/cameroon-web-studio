"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
  CheckCircle2,
  Clock,
  Inbox,
  Leaf,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  UtensilsCrossed,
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

const STATUS_ACTIONS: Array<{ status: RecordStatus; label: string; style: string }> = [
  {
    status: "confirmed",
    label: "Confirm",
    style: "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Preparing",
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
    style: "border-[#1A3B2B]/30 bg-[#1A3B2B] text-[#FAF8F3] hover:bg-[#11281D]",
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
      return "bg-[#1A3B2B] text-[#FAF8F3]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#F7E8D4] text-[#A5611E]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [filterKind, setFilterKind] = useState<"all" | "order" | "event">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid PIN.");
        return;
      }
      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(data.data));
    } catch {
      setError("Could not connect to Garden Park server.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(referenceCode: string, status: RecordStatus) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setToast(data.error || "Status update failed.");
        return;
      }

      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              records: prev.records.map((r) =>
                r.reference_code === referenceCode ? { ...r, status } : r
              ),
            }
          : prev
      );
      setToast(`Updated ${referenceCode} → ${status.replace("_", " ")}`);
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((r) => {
      if (filterKind !== "all" && (r.record_kind || "order") !== filterKind) {
        return false;
      }
      if (!q) return true;
      return (
        r.reference_code.toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, filterKind, searchQuery]);

  const kpis = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const pendingActive = records.filter((r) =>
      ["pending", "confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const totalRevenueXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const eventCount = records.filter((r) => r.record_kind === "event").length;

    return {
      totalRecords: records.length,
      pendingActive,
      totalRevenueXaf,
      inquiriesCount: inquiries.length,
      eventCount,
    };
  }, [dashboard]);

  if (!dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#1A3B2B] px-4 py-12 text-[#FAF8F3]">
        <div className="w-full max-w-md rounded-3xl bg-[#FAF8F3] p-8 text-[#1D1B18] shadow-2xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3B2B] hover:text-[#C67A2E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Restaurant
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7E8D4] px-3 py-1 text-[11px] font-semibold text-[#A5611E]">
              Demo PIN: 2370
            </span>
          </div>

          <div className="mt-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A3B2B] text-[#F7E8D4]">
              <Lock className="h-6 w-6" />
            </span>
            <h1 className="font-display mt-4 text-2xl font-semibold text-[#1A3B2B]">
              {BUSINESS_NAME} Portal
            </h1>
            <p className="mt-1.5 text-sm text-[#5C5851]">
              Enter your staff PIN to manage Kumba dining orders, garden events,
              and customer inquiries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                Restaurant Manager PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN (Demo: 2370)"
                className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-white px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-center text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A3B2B] px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-md transition-colors hover:bg-[#11281D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking Portal...
                </>
              ) : (
                "Unlock Restaurant Portal"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1D1B18]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1A3B2B]/10 bg-[#1A3B2B] text-[#FAF8F3]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F3]/10 text-[#F7E8D4]">
              <Leaf className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                {BUSINESS_NAME} · Operations Portal
              </h1>
              <p className="text-xs text-[#F7E8D4]/80">
                Beside Post Office, Kumba Town · Live Supabase Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => activePin && fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/25 px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/25 px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setDashboard(null);
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C67A2E] px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#A5611E]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        {toast && (
          <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-900">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              {toast}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#1A3B2B]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5851]">
                Total Orders &amp; Events
              </p>
              <UtensilsCrossed className="h-4 w-4 text-[#C67A2E]" />
            </div>
            <p className="font-display mt-3 text-3xl font-bold text-[#1A3B2B]">
              {kpis.totalRecords}
            </p>
            <p className="mt-1 text-xs text-[#5C5851]">
              Includes {kpis.eventCount} garden catering events
            </p>
          </div>

          <div className="rounded-3xl border border-[#1A3B2B]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5851]">
                Active Kitchen Queue
              </p>
              <Clock className="h-4 w-4 text-[#C67A2E]" />
            </div>
            <p className="font-display mt-3 text-3xl font-bold text-[#1A3B2B]">
              {kpis.pendingActive}
            </p>
            <p className="mt-1 text-xs text-[#5C5851]">
              Pending, confirmed, preparing &amp; ready
            </p>
          </div>

          <div className="rounded-3xl border border-[#1A3B2B]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5851]">
                Booked Value (XAF)
              </p>
              <TrendingUp className="h-4 w-4 text-[#C67A2E]" />
            </div>
            <p className="font-display mt-3 text-3xl font-bold text-[#C67A2E]">
              {formatXaf(kpis.totalRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-[#5C5851]">
              Excludes cancelled bookings
            </p>
          </div>

          <div className="rounded-3xl border border-[#1A3B2B]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5851]">
                Inquiries Inbox
              </p>
              <Inbox className="h-4 w-4 text-[#C67A2E]" />
            </div>
            <p className="font-display mt-3 text-3xl font-bold text-[#1A3B2B]">
              {kpis.inquiriesCount}
            </p>
            <p className="mt-1 text-xs text-[#5C5851]">
              Event &amp; dining messages
            </p>
          </div>
        </section>

        {/* Orders & Events Table */}
        <section className="rounded-3xl border border-[#1A3B2B]/12 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1A3B2B]/10 pb-5 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1A3B2B]">
                Orders &amp; Garden Events
              </h2>
              <p className="text-xs text-[#5C5851]">
                1-click status transitions sync instantly to customer live
                tracking.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-full bg-[#FAF8F3] p-1 text-xs font-semibold">
                {(["all", "order", "event"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFilterKind(k)}
                    className={`rounded-full px-3.5 py-1.5 capitalize transition-colors ${
                      filterKind === k
                        ? "bg-[#1A3B2B] text-[#FAF8F3]"
                        : "text-[#5C5851] hover:text-[#1A3B2B]"
                    }`}
                  >
                    {k === "all" ? "All" : k === "order" ? "Dining" : "Events"}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5C5851]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ref or guest..."
                  className="rounded-full border border-[#1A3B2B]/15 bg-[#FAF8F3] py-2 pl-9 pr-4 text-xs focus:border-[#C67A2E] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {filteredRecords.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#5C5851]">
              No matching orders or garden events found yet.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#1A3B2B]/10 text-[11px] font-semibold uppercase tracking-wider text-[#5C5851]">
                    <th className="py-3 pr-4">Reference &amp; Type</th>
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Summary &amp; Schedule</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3">1-Click Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A3B2B]/10">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.reference_code} className="align-top">
                      <td className="py-4 pr-4">
                        <span className="font-mono text-xs font-bold text-[#1A3B2B]">
                          {rec.reference_code}
                        </span>
                        <div className="mt-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#5C5851]">
                            {rec.record_kind === "event" ? (
                              <CalendarHeart className="h-3 w-3 text-[#C67A2E]" />
                            ) : (
                              <UtensilsCrossed className="h-3 w-3 text-[#1A3B2B]" />
                            )}
                            {rec.record_kind || "order"}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        <p className="font-semibold text-[#1D1B18]">
                          {rec.customer_name || "Guest"}
                        </p>
                        <p className="text-xs text-[#5C5851]">
                          {rec.customer_phone || "—"}
                        </p>
                      </td>
                      <td className="max-w-xs py-4 pr-4">
                        <p className="text-xs leading-relaxed text-[#1D1B18]">
                          {rec.summary || "Dining booking"}
                        </p>
                        {(rec.scheduled_date || rec.scheduled_time) && (
                          <p className="mt-1 text-[11px] text-[#5C5851]">
                            {rec.scheduled_date} {rec.scheduled_time}
                          </p>
                        )}
                      </td>
                      <td className="py-4 pr-4 font-semibold text-[#1A3B2B]">
                        {formatXaf(Number(rec.total_xaf) || 0)}
                      </td>
                      <td className="py-4 pr-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {STATUS_ACTIONS.map((act) => (
                            <button
                              key={act.status}
                              type="button"
                              disabled={
                                updatingCode === rec.reference_code ||
                                rec.status === act.status
                              }
                              onClick={() =>
                                handleStatusUpdate(
                                  rec.reference_code,
                                  act.status
                                )
                              }
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:opacity-40 ${act.style}`}
                            >
                              {act.label}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Inquiries Inbox */}
        <section className="rounded-3xl border border-[#1A3B2B]/12 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#1A3B2B]/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1A3B2B]">
                Inquiries Inbox
              </h2>
              <p className="text-xs text-[#5C5851]">
                Custom catering, private garden lawn, and dining inquiries.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7E8D4] px-3 py-1 text-xs font-semibold text-[#A5611E]">
              <Sparkles className="h-3.5 w-3.5" />
              {dashboard.inquiries.length} Total
            </span>
          </div>

          {dashboard.inquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5C5851]">
              No customer inquiries yet.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {dashboard.inquiries.map((inq, idx) => {
                const digits = (inq.customer_phone || "").replace(/\D/g, "");
                const replyUrl = digits
                  ? `https://wa.me/${digits}?text=${encodeURIComponent(
                      `Hello ${inq.customer_name || ""}, thank you for contacting ${BUSINESS_NAME} in Kumba Town!`
                    )}`
                  : null;

                return (
                  <div
                    key={inq.id || idx}
                    className="flex flex-col justify-between rounded-2xl border border-[#1A3B2B]/10 bg-[#FAF8F3] p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#1A3B2B]">
                            {inq.customer_name || "Guest"}
                          </p>
                          <p className="text-xs text-[#5C5851]">
                            {inq.customer_phone || "No phone"}
                            {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                          </p>
                        </div>
                        {inq.created_at && (
                          <span className="text-[11px] text-[#5C5851]">
                            {new Date(inq.created_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#1D1B18]">
                        {inq.message}
                      </p>
                    </div>
                    {replyUrl && (
                      <div className="mt-4 pt-3 border-t border-[#1A3B2B]/10">
                        <a
                          href={replyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3B2B] hover:text-[#C67A2E]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                          Reply on WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
