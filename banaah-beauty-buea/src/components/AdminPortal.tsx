"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { BUSINESS_INFO, formatTimeDisplay, formatXaf } from "@/lib/catalog";
import type {
  AdminDashboardResponse,
  BusinessInquiry,
  InquiryStatus,
  StudioRecord,
  StudioRecordStatus,
} from "@/lib/types";

const RECORD_STATUS_BADGES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  in_progress: "bg-sky-100 text-sky-900 border-sky-200",
  checked_in: "bg-sky-100 text-sky-900 border-sky-200",
  completed: "bg-[#EEDFD7] text-[#1E1716] border-[#B87A56]/40",
  delivered: "bg-[#EEDFD7] text-[#1E1716] border-[#B87A56]/40",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

const INQUIRY_STATUS_BADGES: Record<string, string> = {
  new: "bg-[#B87A56] text-white",
  read: "bg-amber-100 text-amber-900",
  replied: "bg-emerald-100 text-emerald-900",
  resolved: "bg-[#EEDFD7] text-[#1E1716]",
  archived: "bg-stone-200 text-stone-700",
};

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(targetPin: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const data = (await res.json()) as AdminDashboardResponse;

      if (!res.ok || !data.authorized) {
        setError(data.error || "Invalid Salon Portal PIN.");
        return;
      }

      setAuthenticatedPin(targetPin);
      setRecords(Array.isArray(data.records) ? data.records : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setError("Network error while connecting to the Salon Portal.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: StudioRecordStatus | InquiryStatus
  ) {
    if (!authenticatedPin || !id) return;
    setUpdatingId(`${recordType}:${id}`);
    setToast(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setToast(data.error || "Could not update status.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: nextStatus as StudioRecordStatus } : item
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: nextStatus as InquiryStatus } : item
          )
        );
      }

      setToast(`Status updated to "${nextStatus.replace("_", " ")}".`);
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const kpis = useMemo(() => {
    const totalAppointments = records.length;
    const confirmedOrActive = records.filter((r) =>
      ["confirmed", "in_progress", "checked_in", "completed"].includes(r.status)
    ).length;
    const projectedRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const unreadInquiries = inquiries.filter((i) => i.status === "new").length;
    return {
      totalAppointments,
      confirmedOrActive,
      projectedRevenue,
      unreadInquiries,
    };
  }, [records, inquiries]);

  const filteredRecords = useMemo(() => {
    if (statusFilter === "all") return records;
    return records.filter((r) => r.status === statusFilter);
  }, [records, statusFilter]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F2] px-4 py-12">
        <div className="w-full max-w-md rounded-[2rem] border border-[#EEDFD7] bg-white p-8 shadow-xl shadow-[#1E1716]/5 sm:p-10">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B5B56] transition hover:text-[#1E1716]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F2] px-3 py-1 text-[11px] font-semibold text-[#B87A56]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Owner Portal
            </span>
          </div>

          <div className="mt-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E1716] text-[#EEDFD7]">
              <Sparkles className="h-6 w-6" />
            </div>
            <h1 className="font-editorial mt-4 text-3xl font-semibold text-[#1E1716]">
              {BUSINESS_INFO.name}
            </h1>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#B87A56]">
              Salon Reception &amp; Management
            </p>
            <p className="mt-3 text-sm text-[#6B5B56]">
              Enter your staff PIN to manage live Molyko bookings and client inquiries.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#1E1716]"
              >
                Salon Portal PIN
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B87A56]" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="w-full rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] py-3.5 pl-11 pr-4 text-center font-mono text-lg tracking-[0.35em] text-[#1E1716] focus:border-[#B87A56] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1716] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F2] transition hover:bg-[#B87A56] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking Portal...
                </>
              ) : (
                "Unlock Salon Portal"
              )}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-[#EEDFD7] bg-[#FAF6F2] px-4 py-3 text-center text-xs text-[#6B5B56]">
            Demo PIN:{" "}
            <button
              type="button"
              onClick={() => setPin(BUSINESS_INFO.demoAdminPin)}
              className="font-mono font-bold text-[#1E1716] underline decoration-[#B87A56] underline-offset-4"
            >
              {BUSINESS_INFO.demoAdminPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF6F2] pb-20">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#EEDFD7] bg-[#1E1716] text-[#FAF6F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B87A56] text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold leading-none">
                {BUSINESS_INFO.name} · Salon Portal
              </h1>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#EEDFD7]/80">
                Opposite Eta Palace Hotel, Molyko, Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FAF6F2] transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FAF6F2] transition hover:bg-white/15 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B87A56] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9B6241]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#B87A56]/35 bg-white px-5 py-3.5 text-sm text-[#1E1716] shadow-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#B87A56]" />
              {toast}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs font-semibold text-[#6B5B56] hover:text-[#1E1716]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 4 KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-[#EEDFD7] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5B56]">
                Total Bookings
              </p>
              <Calendar className="h-4 w-4 text-[#B87A56]" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716]">
              {kpis.totalAppointments}
            </p>
            <p className="mt-1 text-xs text-[#6B5B56]">All scheduled appointments</p>
          </div>

          <div className="rounded-3xl border border-[#EEDFD7] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5B56]">
                Confirmed / Active
              </p>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716]">
              {kpis.confirmedOrActive}
            </p>
            <p className="mt-1 text-xs text-[#6B5B56]">Confirmed, in-chair &amp; completed</p>
          </div>

          <div className="rounded-3xl border border-[#EEDFD7] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5B56]">
                Projected Revenue
              </p>
              <Wallet className="h-4 w-4 text-[#B87A56]" />
            </div>
            <p className="font-editorial mt-3 text-3xl font-semibold text-[#B87A56]">
              {formatXaf(kpis.projectedRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#6B5B56]">Excludes cancelled appointments</p>
          </div>

          <div className="rounded-3xl border border-[#EEDFD7] bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B5B56]">
                Unread Inquiries
              </p>
              <Inbox className="h-4 w-4 text-[#B87A56]" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716]">
              {kpis.unreadInquiries}
            </p>
            <p className="mt-1 text-xs text-[#6B5B56]">
              {inquiries.length} total client messages
            </p>
          </div>
        </section>

        {/* Appointments Table */}
        <section className="mt-10 rounded-[2rem] border border-[#EEDFD7] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EEDFD7] px-6 py-5">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#1E1716]">
                Salon Appointments
              </h2>
              <p className="text-xs text-[#6B5B56]">
                1-click chair status controls synced directly to Supabase.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["all", "pending", "confirmed", "in_progress", "completed", "cancelled"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                      statusFilter === st
                        ? "bg-[#1E1716] text-[#FAF6F2]"
                        : "bg-[#FAF6F2] text-[#6B5B56] hover:bg-[#EEDFD7]"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-[#6B5B56]">
                No appointments found for this filter.
              </div>
            ) : (
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="border-b border-[#EEDFD7] bg-[#FAF6F2] text-[11px] uppercase tracking-wider text-[#6B5B56]">
                  <tr>
                    <th className="px-6 py-3.5">Code &amp; Client</th>
                    <th className="px-4 py-3.5">Service</th>
                    <th className="px-4 py-3.5">Schedule</th>
                    <th className="px-4 py-3.5">Total</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">1-Click Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#FAF6F2]">
                  {filteredRecords.map((rec) => {
                    const rowKey = rec.id || rec.booking_code;
                    const busy = updatingId === `record:${rec.id}`;
                    return (
                      <tr key={rowKey} className="hover:bg-[#FAF6F2]/60">
                        <td className="px-6 py-4">
                          <p className="font-mono text-xs font-bold text-[#B87A56]">
                            {rec.booking_code}
                          </p>
                          <p className="mt-0.5 font-semibold text-[#1E1716]">
                            {rec.customer_name}
                          </p>
                          <p className="text-xs text-[#6B5B56]">{rec.customer_phone}</p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-[#1E1716]">{rec.selection_title}</p>
                          <p className="text-xs text-[#6B5B56]">
                            {rec.quantity_or_guests} guest(s)
                            {rec.notes ? ` · "${rec.notes}"` : ""}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium text-[#1E1716]">{rec.scheduled_date}</p>
                          <p className="flex items-center gap-1 text-xs text-[#6B5B56]">
                            <Clock className="h-3 w-3 text-[#B87A56]" />
                            {formatTimeDisplay(rec.scheduled_time)}
                          </p>
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#1E1716]">
                          {formatXaf(rec.total_xaf)}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                              RECORD_STATUS_BADGES[rec.status] ||
                              "bg-stone-100 text-stone-800 border-stone-200"
                            }`}
                          >
                            {rec.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {rec.id && (
                            <div className="inline-flex flex-wrap justify-end gap-1.5">
                              <button
                                type="button"
                                disabled={busy || rec.status === "confirmed"}
                                onClick={() =>
                                  handleUpdateStatus("record", rec.id!, "confirmed")
                                }
                                className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white disabled:opacity-40"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                disabled={busy || rec.status === "in_progress"}
                                onClick={() =>
                                  handleUpdateStatus("record", rec.id!, "in_progress")
                                }
                                className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-800 transition hover:bg-sky-600 hover:text-white disabled:opacity-40"
                              >
                                In Chair
                              </button>
                              <button
                                type="button"
                                disabled={busy || rec.status === "completed"}
                                onClick={() =>
                                  handleUpdateStatus("record", rec.id!, "completed")
                                }
                                className="rounded-full border border-[#B87A56]/40 bg-[#FAF6F2] px-2.5 py-1 text-[11px] font-semibold text-[#1E1716] transition hover:bg-[#1E1716] hover:text-white disabled:opacity-40"
                              >
                                Complete
                              </button>
                              <button
                                type="button"
                                disabled={busy || rec.status === "cancelled"}
                                onClick={() =>
                                  handleUpdateStatus("record", rec.id!, "cancelled")
                                }
                                className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 transition hover:bg-red-600 hover:text-white disabled:opacity-40"
                              >
                                Cancel
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Inquiries Inbox */}
        <section className="mt-10 rounded-[2rem] border border-[#EEDFD7] bg-white shadow-sm">
          <div className="border-b border-[#EEDFD7] px-6 py-5">
            <h2 className="font-editorial text-2xl font-semibold text-[#1E1716]">
              Client Inquiries Inbox
            </h2>
            <p className="text-xs text-[#6B5B56]">
              Bridal packages, family group requests, and beauty consultations.
            </p>
          </div>

          {inquiries.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-[#6B5B56]">
              No client inquiries yet.
            </div>
          ) : (
            <div className="divide-y divide-[#FAF6F2]">
              {inquiries.map((inq) => {
                const busy = updatingId === `inquiry:${inq.id}`;
                return (
                  <div
                    key={inq.id || `${inq.sender_phone}-${inq.created_at}`}
                    className="flex flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-start"
                  >
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            INQUIRY_STATUS_BADGES[inq.status] || "bg-stone-200 text-stone-800"
                          }`}
                        >
                          {inq.status}
                        </span>
                        <h3 className="text-sm font-semibold text-[#1E1716]">
                          {inq.subject}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B5B56]">
                        {inq.message}
                      </p>
                      <p className="mt-2 text-xs text-[#6B5B56]">
                        <strong className="text-[#1E1716]">{inq.sender_name}</strong> ·{" "}
                        {inq.sender_phone}
                        {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                      </p>
                    </div>

                    {inq.id && (
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={busy || inq.status === "replied"}
                          onClick={() => handleUpdateStatus("inquiry", inq.id!, "replied")}
                          className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white disabled:opacity-40"
                        >
                          Mark Replied
                        </button>
                        <button
                          type="button"
                          disabled={busy || inq.status === "resolved"}
                          onClick={() => handleUpdateStatus("inquiry", inq.id!, "resolved")}
                          className="rounded-full border border-[#EEDFD7] bg-[#FAF6F2] px-3 py-1.5 text-xs font-semibold text-[#1E1716] transition hover:bg-[#1E1716] hover:text-white disabled:opacity-40"
                        >
                          Resolve
                        </button>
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
