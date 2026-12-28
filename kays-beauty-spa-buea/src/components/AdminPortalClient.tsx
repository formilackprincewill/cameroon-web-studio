"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Sparkles,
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
    style: "border-[#5B7B6B]/30 bg-[#EDF3EF] text-[#365244] hover:bg-[#DFECE4]",
  },
  {
    status: "in_progress",
    label: "In Suite",
    style: "border-[#C58B7B]/40 bg-[#FBF1EC] text-[#8E5343] hover:bg-[#F5E3DA]",
  },
  {
    status: "ready",
    label: "Ready",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Complete",
    style: "border-[#2E1A23] bg-[#2E1A23] text-[#FDF9F7] hover:bg-[#442634]",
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
      return "bg-[#EDF3EF] text-[#365244]";
    case "in_progress":
      return "bg-[#FBF1EC] text-[#8E5343]";
    case "ready":
      return "bg-sky-100 text-sky-900";
    case "completed":
      return "bg-[#2E1A23] text-[#FDF9F7]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#F6ECE7] text-[#634955]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeView, setActiveView] = useState<"appointments" | "inquiries">(
    "appointments"
  );

  async function fetchDashboard(staffPin: string) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(payload?.error || "Invalid staff PIN.");
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setUnlockedPin(staffPin);
    } catch {
      setError("Could not connect to the staff portal. Please retry.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!unlockedPin) return;
    setUpdatingCode(referenceCode);
    setError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: unlockedPin,
          reference_code: referenceCode,
          status: newStatus,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(payload?.error || "Could not update appointment status.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode
            ? { ...rec, status: newStatus }
            : rec
        ),
      }));
    } catch {
      setError("Network error while updating appointment status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const metrics = useMemo(() => {
    const total = dashboard.records.length;
    const pending = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const active = dashboard.records.filter((r) =>
      ["confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const revenueXaf = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return { total, pending, active, revenueXaf };
  }, [dashboard.records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      const matchesStatus =
        statusFilter === "all" || rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  if (!unlockedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDF9F7] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#2E1A23]/10 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#634955] hover:text-[#2E1A23]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Spa</span>
            </Link>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#2E1A23] text-[#E8BEB2]">
              <Lock className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A96E5E]">
              {BUSINESS_NAME} · Staff Portal
            </p>
            <h1 className="font-editorial mt-1.5 text-4xl font-semibold text-[#2E1A23]">
              Concierge Desk Login
            </h1>
            <p className="mt-2 text-sm text-[#634955]">
              Enter your staff PIN to manage Checkpoint Molyko spa appointments,
              suite statuses, and bridal inquiries.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void fetchDashboard(pin);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
              >
                Staff PIN
              </label>
              <input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN (Demo: 2370)"
                className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E1A23] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDF9F7] transition-colors hover:bg-[#442634] disabled:opacity-65"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Unlocking Desk...</span>
                </>
              ) : (
                <span>Unlock Staff Dashboard</span>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#8C6A76]">
            Demo Staff PIN:{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-mono font-semibold text-[#2E1A23] underline decoration-[#C58B7B] underline-offset-4"
            >
              2370
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF9F7] text-[#2E1A23]">
      <header className="border-b border-[#2E1A23]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2E1A23] text-[#E8BEB2]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs text-[#634955]">
                Checkpoint Molyko, Buea · Live Appointments &amp; Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(unlockedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-2 text-xs font-semibold text-[#2E1A23] hover:bg-[#F6ECE7]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#2E1A23]/15 px-4 py-2 text-xs font-semibold text-[#634955] hover:text-[#2E1A23]"
            >
              View Website
            </Link>
            <button
              type="button"
              onClick={() => {
                setUnlockedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2E1A23] px-4 py-2 text-xs font-semibold text-[#FDF9F7] hover:bg-[#442634]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8C6A76]">
              <span>Total Bookings</span>
              <Calendar className="h-4 w-4 text-[#C58B7B]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#2E1A23]">
              {metrics.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8C6A76]">
              <span>Pending Review</span>
              <Clock className="h-4 w-4 text-[#A96E5E]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#A96E5E]">
              {metrics.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8C6A76]">
              <span>Confirmed / In Suite</span>
              <CheckCircle2 className="h-4 w-4 text-[#5B7B6B]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#5B7B6B]">
              {metrics.active}
            </p>
          </div>
          <div className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8C6A76]">
              <span>Booked Value</span>
              <TrendingUp className="h-4 w-4 text-[#C58B7B]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#2E1A23]">
              {formatXaf(metrics.revenueXaf)}
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#2E1A23]/12 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveView("appointments")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeView === "appointments"
                  ? "bg-[#2E1A23] text-[#FDF9F7]"
                  : "text-[#634955] hover:text-[#2E1A23]"
              }`}
            >
              Appointments ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView("inquiries")}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeView === "inquiries"
                  ? "bg-[#2E1A23] text-[#FDF9F7]"
                  : "text-[#634955] hover:text-[#2E1A23]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Bridal &amp; Voucher Inquiries ({dashboard.inquiries.length})</span>
            </button>
          </div>

          {activeView === "appointments" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C6A76]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, guest, ritual..."
                  className="rounded-full border border-[#2E1A23]/15 bg-white py-2 pr-4 pl-10 text-xs text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
                className="rounded-full border border-[#2E1A23]/15 bg-white px-4 py-2 text-xs font-medium text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">In Suite</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Appointments List */}
        {activeView === "appointments" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#2E1A23]/10 bg-white p-10 text-center text-sm text-[#634955]">
                No spa appointments match your current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#2E1A23]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        {rec.scheduled_date && (
                          <span className="text-xs text-[#634955]">
                            {rec.scheduled_date}
                            {rec.scheduled_time ? ` · ${rec.scheduled_time}` : ""}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-[#2E1A23]">
                        {rec.customer_name || "Guest"}{" "}
                        {rec.customer_phone && (
                          <span className="font-normal text-[#634955]">
                            · {rec.customer_phone}
                          </span>
                        )}
                      </p>
                      {rec.summary && (
                        <p className="text-sm text-[#634955]">{rec.summary}</p>
                      )}
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:items-end">
                      {typeof rec.total_xaf === "number" && (
                        <span className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                          {formatXaf(rec.total_xaf)}
                        </span>
                      )}
                      <div className="flex flex-wrap gap-1.5">
                        {STATUS_ACTIONS.map((action) => {
                          const isCurrent = rec.status === action.status;
                          const isBusy = updatingCode === rec.reference_code;
                          return (
                            <button
                              key={action.status}
                              type="button"
                              disabled={isCurrent || isBusy}
                              onClick={() =>
                                void handleStatusChange(
                                  rec.reference_code,
                                  action.status
                                )
                              }
                              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                            >
                              {action.label}
                            </button>
                          );
                        })}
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
              <div className="rounded-3xl border border-[#2E1A23]/10 bg-white p-10 text-center text-sm text-[#634955]">
                No bridal or gift voucher inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, index) => (
                <div
                  key={inq.id ?? index}
                  className="rounded-2xl border border-[#2E1A23]/10 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#2E1A23]">
                      {inq.customer_name || "Guest"}{" "}
                      {inq.customer_phone && (
                        <span className="font-normal text-[#634955]">
                          · {inq.customer_phone}
                        </span>
                      )}
                    </p>
                    {inq.created_at && (
                      <span className="text-xs text-[#8C6A76]">
                        {new Date(inq.created_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#634955]">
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
