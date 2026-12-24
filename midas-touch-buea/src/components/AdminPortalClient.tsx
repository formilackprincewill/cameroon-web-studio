"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  RefreshCw,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Wallet,
  Users,
  AlertCircle,
  Loader2,
  MessageCircle,
  LogOut,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  formatXaf,
  OPTIC_INFO,
} from "@/lib/optic-data";
import type { RecordStatus } from "@/lib/validation";

interface AdminRecord {
  id: string | number;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  status: string;
  notes?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string | number;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject: string;
  message: string;
  status?: string;
  created_at?: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-[#E8F3F5] text-[#16697A] border-[#16697A]/30",
  completed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Invalid Optic Center Portal PIN.");
        setUnlockedPin(null);
      } else {
        setUnlockedPin(targetPin);
        setRecords(Array.isArray(data.records) ? data.records : []);
        setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      }
    } catch {
      setError("Network error while connecting to Optic Center Portal.");
    } finally {
      setLoading(false);
    }
  }

  function handleUnlock(e: FormEvent) {
    e.preventDefault();
    if (!pin.trim()) {
      setError("Please enter the Optic Center Portal PIN.");
      return;
    }
    void loadDashboard(pin.trim());
  }

  async function handleStatusChange(
    recordId: string | number,
    nextStatus: RecordStatus
  ) {
    if (!unlockedPin) return;
    setUpdatingId(recordId);
    setToast(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: unlockedPin,
          record_id: recordId,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to update appointment status.");
      } else {
        setRecords((prev) =>
          prev.map((rec) =>
            rec.id === recordId ? { ...rec, status: nextStatus } : rec
          )
        );
        setToast(`Appointment status updated to "${nextStatus}".`);
        setTimeout(() => setToast(null), 3000);
      }
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  // KPI calculations
  const totalAppointments = records.length;
  const pendingCount = records.filter(
    (r) => (r.status ?? "").toLowerCase() === "pending"
  ).length;
  const activeConfirmedOrDone = records.filter((r) => {
    const s = (r.status ?? "").toLowerCase();
    return s === "confirmed" || s === "completed";
  }).length;
  const estimatedRevenueXaf = records
    .filter((r) => (r.status ?? "").toLowerCase() !== "cancelled")
    .reduce((sum, r) => sum + Number(r.total_xaf || 0), 0);

  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter(
          (r) => (r.status ?? "pending").toLowerCase() === statusFilter
        );

  // PIN Gate Screen
  if (!unlockedPin) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#101D2C] px-4 py-10 text-[#FAFBFD]">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#FAFBFD]/70 transition-colors hover:text-[#DFB76B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Midas Touch Optic Center
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-md sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C4933F]/40 bg-[#C4933F]/15 text-[#DFB76B]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFB76B]">
            Midas Touch Optic Center · Molyko
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#FAFBFD]">
            Optic Center Admin Portal
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#FAFBFD]/65">
            Enter your authorized staff PIN to manage eye exam appointments,
            eyewear order statuses, and patient inquiries.
          </p>

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/15 p-3.5 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#FAFBFD]/75"
              >
                Staff Portal PIN
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FAFBFD]/40" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="w-full rounded-xl border border-white/15 bg-[#0B1520] py-3.5 pl-11 pr-4 font-mono text-base tracking-[0.3em] text-[#FAFBFD] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-[#FAFBFD]/35 focus:border-[#C4933F] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C4933F] px-5 py-3.5 text-sm font-semibold text-[#101D2C] transition-colors hover:bg-[#DFB76B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Optic Center Portal"
              )}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1520]/80 px-4 py-3 text-xs">
            <span className="text-[#FAFBFD]/60">
              Demo PIN:{" "}
              <strong className="font-mono text-[#DFB76B]">
                {OPTIC_INFO.demoAdminPin}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setPin(OPTIC_INFO.demoAdminPin);
                void loadDashboard(OPTIC_INFO.demoAdminPin);
              }}
              className="font-semibold text-[#DFB76B] hover:underline"
            >
              Use Demo PIN
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-[#FAFBFD]/40">
          {OPTIC_INFO.name} · Malingo Street, Molyko, Buea
        </p>
      </div>
    );
  }

  // Unlocked Dashboard
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#101D2C]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#101D2C]/10 bg-[#101D2C] text-[#FAFBFD]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C4933F]/50 bg-[#C4933F]/15 text-[#DFB76B]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold leading-none">
                Midas Touch Optic Center
              </h1>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#DFB76B]">
                Staff Operations & Reception Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(unlockedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#FAFBFD] transition-colors hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#FAFBFD]/85 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={() => {
                setUnlockedPin(null);
                setPin("");
                setRecords([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        {/* 4 KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#101D2C]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#101D2C]/55">
              <span>Total Appointments</span>
              <Users className="h-4 w-4 text-[#16697A]" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-[#101D2C]">
              {totalAppointments}
            </p>
            <p className="mt-1 text-xs text-[#101D2C]/55">
              Exams, fittings & lens orders
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-amber-800/80">
              <span>Pending Review</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-amber-700">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#101D2C]/55">
              Awaiting desk confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-[#16697A]/25 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#16697A]">
              <span>Confirmed / Ready</span>
              <CheckCircle2 className="h-4 w-4 text-[#16697A]" />
            </div>
            <p className="font-editorial mt-3 text-4xl font-semibold text-[#16697A]">
              {activeConfirmedOrDone}
            </p>
            <p className="mt-1 text-xs text-[#101D2C]/55">
              Scheduled or completed visits
            </p>
          </div>

          <div className="rounded-2xl border border-[#C4933F]/35 bg-[#101D2C] p-5 text-[#FAFBFD] shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#DFB76B]">
              <span>Active Pipeline (XAF)</span>
              <Wallet className="h-4 w-4 text-[#C4933F]" />
            </div>
            <p className="font-editorial mt-3 text-3xl font-semibold text-[#FAFBFD]">
              {formatXaf(estimatedRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-[#FAFBFD]/60">
              Excludes cancelled records
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#101D2C]/10 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "appointments"
                  ? "bg-[#101D2C] text-[#FAFBFD]"
                  : "border border-[#101D2C]/15 bg-white text-[#101D2C]/75 hover:border-[#16697A]"
              }`}
            >
              <Calendar className="h-3.5 w-3.5 text-[#C4933F]" />
              Appointments ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#101D2C] text-[#FAFBFD]"
                  : "border border-[#101D2C]/15 bg-white text-[#101D2C]/75 hover:border-[#16697A]"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#C4933F]" />
              Inquiries Inbox ({inquiries.length})
            </button>
          </div>

          {activeTab === "appointments" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["all", "pending", "confirmed", "completed", "cancelled"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize transition-colors ${
                      statusFilter === st
                        ? "bg-[#16697A] text-[#FAFBFD]"
                        : "bg-white text-[#101D2C]/70 border border-[#101D2C]/10 hover:border-[#16697A]"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Appointments Table */}
        {activeTab === "appointments" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-[#101D2C]/10 bg-white shadow-sm">
            {filteredRecords.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#101D2C]/60">
                No optical appointments match this filter yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#101D2C]/10 bg-[#FAFBFD] text-[11px] font-semibold uppercase tracking-wider text-[#101D2C]/60">
                    <tr>
                      <th className="px-5 py-3.5">Reference & Patient</th>
                      <th className="px-5 py-3.5">Optical Service</th>
                      <th className="px-5 py-3.5">Schedule</th>
                      <th className="px-5 py-3.5">Fee (XAF)</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">
                        1-Click Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101D2C]/10">
                    {filteredRecords.map((rec) => {
                      const statusKey = (rec.status ?? "pending").toLowerCase();
                      const badgeCls =
                        STATUS_BADGE[statusKey] ?? STATUS_BADGE.pending;
                      const isUpdating = updatingId === rec.id;

                      return (
                        <tr
                          key={String(rec.id)}
                          className="transition-colors hover:bg-[#FAFBFD]/80"
                        >
                          <td className="px-5 py-4 align-top">
                            <p className="font-mono text-xs font-bold text-[#16697A]">
                              {rec.booking_code}
                            </p>
                            <p className="mt-0.5 font-semibold text-[#101D2C]">
                              {rec.customer_name}
                            </p>
                            <p className="text-xs text-[#101D2C]/60">
                              {rec.customer_phone}
                            </p>
                          </td>
                          <td className="max-w-xs px-5 py-4 align-top">
                            <p className="font-medium text-[#101D2C]">
                              {rec.selection_title}
                            </p>
                            {rec.notes && (
                              <p className="mt-1 line-clamp-2 text-xs text-[#101D2C]/60">
                                Note: {rec.notes}
                              </p>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 align-top text-xs">
                            <p className="font-semibold text-[#101D2C]">
                              {rec.scheduled_date}
                            </p>
                            <p className="text-[#101D2C]/60">
                              {rec.scheduled_time}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 align-top font-semibold text-[#101D2C]">
                            {formatXaf(Number(rec.total_xaf || 0))}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 align-top">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${badgeCls}`}
                            >
                              {statusKey}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                            <div className="inline-flex flex-wrap justify-end gap-1.5">
                              {statusKey !== "confirmed" && (
                                <button
                                  type="button"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    void handleStatusChange(rec.id, "confirmed")
                                  }
                                  className="rounded-lg border border-[#16697A]/30 bg-[#E8F3F5] px-2.5 py-1 text-[11px] font-semibold text-[#16697A] hover:bg-[#16697A] hover:text-white disabled:opacity-50"
                                >
                                  Confirm
                                </button>
                              )}
                              {statusKey !== "completed" && (
                                <button
                                  type="button"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    void handleStatusChange(rec.id, "completed")
                                  }
                                  className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-700 hover:text-white disabled:opacity-50"
                                >
                                  Complete
                                </button>
                              )}
                              {statusKey !== "cancelled" && (
                                <button
                                  type="button"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    void handleStatusChange(rec.id, "cancelled")
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-600 hover:text-white disabled:opacity-50"
                                >
                                  <XCircle className="h-3 w-3" />
                                  Cancel
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Inquiries Inbox */}
        {activeTab === "inquiries" && (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#101D2C]/10 bg-white p-12 text-center text-sm text-[#101D2C]/60">
                No patient inquiries received yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <article
                  key={String(inq.id)}
                  className="rounded-2xl border border-[#101D2C]/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#16697A]">
                        {inq.subject}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-[#101D2C]">
                        {inq.customer_name}{" "}
                        <span className="font-mono text-xs font-normal text-[#101D2C]/60">
                          · {inq.customer_phone}
                        </span>
                      </h3>
                      {inq.customer_email && (
                        <p className="text-xs text-[#101D2C]/55">
                          {inq.customer_email}
                        </p>
                      )}
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${inq.customer_name}, thank you for contacting Midas Touch Optic Center regarding "${inq.subject}".`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#16697A]/30 bg-[#E8F3F5] px-3.5 py-1.5 text-xs font-semibold text-[#16697A] hover:bg-[#16697A] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Reply on WhatsApp
                    </a>
                  </div>
                  <p className="mt-3 rounded-xl bg-[#FAFBFD] p-4 text-sm leading-relaxed text-[#101D2C]/80">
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
