"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cross,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  PackageCheck,
  Pill,
  RefreshCw,
  Search,
  Stethoscope,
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
    label: "Verify",
    style:
      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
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
    label: "Dispensed",
    style:
      "border-[#0D4F4F]/30 bg-[#0D4F4F] text-[#F9FBF9] hover:bg-[#083737]",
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

function getStatusBadgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
      return "bg-emerald-50 text-emerald-800 ring-emerald-200";
    case "in_progress":
      return "bg-amber-50 text-amber-800 ring-amber-200";
    case "ready":
      return "bg-sky-50 text-sky-800 ring-sky-200";
    case "completed":
      return "bg-[#0D4F4F]/10 text-[#0D4F4F] ring-[#0D4F4F]/20";
    case "cancelled":
      return "bg-red-50 text-red-800 ring-red-200";
    default:
      return "bg-slate-100 text-slate-800 ring-slate-200";
  }
}

export function AdminPortalClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });

  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function loadDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const json = (await res.json()) as {
        ok: boolean;
        data?: unknown;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        return;
      }

      setDashboard(normalizeDashboard(json.data));
      setActivePin(pinToUse);
    } catch {
      setError("Network error while loading the staff dashboard.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    void loadDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    status: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    setError(null);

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

      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "Failed to update record status.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((r) =>
          r.reference_code === referenceCode ? { ...r, status } : r
        ),
      }));
      setToast(`Updated ${referenceCode} to "${status.replace("_", " ")}".`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (
        statusFilter !== "all" &&
        rec.status.toLowerCase() !== statusFilter
      ) {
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

  const stats = useMemo(() => {
    const total = dashboard.records.length;
    const pending = dashboard.records.filter(
      (r) => r.status === "pending" || r.status === "in_progress"
    ).length;
    const ready = dashboard.records.filter((r) => r.status === "ready").length;
    const inquiries = dashboard.inquiries.length;
    return { total, pending, ready, inquiries };
  }, [dashboard]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9FBF9] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#0D4F4F]/15 bg-white p-8 shadow-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D4F4F]/75 hover:text-[#0D4F4F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {BUSINESS_NAME}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D4F4F] text-[#F9FBF9]">
              <Cross className="h-5 w-5 text-[#16A34A]" strokeWidth={2.75} />
            </span>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#0D4F4F]">
                Staff Admin Portal
              </h1>
              <p className="text-xs text-[#111827]/60">
                {BUSINESS_NAME} · Bai Bikom, Fiango
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#111827]/70">
            Enter your dispensary staff PIN to manage prescription reserves,
            refill statuses, consultations, and clinic/NGO stock inquiries.
          </p>

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-800 ring-1 ring-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]"
              >
                <Lock className="h-3.5 w-3.5 text-[#0D4F4F]" />
                Dispensary PIN
              </label>
              <input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter staff PIN (Demo: 2370)"
                className="mt-1.5 w-full rounded-xl border border-[#0D4F4F]/20 bg-[#F9FBF9] px-4 py-3 text-sm text-[#111827] focus:border-[#0D4F4F] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D4F4F] px-6 py-3 text-sm font-semibold text-[#F9FBF9] transition hover:bg-[#083737] disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Dispensary Portal"
              )}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-[#111827]/55">
            Demo Staff PIN: <span className="font-mono font-semibold text-[#0D4F4F]">2370</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FBF9] text-[#111827]">
      <header className="border-b border-[#0D4F4F]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D4F4F] text-[#F9FBF9]">
              <Cross className="h-5 w-5 text-[#16A34A]" strokeWidth={2.75} />
            </span>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#0D4F4F]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs text-[#111827]/60">
                Bai Bikom, Fiango Dispensary Queue
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0D4F4F]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#0D4F4F]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0D4F4F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#083737]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#111827]/60">
              Total Orders &amp; Consults
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0D4F4F]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#111827]/60">
              Pending / Preparing
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-amber-700">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#111827]/60">
              Ready at Bai Bikom Counter
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#16A34A]">
              {stats.ready}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5">
            <p className="text-xs font-medium text-[#111827]/60">
              Stock &amp; Clinic Inquiries
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0D4F4F]">
              {stats.inquiries}
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-800 ring-1 ring-red-200">
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Bar */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#0D4F4F]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "records"
                  ? "bg-[#0D4F4F] text-white"
                  : "text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
              }`}
            >
              <PackageCheck className="h-3.5 w-3.5" />
              Prescriptions &amp; Consults ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0D4F4F] text-white"
                  : "text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Stock &amp; Clinic Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0D4F4F]/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, patient, phone..."
                  className="rounded-full border border-[#0D4F4F]/20 bg-white py-2 pl-9 pr-4 text-xs text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#0D4F4F]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#111827] focus:border-[#0D4F4F] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Verified</option>
                <option value="in_progress">Preparing</option>
                <option value="ready">Ready</option>
                <option value="completed">Dispensed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Records Tab */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#0D4F4F]/25 bg-white p-10 text-center text-sm text-[#111827]/65">
                No pharmacy reservations or consultations match the current
                filter.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const isConsult = rec.record_kind === "consultation";
                return (
                  <article
                    key={rec.reference_code}
                    className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-base font-bold text-[#0D4F4F]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ring-1 ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status.replace("_", " ")}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F9FBF9] px-2.5 py-0.5 text-[11px] font-medium text-[#0D4F4F] ring-1 ring-[#0D4F4F]/15">
                            {isConsult ? (
                              <Stethoscope className="h-3 w-3 text-[#16A34A]" />
                            ) : (
                              <Pill className="h-3 w-3 text-[#16A34A]" />
                            )}
                            {rec.record_kind || "prescription"}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-semibold text-[#111827]">
                          {rec.customer_name || "Walk-in Patient"}{" "}
                          {rec.customer_phone && (
                            <span className="font-normal text-[#111827]/65">
                              · {rec.customer_phone}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-sm text-[#111827]/80">
                          {rec.summary || "Dispensary request"}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#111827]/60">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {rec.scheduled_date || "Today"}{" "}
                            {rec.scheduled_time
                              ? `at ${rec.scheduled_time}`
                              : ""}
                          </span>
                          {typeof rec.total_xaf === "number" &&
                            rec.total_xaf > 0 && (
                              <span className="font-semibold text-[#0D4F4F]">
                                {formatXaf(rec.total_xaf)}
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {STATUS_ACTIONS.map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            disabled={
                              updatingCode === rec.reference_code ||
                              rec.status === action.status
                            }
                            onClick={() =>
                              void handleStatusUpdate(
                                rec.reference_code,
                                action.status
                              )
                            }
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                          >
                            {updatingCode === rec.reference_code
                              ? "..."
                              : action.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#0D4F4F]/25 bg-white p-10 text-center text-sm text-[#111827]/65">
                No stock checks or clinic/NGO supply inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <article
                  key={inq.id || `${inq.customer_phone}-${idx}`}
                  className="rounded-2xl border border-[#0D4F4F]/12 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#0D4F4F]">
                      {inq.customer_name || "Customer"}{" "}
                      {inq.customer_phone && (
                        <span className="font-normal text-[#111827]/70">
                          · {inq.customer_phone}
                        </span>
                      )}
                    </p>
                    {inq.created_at && (
                      <span className="text-xs text-[#111827]/50">
                        {new Date(inq.created_at).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#111827]/80">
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
