"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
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
import { BUSINESS_NAME, formatUsd } from "@/lib/catalog";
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
    label: "On Grill / Prep",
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
    style:
      "border-[#120E0C]/30 bg-[#120E0C] text-[#FAF7F2] hover:bg-[#C85A28]",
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
        : []
  ) as AdminRecord[];
  const inquiries = (
    Array.isArray(obj.inquiries) ? obj.inquiries : []
  ) as AdminInquiry[];
  return { records, inquiries };
}

function statusBadgeStyle(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900 border-emerald-200";
    case "in_progress":
      return "bg-amber-100 text-amber-900 border-amber-200";
    case "ready":
      return "bg-sky-100 text-sky-900 border-sky-200";
    case "completed":
      return "bg-[#120E0C] text-[#D99B38] border-[#120E0C]";
    case "cancelled":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-[#F2ECE1] text-[#6E6259] border-[#1F1814]/15";
  }
}

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Invalid staff PIN.");
        return;
      }
      setActivePin(targetPin);
      setDashboard(normalizeDashboard(json.data));
    } catch {
      setErrorMsg("Unable to reach Afro Grill admin service.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await loadDashboard(pin);
  }

  async function handleStatusUpdate(referenceCode: string, status: RecordStatus) {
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Failed to update status.");
        return;
      }
      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((r) =>
            r.reference_code === referenceCode ? { ...r, status } : r
          ),
        };
      });
    } catch {
      setErrorMsg("Network error updating order status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    return dashboard.records.filter((r) => {
      const matchesStatus =
        statusFilter === "all" || r.status.toLowerCase() === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        r.reference_code.toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.customer_phone || "").toLowerCase().includes(q) ||
        (r.summary || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [dashboard, searchQuery, statusFilter]);

  const kpis = useMemo(() => {
    const records = dashboard?.records ?? [];
    const totalRevenueUsd = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const eventCount = records.filter((r) => r.record_kind === "event").length;
    return {
      totalOrders: records.length,
      totalRevenueUsd,
      pendingCount,
      eventCount,
      inquiryCount: dashboard?.inquiries.length ?? 0,
    };
  }, [dashboard]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#120E0C] px-4 py-12 text-[#FAF7F2]">
        <div className="w-full max-w-md rounded-3xl border border-[#D99B38]/25 bg-[#1C1512] p-8 shadow-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D99B38] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BUSINESS_NAME} Website
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C85A28] text-white">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#FAF7F2]">
                Staff &amp; Kitchen Portal
              </h1>
              <p className="text-xs text-[#FAF7F2]/60">
                Afro Grill · Laurel, Maryland
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D99B38]">
                <Lock className="h-3.5 w-3.5" />
                Staff Access PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN (Demo: 2370)"
                className="w-full rounded-xl border border-[#FAF7F2]/20 bg-[#120E0C] px-4 py-3 text-center text-lg font-semibold tracking-[0.35em] text-[#FAF7F2] placeholder:text-xs placeholder:tracking-normal placeholder:text-[#FAF7F2]/40 focus:border-[#D99B38] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-400/30 bg-red-950/40 px-4 py-2.5 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C85A28] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A5451B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking Kitchen Desk...
                </>
              ) : (
                "Unlock Staff Dashboard"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-[#FAF7F2]/45">
            Demo Staff PIN: <span className="font-mono text-[#D99B38]">2370</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1814]">
      {/* Top Bar */}
      <header className="border-b border-[#D99B38]/20 bg-[#120E0C] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C85A28] text-white">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold">
                {BUSINESS_NAME} — Laurel Staff Desk
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D99B38]">
                Live Orders, Catering &amp; Event Quotes (USD)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] hover:border-[#D99B38]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#FAF7F2]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] hover:border-[#D99B38]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1512] px-3.5 py-1.5 text-xs font-medium text-[#D99B38] hover:bg-[#C85A28] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-[#6E6259]">
              <span>Active Pipeline (USD)</span>
              <TrendingUp className="h-4 w-4 text-[#C85A28]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-[#120E0C]">
              {formatUsd(kpis.totalRevenueUsd)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-[#6E6259]">
              <span>Total Orders &amp; Events</span>
              <UtensilsCrossed className="h-4 w-4 text-[#C85A28]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-[#120E0C]">
              {kpis.totalOrders}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-[#6E6259]">
              <span>Awaiting Confirmation</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-[#120E0C]">
              {kpis.pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-[#6E6259]">
              <span>Event Quote Inquiries</span>
              <CalendarHeart className="h-4 w-4 text-[#D99B38]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-[#120E0C]">
              {kpis.inquiryCount}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {errorMsg}
          </div>
        )}

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full bg-[#F2ECE1] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                activeTab === "records"
                  ? "bg-[#120E0C] text-[#FAF7F2]"
                  : "text-[#6E6259]"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Orders &amp; Catering ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                activeTab === "inquiries"
                  ? "bg-[#120E0C] text-[#FAF7F2]"
                  : "text-[#6E6259]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Event Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E6259]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, guest, dish..."
                  className="rounded-full border border-[#1F1814]/15 bg-white py-2 pl-9 pr-4 text-xs focus:border-[#C85A28] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#1F1814]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#120E0C] focus:border-[#C85A28] focus:outline-none"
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

        {/* Content */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#1F1814]/15 bg-white p-10 text-center text-sm text-[#6E6259]">
                No orders or catering bookings match your current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#1F1814]/8 pb-4 md:flex-row md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#120E0C]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${statusBadgeStyle(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6259]">
                          {rec.record_kind === "event"
                            ? "Event Catering"
                            : "Kitchen Order"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#120E0C]">
                        {rec.customer_name || "Guest"}{" "}
                        {rec.customer_phone ? `· ${rec.customer_phone}` : ""}
                      </p>
                      {rec.summary && (
                        <p className="mt-1 text-xs text-[#6E6259]">
                          {rec.summary}
                        </p>
                      )}
                    </div>

                    <div className="text-left md:text-right">
                      <p className="font-editorial text-xl font-bold text-[#120E0C]">
                        {formatUsd(Number(rec.total_xaf) || 0)}
                      </p>
                      {(rec.scheduled_date || rec.scheduled_time) && (
                        <p className="mt-0.5 text-xs text-[#6E6259]">
                          {rec.scheduled_date || ""} {rec.scheduled_time || ""}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Status Actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#6E6259]">
                      Update Status:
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
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all disabled:opacity-45 ${action.style}`}
                      >
                        {action.label}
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
              <div className="rounded-2xl border border-dashed border-[#1F1814]/15 bg-white p-10 text-center text-sm text-[#6E6259]">
                No custom event catering inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#1F1814]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#120E0C]">
                      {inq.customer_name || "Prospective Client"} ·{" "}
                      <span className="font-normal text-[#C85A28]">
                        {inq.customer_phone || "No phone"}
                      </span>
                    </p>
                    {inq.customer_email && (
                      <span className="text-xs text-[#6E6259]">
                        {inq.customer_email}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F1814]/85">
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
