"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface AdminOrderRecord {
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

interface AdminInquiryRecord {
  id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

const VALID_STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const;

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<AdminOrderRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "inquiries">("orders");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function extractDashboardLists(raw: unknown): {
    ordersList: AdminOrderRecord[];
    inquiriesList: AdminInquiryRecord[];
  } {
    if (!raw || typeof raw !== "object") {
      return { ordersList: [], inquiriesList: [] };
    }
    const obj = raw as Record<string, unknown>;
    const rawOrders =
      obj.records ?? obj.bookings ?? obj.orders ?? (Array.isArray(raw) ? raw : []);
    const rawInquiries = obj.inquiries ?? obj.messages ?? [];
    return {
      ordersList: Array.isArray(rawOrders)
        ? (rawOrders as AdminOrderRecord[])
        : [],
      inquiriesList: Array.isArray(rawInquiries)
        ? (rawInquiries as AdminInquiryRecord[])
        : [],
    };
  }

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Invalid staff PIN.");
        return;
      }

      const { ordersList, inquiriesList } = extractDashboardLists(payload.data);
      setOrders(ordersList);
      setInquiries(inquiriesList);
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Network error while connecting to the admin desk.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await loadDashboard(pin);
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    setError(null);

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
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Could not update order status.");
        return;
      }

      setOrders((prev) =>
        prev.map((item) =>
          item.reference_code === referenceCode
            ? { ...item, status: nextStatus }
            : item
        )
      );
      setToast(`Updated ${referenceCode} to "${nextStatus}".`);
    } catch {
      setError("Network error while updating status.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter(
      (item) => (item.status || "").toLowerCase() === statusFilter
    );
  }, [orders, statusFilter]);

  const stats = useMemo(() => {
    const pending = orders.filter(
      (o) => (o.status || "").toLowerCase() === "pending"
    ).length;
    const confirmed = orders.filter(
      (o) => (o.status || "").toLowerCase() === "confirmed"
    ).length;
    const revenue = orders
      .filter((o) => (o.status || "").toLowerCase() !== "cancelled")
      .reduce((sum, o) => sum + (Number(o.total_xaf) || 0), 0);
    return { total: orders.length, pending, confirmed, revenue };
  }, [orders]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F3] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#E5DEC9] bg-white p-8 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4332] text-[#F59E0B]">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold text-[#1B4332]">
                {BUSINESS_NAME}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-[#78716C]">
                Staff Operations Portal
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E5DEC9] pt-6">
            <h1 className="font-editorial text-2xl font-semibold text-[#1C1917]">
              Sign In with Staff PIN
            </h1>
            <p className="mt-1.5 text-sm text-[#44403C]">
              Manage Kumba, Buea &amp; Douala provision orders, update dispatch
              statuses, and review wholesale inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#44403C]">
                  Operations PIN
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
                  <input
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter staff PIN (Demo: 2370)"
                    className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] py-3 pl-10 pr-4 font-mono text-sm tracking-widest text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#102A1F] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
                    Unlock Staff Dashboard
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-[#E5DEC9] pt-4 text-xs text-[#78716C]">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-medium text-[#1B4332] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Storefront
              </Link>
              <span>Demo PIN: 2370</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1C1917]">
      {/* Top Bar */}
      <header className="border-b border-[#E5DEC9] bg-[#1B4332] text-[#FAF8F3]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102A1F] text-[#F59E0B]">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight">
                Kumba Foods · Staff Dispatch Portal
              </h1>
              <p className="text-xs text-[#E6F0EB]/75">
                Live Orders &amp; Wholesale Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FAF8F3]/25 bg-[#102A1F]/60 px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#102A1F]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#FAF8F3]/25 px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#FAF8F3]/10"
            >
              Storefront
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setOrders([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B45309]"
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
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Total Orders
            </p>
            <p className="mt-2 text-3xl font-bold text-[#1B4332]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Pending Review
            </p>
            <p className="mt-2 text-3xl font-bold text-[#D97706]">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Confirmed / Dispatch
            </p>
            <p className="mt-2 text-3xl font-bold text-[#1B4332]">
              {stats.confirmed}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Active Order Value
            </p>
            <p className="mt-2 text-2xl font-bold text-[#1B4332]">
              {formatXaf(stats.revenue)}
            </p>
          </div>
        </div>

        {/* Alerts */}
        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#1B4332]/25 bg-[#F2F7F4] px-4 py-3 text-sm text-[#1B4332]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                activeTab === "orders"
                  ? "bg-[#1B4332] text-[#FAF8F3]"
                  : "border border-[#E5DEC9] bg-white text-[#44403C]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                activeTab === "inquiries"
                  ? "bg-[#1B4332] text-[#FAF8F3]"
                  : "border border-[#E5DEC9] bg-white text-[#44403C]"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Wholesale &amp; Diaspora Inquiries ({inquiries.length})
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#78716C]">
                Status:
              </span>
              {["all", ...VALID_STATUSES].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                    statusFilter === status
                      ? "bg-[#D97706] text-white"
                      : "border border-[#E5DEC9] bg-white text-[#44403C]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        {activeTab === "orders" ? (
          <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-xs">
            {filteredOrders.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#78716C]">
                No orders match this filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="border-b border-[#E5DEC9] bg-[#F1ECE1]/70 text-xs uppercase tracking-wider text-[#44403C]">
                    <tr>
                      <th className="px-4 py-3.5">Ref Code</th>
                      <th className="px-4 py-3.5">Customer</th>
                      <th className="px-4 py-3.5">Order Summary</th>
                      <th className="px-4 py-3.5">Schedule</th>
                      <th className="px-4 py-3.5">Total</th>
                      <th className="px-4 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1ECE1]">
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.reference_code}
                        className="hover:bg-[#FAF8F3]/70"
                      >
                        <td className="px-4 py-4 font-mono text-xs font-bold text-[#1B4332]">
                          {order.reference_code}
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-semibold text-[#1C1917]">
                            {order.customer_name || "—"}
                          </p>
                          <p className="text-xs text-[#78716C]">
                            {order.customer_phone || ""}
                          </p>
                        </td>
                        <td className="max-w-xs px-4 py-4 text-xs leading-relaxed text-[#44403C]">
                          {order.summary || "—"}
                        </td>
                        <td className="px-4 py-4 text-xs text-[#44403C]">
                          <p className="font-medium">
                            {order.scheduled_date || "—"}
                          </p>
                          <p className="text-[#78716C]">
                            {order.scheduled_time || ""}
                          </p>
                        </td>
                        <td className="px-4 py-4 font-semibold text-[#1B4332]">
                          {typeof order.total_xaf === "number"
                            ? formatXaf(order.total_xaf)
                            : "—"}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <select
                              value={(order.status || "pending").toLowerCase()}
                              disabled={updatingCode === order.reference_code}
                              onChange={(e) =>
                                handleStatusChange(
                                  order.reference_code,
                                  e.target.value
                                )
                              }
                              className="rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1.5 text-xs font-semibold capitalize text-[#1C1917] outline-none focus:border-[#1B4332]"
                            >
                              {VALID_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            {updatingCode === order.reference_code && (
                              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1B4332]" />
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {inquiries.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-[#E5DEC9] bg-white p-10 text-center text-sm text-[#78716C]">
                No wholesale or diaspora inquiries yet.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? idx}
                  className="rounded-2xl border border-[#E5DEC9] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#1C1917]">
                        {inq.customer_name || "Customer"}
                      </p>
                      <p className="text-xs text-[#78716C]">
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    {inq.created_at && (
                      <span className="text-[11px] text-[#78716C]">
                        {new Date(inq.created_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 rounded-xl bg-[#FAF8F3] p-3 text-sm leading-relaxed text-[#44403C]">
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
