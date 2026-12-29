"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
  CheckCircle2,
  Clock,
  DollarSign,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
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
    label: "In Chair",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Finishing",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Complete",
    style:
      "border-[#241618] bg-[#241618] text-[#FDFBF8] hover:bg-[#3A2427]",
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

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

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
        return;
      }

      setDashboard(normalizeDashboard(json.data));
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Could not reach the Sugar Braid staff API.");
    } finally {
      setLoading(false);
    }
  }

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchDashboard(pin);
  }

  async function handleStatusUpdate(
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
        setError(json.error || "Unable to update appointment status.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((r) =>
          r.reference_code === referenceCode ? { ...r, status: newStatus } : r
        ),
      }));
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const stats = useMemo(() => {
    const activeRecords = dashboard.records.filter(
      (r) => r.status !== "cancelled"
    );
    const totalRevenueUsd = activeRecords.reduce(
      (sum, r) => sum + (Number(r.total_xaf) || 0),
      0
    );
    const pendingCount = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const confirmedCount = dashboard.records.filter(
      (r) =>
        r.status === "confirmed" ||
        r.status === "in_progress" ||
        r.status === "ready"
    ).length;

    return {
      totalBookings: dashboard.records.length,
      pendingCount,
      confirmedCount,
      totalRevenueUsd,
      inquiriesCount: dashboard.inquiries.length,
    };
  }, [dashboard]);

  const filteredRecords = useMemo(() => {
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
  }, [dashboard.records, searchQuery, statusFilter]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFBF8] px-4 py-12">
        <div className="w-full max-w-md rounded-[2rem] border border-[#241618]/10 bg-white p-8 shadow-xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#644F52] hover:text-[#C58B65]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BUSINESS_NAME}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#241618] text-[#C58B65]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-editorial text-3xl font-semibold text-[#241618]">
                Staff Admin Portal
              </h1>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C58B65]">
                Silver Spring &amp; Bowie, MD
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#644F52]">
            Enter your Sugar Braid staff PIN to manage studio appointments,
            confirm chairs, and view bridal/custom color inquiries.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
              >
                Studio PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN"
                className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-[#FDFBF8] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#241618] focus:border-[#C58B65] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#241618] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDFBF8] transition-colors hover:bg-[#3A2427] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#C58B65]" />
                  Unlocking Studio...
                </>
              ) : (
                "Unlock Dashboard"
              )}
            </button>
          </form>

          <div className="mt-5 rounded-2xl bg-[#F4EAE3]/70 px-4 py-3 text-center text-xs text-[#644F52]">
            Demo Studio PIN:{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-mono font-bold text-[#241618] underline decoration-[#C58B65]"
            >
              2370
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF8] pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#241618]/10 bg-[#241618] text-[#FDFBF8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B65]/40 bg-[#C58B65]/15 text-[#C58B65]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-editorial text-2xl font-semibold leading-none">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#C58B65]">
                Silver Spring &amp; Bowie Operations (USD)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#FDFBF8] hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#C58B65] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#FDFBF8] hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C58B65]" />
              Live Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C58B65] px-4 py-2 text-xs font-semibold text-[#241618] hover:bg-[#D49D78]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#241618]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]">
              Booked Revenue
              <DollarSign className="h-4 w-4 text-[#C58B65]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#241618]">
              {formatUsd(stats.totalRevenueUsd)}
            </p>
            <p className="mt-1 text-xs text-[#644F52]">Active USD bookings</p>
          </div>

          <div className="rounded-3xl border border-[#241618]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]">
              Total Appointments
              <CalendarHeart className="h-4 w-4 text-[#C58B65]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#241618]">
              {stats.totalBookings}
            </p>
            <p className="mt-1 text-xs text-[#644F52]">
              {stats.confirmedCount} confirmed / active
            </p>
          </div>

          <div className="rounded-3xl border border-[#241618]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]">
              Pending Approval
              <Clock className="h-4 w-4 text-[#C58B65]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#241618]">
              {stats.pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#644F52]">Awaiting chair confirmation</p>
          </div>

          <div className="rounded-3xl border border-[#241618]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#644F52]">
              Bridal &amp; Custom
              <Inbox className="h-4 w-4 text-[#C58B65]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#241618]">
              {stats.inquiriesCount}
            </p>
            <p className="mt-1 text-xs text-[#644F52]">Concierge inquiries</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#241618]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === "appointments"
                  ? "bg-[#241618] text-[#FDFBF8]"
                  : "text-[#644F52] hover:text-[#241618]"
              }`}
            >
              Appointments ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#241618] text-[#FDFBF8]"
                  : "text-[#644F52] hover:text-[#241618]"
              }`}
            >
              Bridal &amp; Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "appointments" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C58B65]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, client, studio..."
                  className="rounded-full border border-[#241618]/15 bg-white py-2 pl-10 pr-4 text-xs text-[#241618] focus:border-[#C58B65] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#241618]/15 bg-white px-4 py-2 text-xs font-medium text-[#241618] focus:border-[#C58B65] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">In Chair</option>
                <option value="ready">Finishing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Appointments List */}
        {activeTab === "appointments" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#241618]/10 bg-white p-12 text-center text-sm text-[#644F52]">
                No appointments match your current filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <article
                  key={rec.reference_code}
                  className="rounded-3xl border border-[#241618]/10 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C58B65]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                            rec.status === "cancelled"
                              ? "bg-red-100 text-red-800"
                              : rec.status === "completed"
                                ? "bg-[#241618] text-[#FDFBF8]"
                                : rec.status === "pending"
                                  ? "bg-amber-100 text-amber-900"
                                  : "bg-emerald-100 text-emerald-900"
                          }`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                      </div>

                      <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#241618]">
                        {rec.customer_name || "Guest"}
                      </h2>
                      <p className="mt-1 text-sm text-[#644F52]">
                        {rec.summary || "Braiding Appointment"}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#644F52]">
                        {rec.scheduled_date && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#C58B65]" />
                            {rec.scheduled_date} · {rec.scheduled_time}
                          </span>
                        )}
                        {rec.customer_phone && (
                          <a
                            href={`tel:${rec.customer_phone}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#241618]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#C58B65]" />
                            {rec.customer_phone}
                          </a>
                        )}
                        {rec.customer_email && (
                          <a
                            href={`mailto:${rec.customer_email}`}
                            className="inline-flex items-center gap-1.5 hover:text-[#241618]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#C58B65]" />
                            {rec.customer_email}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-editorial text-3xl font-semibold text-[#241618]">
                        {formatUsd(rec.total_xaf)}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#644F52]">
                        USD Estimate
                      </p>
                    </div>
                  </div>

                  {/* Status Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#241618]/10 pt-4">
                    <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#644F52]">
                      Update Status:
                    </span>
                    {STATUS_ACTIONS.map((action) => {
                      const isCurrent = rec.status === action.status;
                      const isBusy = updatingCode === rec.reference_code;
                      return (
                        <button
                          key={action.status}
                          type="button"
                          disabled={isBusy || isCurrent}
                          onClick={() =>
                            handleStatusUpdate(rec.reference_code, action.status)
                          }
                          className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                        >
                          {isCurrent && (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          )}
                          {action.label}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-3xl border border-[#241618]/10 bg-white p-12 text-center text-sm text-[#644F52]">
                No bridal, group, or custom color inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <article
                  key={inq.id ?? idx}
                  className="rounded-3xl border border-[#241618]/10 bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#241618]">
                        {inq.customer_name || "Prospective Client"}
                      </h3>
                      <div className="mt-1 flex flex-wrap gap-4 text-xs text-[#644F52]">
                        {inq.customer_phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-[#C58B65]" />
                            {inq.customer_phone}
                          </span>
                        )}
                        {inq.customer_email && (
                          <span className="inline-flex items-center gap-1.5">
                            <Mail className="h-3.5 w-3.5 text-[#C58B65]" />
                            {inq.customer_email}
                          </span>
                        )}
                      </div>
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-[#644F52]">
                        {new Date(inq.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 rounded-2xl bg-[#F4EAE3]/50 p-4 text-sm leading-relaxed text-[#241618]">
                    {inq.message}
                  </p>
                </article>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
