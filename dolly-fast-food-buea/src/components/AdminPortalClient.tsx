"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Flame,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/menu";

interface AdminOrderRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

interface AdminInquiryRecord {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminOrderRecord[];
  inquiries?: AdminInquiryRecord[];
  stats?: {
    total_records?: number;
    pending_count?: number;
    confirmed_count?: number;
    completed_count?: number;
    total_revenue_xaf?: number;
  };
}

const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
] as const;

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"orders" | "inquiries">("orders");

  async function fetchDashboard(staffPin: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Invalid staff PIN.");
        return;
      }
      setAuthenticatedPin(staffPin);
      setDashboard(json.data || {});
    } catch {
      setErrorMsg("Could not connect to admin server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin);
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);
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
        setErrorMsg(json.error || "Could not update order status.");
        return;
      }
      await fetchDashboard(authenticatedPin);
    } catch {
      setErrorMsg("Network error updating order status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const orders = Array.isArray(dashboard?.records) ? dashboard.records : [];
  const inquiries = Array.isArray(dashboard?.inquiries)
    ? dashboard.inquiries
    : [];

  const totalRevenue =
    dashboard?.stats?.total_revenue_xaf ??
    orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + (Number(o.total_xaf) || 0), 0);

  const pendingCount =
    dashboard?.stats?.pending_count ??
    orders.filter((o) => o.status === "pending").length;

  const confirmedCount =
    dashboard?.stats?.confirmed_count ??
    orders.filter((o) => o.status === "confirmed").length;

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#1C1917] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-stone-800 bg-stone-900 p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
              <Flame className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
            </span>
            <div>
              <h1 className="font-display text-xl font-black text-white">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                Kitchen &amp; Dispatch Portal
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-400">
                Staff Access PIN
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter staff PIN (Demo: 2370)"
                  className="w-full rounded-xl border border-stone-700 bg-stone-950 py-3 pl-10 pr-4 text-sm font-bold tracking-widest text-white placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-500 focus:border-[#F59E0B] focus:outline-none"
                />
              </div>
              <p className="mt-2 text-[11px] text-stone-400">
                Demo Staff PIN:{" "}
                <span className="font-bold text-[#F59E0B]">2370</span>
              </p>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-xl bg-[#C81E1E] py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#DC2626] disabled:opacity-50"
            >
              {loading ? "Verifying PIN..." : "Unlock Kitchen Dashboard"}
            </button>
          </form>

          <div className="mt-6 border-t border-stone-800 pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Dolly Fast Food Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#1C1917]">
      {/* Top Bar */}
      <header className="border-b border-stone-200 bg-[#1C1917] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E]">
              <Flame className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
            </span>
            <div>
              <h1 className="font-display text-lg font-black">
                {BUSINESS_NAME} — Staff Admin
              </h1>
              <p className="text-xs text-stone-400">
                Malingo Street, Molyko, Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-stone-700 bg-stone-800 px-3.5 py-2 text-xs font-bold text-stone-200 hover:border-[#F59E0B]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-700 px-3.5 py-2 text-xs font-bold text-stone-300 hover:text-white"
            >
              Storefront
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#C81E1E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#9F1616]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {errorMsg && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Total Orders
            </p>
            <p className="font-display mt-2 text-3xl font-black text-[#1C1917]">
              {orders.length}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Pending Kitchen Queue
            </p>
            <p className="font-display mt-2 text-3xl font-black text-[#C81E1E]">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Confirmed / Dispatching
            </p>
            <p className="font-display mt-2 text-3xl font-black text-[#D97706]">
              {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Gross Order Value
            </p>
            <p className="font-display mt-2 text-2xl font-black text-emerald-700">
              {formatXaf(totalRevenue)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ${
              activeTab === "orders"
                ? "bg-[#C81E1E] text-white"
                : "border border-stone-200 bg-white text-stone-700"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Live Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ${
              activeTab === "inquiries"
                ? "bg-[#C81E1E] text-white"
                : "border border-stone-200 bg-white text-stone-700"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            Campus &amp; Catering Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Orders Table */}
        {activeTab === "orders" ? (
          <div className="mt-6 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
            {orders.length === 0 ? (
              <div className="p-10 text-center text-sm text-stone-500">
                No orders found yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 bg-[#FFF3E2]/70 text-xs font-extrabold uppercase tracking-wider text-stone-600">
                    <tr>
                      <th className="px-5 py-3.5">Code</th>
                      <th className="px-5 py-3.5">Customer</th>
                      <th className="px-5 py-3.5">Order Summary</th>
                      <th className="px-5 py-3.5">Total</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {orders.map((order) => (
                      <tr
                        key={order.reference_code}
                        className="hover:bg-[#FFFBF5]"
                      >
                        <td className="whitespace-nowrap px-5 py-4 font-display font-black text-[#C81E1E]">
                          {order.reference_code}
                          {order.scheduled_date && (
                            <span className="block font-sans text-[11px] font-medium text-stone-400">
                              {order.scheduled_date}{" "}
                              {order.scheduled_time
                                ? `· ${order.scheduled_time}`
                                : ""}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-bold text-[#1C1917]">
                            {order.customer_name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {order.customer_phone}
                          </p>
                        </td>
                        <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-stone-700">
                          {order.summary || "—"}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-bold text-[#1C1917]">
                          {formatXaf(Number(order.total_xaf) || 0)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <select
                            value={order.status}
                            disabled={updatingCode === order.reference_code}
                            onChange={(e) =>
                              handleStatusChange(
                                order.reference_code,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold uppercase text-[#1C1917] focus:border-[#C81E1E] focus:outline-none disabled:opacity-50"
                          >
                            {ORDER_STATUSES.map((st) => (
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
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {inquiries.length === 0 ? (
              <div className="col-span-full rounded-3xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                No campus or bulk catering inquiries yet.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div
                  key={inq.id || `${inq.customer_phone}-${idx}`}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-extrabold text-[#1C1917]">
                        {inq.customer_name}
                      </h3>
                      <p className="text-xs font-semibold text-[#C81E1E]">
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-stone-700">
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
