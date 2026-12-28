"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CarFront,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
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
    style:
      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Assign / Active",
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
    style: "border-[#0F172A]/30 bg-[#0F172A] text-white hover:bg-[#1E293B]",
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
      return "bg-[#0F172A] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#FEF3C7] text-[#B45309]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [tab, setTab] = useState<"bookings" | "inquiries">("bookings");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function fetchDashboard(staffPin: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        if (!isRefresh) {
          setActivePin(null);
          setDashboard(null);
        }
        return;
      }
      setActivePin(staffPin);
      setDashboard(normalizeDashboard(json.data));
    } catch {
      setError("Network error while connecting to staff portal.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    nextStatus: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not update booking status.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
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
        (r.customer_name ?? "").toLowerCase().includes(q) ||
        (r.customer_phone ?? "").toLowerCase().includes(q) ||
        (r.summary ?? "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, searchQuery, statusFilter]);

  const kpis = useMemo(() => {
    if (!dashboard) {
      return { total: 0, pending: 0, revenueXaf: 0, inquiries: 0 };
    }
    const pending = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const revenueXaf = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return {
      total: dashboard.records.length,
      pending,
      revenueXaf,
      inquiries: dashboard.inquiries.length,
    };
  }, [dashboard]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 text-[#0F172A] shadow-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]/65 hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#F59E0B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                Staff Admin Portal
              </h1>
              <p className="text-xs text-[#047857] font-medium">
                {BUSINESS_NAME}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#0F172A]/70">
            Enter your agency staff PIN to manage property viewings, car rental
            reservations, and landlord inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
              >
                Staff PIN
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/40" />
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN (Demo: 2370)"
                  className="w-full rounded-xl border border-[#0F172A]/15 bg-[#F8F7F4] py-3 pl-10 pr-4 text-sm font-medium text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1E293B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Agency Dashboard"
              )}
            </button>
          </form>

          <div className="mt-5 rounded-xl bg-[#F8F7F4] px-4 py-3 text-center text-xs text-[#0F172A]/65">
            Demo Staff PIN:{" "}
            <span className="font-mono font-bold text-[#0F172A]">2370</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#0F172A]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#0F172A]/10 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-emerald-400">
                Live Staff Operations &amp; Dispatch Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B45309] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]/60 uppercase">
              <span>Total Bookings</span>
              <Calendar className="h-4 w-4 text-[#0F172A]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {kpis.total}
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]/60 uppercase">
              <span>Pending Action</span>
              <Clock className="h-4 w-4 text-[#D97706]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#D97706]">
              {kpis.pending}
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]/60 uppercase">
              <span>Fleet Pipeline (XAF)</span>
              <TrendingUp className="h-4 w-4 text-[#047857]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#047857]">
              {formatXaf(kpis.revenueXaf)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]/60 uppercase">
              <span>Landlord / Corp Leads</span>
              <Inbox className="h-4 w-4 text-[#0F172A]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {kpis.inquiries}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#0F172A]/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === "bookings"
                  ? "bg-[#0F172A] text-white"
                  : "border border-[#0F172A]/12 bg-white text-[#0F172A]/75 hover:text-[#0F172A]"
              }`}
            >
              Viewings &amp; Rentals ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === "inquiries"
                  ? "bg-[#0F172A] text-white"
                  : "border border-[#0F172A]/12 bg-white text-[#0F172A]/75 hover:text-[#0F172A]"
              }`}
            >
              Landlord &amp; Relocation Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {tab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, client, summary..."
                  className="rounded-xl border border-[#0F172A]/15 bg-white py-2 pl-9 pr-3 text-xs text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-[#0F172A]/15 bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#D97706] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">In Progress</option>
                <option value="ready">Ready</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {tab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-10 text-center text-sm text-[#0F172A]/60">
                No bookings match the current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#0F172A]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-base font-bold text-[#0F172A]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F8F7F4] px-2.5 py-0.5 text-[11px] font-medium text-[#0F172A]/75">
                          {rec.record_kind === "rental" ? (
                            <CarFront className="h-3 w-3 text-[#D97706]" />
                          ) : (
                            <KeyRound className="h-3 w-3 text-[#047857]" />
                          )}
                          {rec.record_kind === "rental"
                            ? "Car Rental"
                            : "Property Viewing"}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-[#0F172A]">
                        {rec.summary || "Booking Request"}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#0F172A]/65">
                        {rec.customer_name && (
                          <span className="font-medium text-[#0F172A]">
                            {rec.customer_name}
                          </span>
                        )}
                        {rec.customer_phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3 w-3 text-[#047857]" />
                            {rec.customer_phone}
                          </span>
                        )}
                        {rec.scheduled_date && (
                          <span>
                            Scheduled: {rec.scheduled_date}{" "}
                            {rec.scheduled_time || ""}
                          </span>
                        )}
                        {typeof rec.total_xaf === "number" &&
                          rec.total_xaf > 0 && (
                            <span className="font-semibold text-[#047857]">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                      </div>
                    </div>

                    {/* Status Update Controls */}
                    <div className="flex flex-wrap gap-1.5">
                      {STATUS_ACTIONS.map((act) => {
                        const isCurrent = rec.status === act.status;
                        const isBusy = updatingCode === rec.reference_code;
                        return (
                          <button
                            key={act.status}
                            type="button"
                            disabled={isCurrent || isBusy}
                            onClick={() =>
                              void handleUpdateStatus(
                                rec.reference_code,
                                act.status
                              )
                            }
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition disabled:opacity-45 ${act.style}`}
                          >
                            {isCurrent && (
                              <CheckCircle2 className="h-3 w-3" />
                            )}
                            {act.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-10 text-center text-sm text-[#0F172A]/60">
                No landlord or corporate inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? idx}
                  className="rounded-2xl border border-[#0F172A]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {inq.customer_name || "Agency Lead"}
                    </p>
                    <span className="text-xs text-[#0F172A]/60">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#0F172A]/80">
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
