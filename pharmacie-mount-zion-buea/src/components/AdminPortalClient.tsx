"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Pill,
  RefreshCw,
  Search,
  ShieldPlus,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf, LEAD_PHARMACIST } from "@/lib/catalog";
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
    label: "Confirm Rx",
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
    style: "border-[#065F46] bg-[#065F46] text-white hover:bg-[#044432]",
  },
  {
    status: "cancelled",
    label: "Cancel",
    style: "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100",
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
      return "bg-emerald-100 text-emerald-900";
    case "in_progress":
      return "bg-amber-100 text-amber-900";
    case "ready":
      return "bg-sky-100 text-sky-900";
    case "completed":
      return "bg-[#065F46] text-white";
    case "cancelled":
      return "bg-rose-100 text-rose-800";
    default:
      return "bg-slate-200 text-slate-800";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [tab, setTab] = useState<"records" | "inquiries">("records");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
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
      setActivePin(targetPin);
    } catch {
      setError("Network error while connecting to pharmacy staff portal.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    await loadDashboard(pin.trim());
  }

  async function handleStatusChange(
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

      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not update order status.");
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
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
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
  }, [dashboard.records, query, statusFilter]);

  const stats = useMemo(() => {
    const totalRecords = dashboard.records.length;
    const pendingCount = dashboard.records.filter(
      (r) => r.status === "pending" || r.status === "in_progress"
    ).length;
    const readyCount = dashboard.records.filter(
      (r) => r.status === "ready"
    ).length;
    const totalXaf = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return { totalRecords, pendingCount, readyCount, totalXaf };
  }, [dashboard.records]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#065F46] text-white">
              <ShieldPlus className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#0F172A]">
                {BUSINESS_NAME}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                Staff Dispensing Portal
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-600">
            Sign in with your authorized pharmacy PIN to manage prescription
            refills, clinical consultations, and medication availability
            inquiries for{" "}
            <strong className="text-[#0F172A]">{LEAD_PHARMACIST}</strong>.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Pharmacy Staff PIN
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="staff-pin"
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter staff PIN (Demo: 2370)"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-3.5 pr-4 pl-11 text-sm font-semibold tracking-widest text-[#0F172A] focus:border-[#065F46] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#065F46] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#044432] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Pharmacy Portal"
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#065F46] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
            <span>Demo PIN: 2370</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#065F46] text-white">
              <ShieldPlus className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#0F172A]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs text-slate-500">
                Molyko, Buea · Lead Pharmacist: {LEAD_PHARMACIST}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Total Orders &amp; Consults</span>
              <ClipboardList className="h-4 w-4 text-[#065F46]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#0F172A]">
              {stats.totalRecords}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Active Queue</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#0F172A]">
              {stats.pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Ready at Counter</span>
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#0F172A]">
              {stats.readyCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Active Order Value</span>
              <TrendingUp className="h-4 w-4 text-[#065F46]" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#065F46]">
              {formatXaf(stats.totalXaf)}
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setTab("records")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                tab === "records"
                  ? "bg-[#065F46] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <Pill className="h-3.5 w-3.5" />
              Refills &amp; Consultations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                tab === "inquiries"
                  ? "bg-[#065F46] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Stock &amp; Insurance Inquiries ({dashboard.inquiries.length})
            </button>
          </div>

          {tab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search PMZ code or patient..."
                  className="rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-[#0F172A] focus:border-[#065F46] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#065F46] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">Preparing</option>
                <option value="ready">Ready</option>
                <option value="completed">Dispensed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {tab === "records" ? (
          <div className="mt-5 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No prescription refills or consultations match your current
                filter.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#065F46]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${statusBadgeStyle(
                            rec.status
                          )}`}
                        >
                          {rec.status.replace("_", " ")}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {rec.record_kind === "consultation" ? (
                            <Stethoscope className="h-3 w-3" />
                          ) : (
                            <Pill className="h-3 w-3" />
                          )}
                          {rec.record_kind || "refill"}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">
                        {rec.customer_name || "Patient"}{" "}
                        <span className="font-normal text-slate-500">
                          · {rec.customer_phone}
                        </span>
                      </h3>
                      {rec.summary && (
                        <p className="mt-1 text-sm text-slate-600">
                          {rec.summary}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-slate-400">
                        Slot: {rec.scheduled_date || "—"} ·{" "}
                        {rec.scheduled_time || "—"}
                      </p>
                    </div>

                    <div className="text-right">
                      {typeof rec.total_xaf === "number" && rec.total_xaf > 0 && (
                        <p className="text-base font-bold text-[#0F172A]">
                          {formatXaf(rec.total_xaf)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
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
                          void handleStatusChange(
                            rec.reference_code,
                            action.status
                          )
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                      >
                        {updatingCode === rec.reference_code
                          ? "Saving..."
                          : action.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No medication availability or insurance inquiries yet.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {inq.customer_name || "Caller"} ·{" "}
                      <span className="font-semibold text-[#065F46]">
                        {inq.customer_phone}
                      </span>
                    </p>
                    {inq.created_at && (
                      <span className="text-xs text-slate-400">
                        {new Date(inq.created_at).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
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
