"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { BUSINESS_NAME, formatXaf } from "@/lib/hotel";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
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
    total_revenue_xaf?: number;
    total_inquiries?: number;
  };
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  checked_in: "bg-sky-100 text-sky-900 border-sky-200",
  completed: "bg-slate-100 text-slate-800 border-slate-200",
  cancelled: "bg-rose-100 text-rose-900 border-rose-200",
};

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }

      const raw = (payload.data ?? {}) as DashboardPayload;
      setDashboard({
        records: Array.isArray(raw.records) ? raw.records : [],
        inquiries: Array.isArray(raw.inquiries) ? raw.inquiries : [],
        stats: raw.stats,
      });
      setActivePin(pinToUse);
    } catch {
      setError("Network error while connecting to the hotel dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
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
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not update reservation status.");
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
      setToast(`Updated ${referenceCode} to "${nextStatus.replace("_", " ")}".`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Top Bar */}
      <header className="border-b border-shamrock/10 bg-shamrock-deep text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-shamrock text-gold">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight text-ivory">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                Front Desk &amp; Reservations Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-3.5 py-1.5 text-xs font-medium text-ivory hover:border-gold hover:text-gold-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            {activePin && (
              <button
                type="button"
                onClick={() => {
                  setActivePin(null);
                  setDashboard(null);
                  setPin("");
                  setToast(null);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-xs font-semibold text-charcoal hover:bg-gold-light"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-shamrock/15 bg-white p-8 shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-shamrock text-gold-light">
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="font-editorial mt-4 text-center text-2xl font-semibold text-shamrock">
              Front Desk Staff Access
            </h2>
            <p className="mt-2 text-center text-sm text-slate-muted">
              Enter your Shamrock Hotel staff PIN to manage guest reservations
              and corporate inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff_pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                >
                  Staff PIN
                </label>
                <input
                  id="staff_pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN (Demo: 2370)"
                  className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-ivory px-4 py-3 text-center font-mono text-lg tracking-[0.3em] text-charcoal outline-none focus:border-shamrock"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-shamrock px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-shamrock-deep disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  "Unlock Dashboard"
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-muted">
              Demo Staff PIN:{" "}
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="cursor-pointer font-mono font-bold text-shamrock underline decoration-gold underline-offset-4"
              >
                2370
              </button>
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Summary */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-shamrock/12 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  <span>Total Reservations</span>
                  <CalendarCheck2 className="h-4 w-4 text-gold" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-semibold text-shamrock">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-shamrock/12 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  <span>Pending Confirmation</span>
                  <CheckCircle2 className="h-4 w-4 text-amber-600" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-semibold text-amber-700">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-shamrock/12 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  <span>Booked Value</span>
                  <Wallet className="h-4 w-4 text-gold" />
                </div>
                <p className="font-editorial mt-2 text-2xl font-semibold text-shamrock">
                  {formatXaf(totalRevenue)}
                </p>
              </div>
              <div className="rounded-2xl border border-shamrock/12 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-muted">
                  <span>Group Inquiries</span>
                  <Inbox className="h-4 w-4 text-gold" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-semibold text-shamrock">
                  {inquiries.length}
                </p>
              </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-full border border-shamrock/15 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("bookings")}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === "bookings"
                      ? "bg-shamrock text-ivory"
                      : "text-charcoal hover:text-shamrock"
                  }`}
                >
                  Room Reservations ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeTab === "inquiries"
                      ? "bg-shamrock text-ivory"
                      : "text-charcoal hover:text-shamrock"
                  }`}
                >
                  Group &amp; Event Inquiries ({inquiries.length})
                </button>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={() => activePin && void fetchDashboard(activePin)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-shamrock/20 bg-white px-4 py-2 text-xs font-semibold text-shamrock hover:bg-shamrock/5"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Refresh Data
              </button>
            </div>

            {toast && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
                {toast}
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
                {error}
              </div>
            )}

            {/* Content */}
            {activeTab === "bookings" ? (
              <div className="overflow-hidden rounded-3xl border border-shamrock/12 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-shamrock/10 bg-ivory-warm/70 text-[11px] font-semibold uppercase tracking-wider text-shamrock">
                      <tr>
                        <th className="px-5 py-3.5">Code</th>
                        <th className="px-5 py-3.5">Guest</th>
                        <th className="px-5 py-3.5">Stay Details</th>
                        <th className="px-5 py-3.5">Check-In</th>
                        <th className="px-5 py-3.5">Total</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-shamrock/10">
                      {records.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-5 py-10 text-center text-sm text-slate-muted"
                          >
                            No reservations recorded yet.
                          </td>
                        </tr>
                      ) : (
                        records.map((rec) => (
                          <tr
                            key={rec.reference_code}
                            className="hover:bg-ivory/60"
                          >
                            <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-shamrock">
                              {rec.reference_code}
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-semibold text-charcoal">
                                {rec.customer_name}
                              </p>
                              <p className="text-xs text-slate-muted">
                                {rec.customer_phone}
                              </p>
                            </td>
                            <td className="max-w-xs px-5 py-4 text-xs leading-relaxed text-charcoal/85">
                              {rec.summary || "Room reservation"}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4 text-xs text-charcoal">
                              {rec.scheduled_date || "—"}
                              {rec.scheduled_time
                                ? ` · ${rec.scheduled_time}`
                                : ""}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-shamrock">
                              {typeof rec.total_xaf === "number"
                                ? formatXaf(rec.total_xaf)
                                : "—"}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4">
                              <select
                                aria-label={`Status for ${rec.reference_code}`}
                                value={rec.status}
                                disabled={updatingCode === rec.reference_code}
                                onChange={(e) =>
                                  void handleStatusChange(
                                    rec.reference_code,
                                    e.target.value
                                  )
                                }
                                className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider outline-none ${
                                  STATUS_BADGE[rec.status] ||
                                  "border-shamrock/20 bg-ivory text-shamrock"
                                }`}
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt.replace("_", " ")}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {inquiries.length === 0 ? (
                  <div className="md:col-span-2 rounded-3xl border border-shamrock/12 bg-white p-10 text-center text-sm text-slate-muted">
                    No group or corporate inquiries submitted yet.
                  </div>
                ) : (
                  inquiries.map((inq, idx) => (
                    <div
                      key={inq.id ?? `${inq.customer_phone}-${idx}`}
                      className="rounded-2xl border border-shamrock/12 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-shamrock">
                            {inq.customer_name}
                          </h3>
                          <p className="text-xs text-slate-muted">
                            {inq.customer_phone}
                            {inq.customer_email
                              ? ` · ${inq.customer_email}`
                              : ""}
                          </p>
                        </div>
                        {inq.created_at && (
                          <span className="text-[11px] text-slate-muted">
                            {new Date(inq.created_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                        {inq.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
