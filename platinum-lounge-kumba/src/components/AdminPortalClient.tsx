"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Loader2,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  scheduled_date: string | null;
  scheduled_time: string | null;
  total_xaf: number | null;
  summary: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_records?: number;
    confirmed_records?: number;
    total_revenue_xaf?: number;
  };
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "preparing",
  "completed",
  "cancelled",
] as const;

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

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
      setDashboard((json.data || {}) as DashboardPayload);
    } catch {
      setError("Network error while connecting to Platinum Admin.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    void loadDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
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
          records: (prev.records || []).map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
              : rec
          ),
        };
      });
      setToast(`Updated ${referenceCode} → ${nextStatus.toUpperCase()}`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];

  const totalRecords = dashboard?.stats?.total_records ?? records.length;
  const pendingCount =
    dashboard?.stats?.pending_records ??
    records.filter((r) => r.status === "pending").length;
  const confirmedCount =
    dashboard?.stats?.confirmed_records ??
    records.filter((r) => r.status === "confirmed" || r.status === "preparing")
      .length;
  const totalRevenue =
    dashboard?.stats?.total_revenue_xaf ??
    records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (r.total_xaf || 0), 0);

  return (
    <div className="min-h-screen bg-[#090B10] text-[#E2E8F0]">
      <header className="border-b border-white/10 bg-[#0C0F17]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAB308]/40 bg-[#131722] text-[#EAB308]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-base font-extrabold text-white sm:text-lg">
                {BUSINESS_NAME}
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#EAB308]">
                Staff Operations Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {authenticatedPin && (
              <button
                type="button"
                onClick={() => void loadDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#131722] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#EAB308]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#131722] p-8 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAB308]/15 text-[#EAB308]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-center text-2xl font-extrabold text-white">
              Staff PIN Access
            </h2>
            <p className="mt-2 text-center text-xs text-[#94A3B8]">
              Enter your Platinum Lounge management PIN to manage VIP booths,
              charcoal grill orders, and private party inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#CBD5E1]">
                  Management PIN
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAB308] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Unlocking Portal...
                  </>
                ) : (
                  "Unlock Staff Dashboard"
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-[11px] text-[#64748B]">
              Demo Staff PIN:{" "}
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-mono font-bold text-[#FACC15] underline"
              >
                2370
              </button>
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {toast && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {toast}
              </div>
            )}

            {error && (
              <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            {/* KPI Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Total Bookings &amp; Orders</span>
                  <Sparkles className="h-4 w-4 text-[#EAB308]" />
                </div>
                <p className="tabular-nums font-display mt-2 text-3xl font-extrabold text-white">
                  {totalRecords}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Pending Review</span>
                  <CalendarClock className="h-4 w-4 text-amber-400" />
                </div>
                <p className="tabular-nums font-display mt-2 text-3xl font-extrabold text-amber-300">
                  {pendingCount}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Confirmed / Active</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="tabular-nums font-display mt-2 text-3xl font-extrabold text-emerald-300">
                  {confirmedCount}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#131722] p-5">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Pipeline Value</span>
                  <Wallet className="h-4 w-4 text-[#EAB308]" />
                </div>
                <p className="tabular-nums font-display mt-2 text-2xl font-extrabold text-[#FACC15]">
                  {formatXaf(totalRevenue)}
                </p>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#131722]">
              <div className="border-b border-white/10 px-6 py-4">
                <h2 className="font-display text-lg font-extrabold text-white">
                  VIP Booth Reservations &amp; Grill Orders
                </h2>
              </div>

              {records.length === 0 ? (
                <p className="p-8 text-center text-sm text-[#94A3B8]">
                  No bookings or orders logged yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-white/10 bg-[#0C0F17] text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      <tr>
                        <th className="px-5 py-3.5">Ref Code</th>
                        <th className="px-5 py-3.5">Guest</th>
                        <th className="px-5 py-3.5">Schedule</th>
                        <th className="px-5 py-3.5">Summary</th>
                        <th className="px-5 py-3.5">Total</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {records.map((rec) => (
                        <tr
                          key={rec.reference_code}
                          className="hover:bg-white/[0.02]"
                        >
                          <td className="px-5 py-4 font-mono font-bold text-[#FACC15]">
                            {rec.reference_code}
                            <span className="mt-0.5 block font-sans text-[10px] font-normal uppercase text-[#64748B]">
                              {rec.record_kind}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-semibold text-white">
                              {rec.customer_name}
                            </p>
                            <p className="text-[#94A3B8]">
                              {rec.customer_phone}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-[#CBD5E1]">
                            <p>{rec.scheduled_date || "—"}</p>
                            <p className="text-[#94A3B8]">
                              {rec.scheduled_time || ""}
                            </p>
                          </td>
                          <td className="max-w-xs px-5 py-4 text-[#CBD5E1]">
                            {rec.summary || "—"}
                          </td>
                          <td className="tabular-nums px-5 py-4 font-bold text-white">
                            {typeof rec.total_xaf === "number"
                              ? formatXaf(rec.total_xaf)
                              : "—"}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={rec.status}
                              disabled={updatingCode === rec.reference_code}
                              onChange={(e) =>
                                void handleStatusChange(
                                  rec.reference_code,
                                  e.target.value
                                )
                              }
                              className="rounded-lg border border-white/15 bg-[#090B10] px-2.5 py-1.5 text-xs font-semibold uppercase text-white outline-none focus:border-[#EAB308]"
                            >
                              {STATUS_OPTIONS.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Private Party Inquiries */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#131722]">
              <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
                <MessageSquare className="h-4 w-4 text-[#EAB308]" />
                <h2 className="font-display text-lg font-extrabold text-white">
                  Private Party &amp; Event Inquiries ({inquiries.length})
                </h2>
              </div>

              {inquiries.length === 0 ? (
                <p className="p-8 text-center text-sm text-[#94A3B8]">
                  No event inquiries submitted yet.
                </p>
              ) : (
                <div className="divide-y divide-white/10">
                  {inquiries.map((inq, idx) => (
                    <div
                      key={inq.id || `${inq.customer_phone}-${idx}`}
                      className="p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-white">
                          {inq.customer_name}{" "}
                          <span className="ml-2 text-xs font-normal text-[#FACC15]">
                            {inq.customer_phone}
                          </span>
                        </p>
                        {inq.created_at && (
                          <span className="text-[11px] text-[#64748B]">
                            {new Date(inq.created_at).toLocaleString()}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
