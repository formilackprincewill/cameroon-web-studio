"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CakeSlice,
  CheckCircle2,
  ClipboardList,
  KeyRound,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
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
  customer_email?: string;
  message?: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  bookings?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_count?: number;
    total_revenue_xaf?: number;
  };
}

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-200",
  confirmed: "bg-blue-100 text-blue-900 border-blue-200",
  in_progress: "bg-rose-100 text-rose-900 border-rose-200",
  completed: "bg-emerald-100 text-emerald-900 border-emerald-200",
  cancelled: "bg-stone-200 text-stone-700 border-stone-300",
};

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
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
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid staff PIN.");
        setUnlockedPin(null);
        setDashboard(null);
        return;
      }

      setDashboard((json.data ?? {}) as DashboardPayload);
      setUnlockedPin(pinToUse);
    } catch {
      setError("Network error while connecting to the bakery dashboard.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!unlockedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: unlockedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setToast(json.error || "Could not update order status.");
        return;
      }

      setToast(`Updated ${referenceCode} → ${nextStatus.replace("_", " ")}`);
      await fetchDashboard(unlockedPin);
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const orders: AdminRecord[] =
    dashboard?.records ?? dashboard?.bookings ?? [];
  const inquiries: AdminInquiry[] = dashboard?.inquiries ?? [];

  const totalRevenue = orders
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
  const activeOrdersCount = orders.filter(
    (r) => r.status === "pending" || r.status === "confirmed" || r.status === "in_progress"
  ).length;

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#3B1F1B]">
      {/* Top Bar */}
      <header className="border-b border-[#3B1F1B]/10 bg-[#FAF3E8]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B1F1B] text-[#D99B38]">
              <CakeSlice className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-editorial text-lg font-bold text-[#3B1F1B]">
                {BUSINESS_NAME} · Staff Portal
              </h1>
              <p className="text-xs text-[#6F4E48]">
                Molyko Kitchen Orders &amp; Event Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {unlockedPin && (
              <>
                <button
                  type="button"
                  onClick={() => fetchDashboard(unlockedPin)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#3B1F1B] hover:bg-[#F3E6D3]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUnlockedPin(null);
                    setDashboard(null);
                    setPin("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3B1F1B] px-3.5 py-2 text-xs font-semibold text-[#FFFDF9]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Lock
                </button>
              </>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3B1F1B]/15 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#3B1F1B] hover:border-[#C94A6A] hover:text-[#C94A6A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Bakery
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!unlockedPin ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#3B1F1B]/10 bg-[#FAF3E8] p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3B1F1B] text-[#D99B38]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="font-editorial mt-4 text-2xl font-bold text-[#3B1F1B]">
              Bakery Staff Sign-In
            </h2>
            <p className="mt-1.5 text-sm text-[#6F4E48]">
              Enter your C$K Pastries staff PIN to manage live cake orders, update baking stages, and review wedding inquiries.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                fetchDashboard(pin);
              }}
              className="mt-6 space-y-4"
            >
              <div>
                <label htmlFor="staff-pin" className="text-xs font-bold text-[#3B1F1B]">
                  Staff PIN
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F4E48]" />
                  <input
                    id="staff-pin"
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    className="w-full rounded-xl border border-[#3B1F1B]/15 bg-[#FFFDF9] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#C94A6A]"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#C94A6A] py-3 text-sm font-bold text-[#FFFDF9] transition hover:bg-[#A93855] disabled:opacity-60"
              >
                {loading ? "Unlocking Kitchen..." : "Unlock Staff Dashboard"}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FFFDF9] px-4 py-3 text-xs text-[#6F4E48]">
              <span>Demo Staff PIN: <strong className="text-[#3B1F1B]">2370</strong></span>
              <button
                type="button"
                onClick={() => {
                  setPin("2370");
                  fetchDashboard("2370");
                }}
                className="font-bold text-[#C94A6A] hover:underline"
              >
                Use Demo PIN →
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {toast && (
              <div className="flex items-center gap-2 rounded-2xl border border-[#D99B38]/40 bg-[#FAF3E8] px-4 py-3 text-sm font-medium text-[#3B1F1B]">
                <CheckCircle2 className="h-4 w-4 text-[#C94A6A]" />
                {toast}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#3B1F1B]/10 bg-[#FAF3E8] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-[#6F4E48] uppercase">
                    Active Kitchen Orders
                  </span>
                  <ClipboardList className="h-4 w-4 text-[#C94A6A]" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B]">
                  {activeOrdersCount}
                </p>
                <p className="mt-1 text-xs text-[#6F4E48]">
                  {orders.length} total recorded orders
                </p>
              </div>

              <div className="rounded-2xl border border-[#3B1F1B]/10 bg-[#FAF3E8] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-[#6F4E48] uppercase">
                    Order Value (Non-Cancelled)
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#D99B38]" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B]">
                  {formatXaf(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-[#6F4E48]">
                  Molyko cakes &amp; pastry boxes
                </p>
              </div>

              <div className="rounded-2xl border border-[#3B1F1B]/10 bg-[#FAF3E8] p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-[#6F4E48] uppercase">
                    Wedding &amp; Event Inquiries
                  </span>
                  <Mail className="h-4 w-4 text-[#C94A6A]" />
                </div>
                <p className="font-editorial mt-2 text-3xl font-bold text-[#3B1F1B]">
                  {inquiries.length}
                </p>
                <p className="mt-1 text-xs text-[#6F4E48]">
                  Custom bridal &amp; catering leads
                </p>
              </div>
            </div>

            {/* Orders Table */}
            <section className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FFFDF9] p-6 shadow-xs">
              <h2 className="font-editorial text-2xl font-bold text-[#3B1F1B]">
                Live Cake &amp; Pastry Orders
              </h2>
              <p className="mt-1 text-xs text-[#6F4E48]">
                Update an order&apos;s stage below — customers immediately see the new status on the live tracker.
              </p>

              {orders.length === 0 ? (
                <p className="mt-6 rounded-2xl bg-[#FAF3E8] p-6 text-sm text-[#6F4E48]">
                  No bakery orders found yet.
                </p>
              ) : (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#3B1F1B]/10 text-xs uppercase text-[#6F4E48]">
                        <th className="py-3 pr-4">Code</th>
                        <th className="py-3 pr-4">Customer</th>
                        <th className="py-3 pr-4">Order Summary</th>
                        <th className="py-3 pr-4">Schedule</th>
                        <th className="py-3 pr-4">Total</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#3B1F1B]/8">
                      {orders.map((ord) => (
                        <tr key={ord.reference_code} className="align-top">
                          <td className="py-4 pr-4 font-mono text-xs font-bold text-[#C94A6A]">
                            {ord.reference_code}
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-semibold text-[#3B1F1B]">
                              {ord.customer_name || "Guest"}
                            </p>
                            <p className="text-xs text-[#6F4E48]">
                              {ord.customer_phone}
                            </p>
                          </td>
                          <td className="max-w-xs py-4 pr-4 text-xs leading-relaxed text-[#3B1F1B]">
                            {ord.summary}
                          </td>
                          <td className="py-4 pr-4 text-xs text-[#6F4E48]">
                            <div>{ord.scheduled_date || "—"}</div>
                            <div>{ord.scheduled_time || ""}</div>
                          </td>
                          <td className="py-4 pr-4 text-xs font-bold text-[#3B1F1B]">
                            {formatXaf(Number(ord.total_xaf) || 0)}
                          </td>
                          <td className="py-4">
                            <select
                              aria-label={`Status for ${ord.reference_code}`}
                              value={ord.status}
                              disabled={updatingCode === ord.reference_code}
                              onChange={(e) =>
                                handleStatusChange(ord.reference_code, e.target.value)
                              }
                              className={`rounded-full border px-3 py-1.5 text-xs font-bold capitalize outline-none ${
                                STATUS_BADGE[ord.status] ||
                                "border-[#3B1F1B]/15 bg-[#FAF3E8] text-[#3B1F1B]"
                              }`}
                            >
                              {STATUS_OPTIONS.map((st) => (
                                <option key={st} value={st}>
                                  {st.replace("_", " ")}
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
            </section>

            {/* Event Inquiries */}
            <section className="rounded-3xl border border-[#3B1F1B]/10 bg-[#FFFDF9] p-6 shadow-xs">
              <h2 className="font-editorial text-2xl font-bold text-[#3B1F1B]">
                Wedding &amp; Event Catering Inquiries
              </h2>
              {inquiries.length === 0 ? (
                <p className="mt-4 rounded-2xl bg-[#FAF3E8] p-5 text-sm text-[#6F4E48]">
                  No wedding or catering inquiries yet.
                </p>
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {inquiries.map((inq, idx) => (
                    <div
                      key={inq.id || idx}
                      className="rounded-2xl border border-[#3B1F1B]/10 bg-[#FAF3E8]/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#3B1F1B]">
                            {inq.customer_name || "Prospective Client"}
                          </p>
                          <p className="text-xs text-[#C94A6A]">
                            {inq.customer_phone}
                            {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#3B1F1B]">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
