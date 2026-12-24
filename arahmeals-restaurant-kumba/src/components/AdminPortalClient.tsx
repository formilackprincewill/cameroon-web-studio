"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  ChefHat,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShoppingBag,
  Store,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  BUSINESS_INFO,
  formatXaf,
  getStatusMeta,
  type OrderItemPayload,
  type OrderStatus,
} from "@/lib/menu";

interface AdminOrderRecord {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  fulfillment_type?: string;
  delivery_area?: string | null;
  delivery_address?: string | null;
  items?: OrderItemPayload[];
  subtotal_xaf?: number;
  delivery_fee_xaf?: number;
  total_xaf?: number;
  notes?: string | null;
  status: string;
  created_at?: string;
}

interface AdminInquiryRecord {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  created_at?: string;
}

interface NormalizedDashboard {
  orders: AdminOrderRecord[];
  inquiries: AdminInquiryRecord[];
}

function normalizeDashboardPayload(raw: unknown): NormalizedDashboard {
  if (!raw || typeof raw !== "object") {
    return { orders: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const rawOrders = Array.isArray(obj.bookings)
    ? obj.bookings
    : Array.isArray(obj.orders)
    ? obj.orders
    : Array.isArray(obj.restaurant_orders)
    ? obj.restaurant_orders
    : [];

  const rawInquiries = Array.isArray(obj.inquiries)
    ? obj.inquiries
    : Array.isArray(obj.business_inquiries)
    ? obj.business_inquiries
    : [];

  return {
    orders: rawOrders as AdminOrderRecord[],
    inquiries: rawInquiries as AdminInquiryRecord[],
  };
}

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPhoneDigits(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

const ORDER_FILTERS = [
  { key: "all", label: "All Orders" },
  { key: "pending", label: "Pending" },
  { key: "preparing", label: "Preparing" },
  { key: "out_for_delivery", label: "Out for Delivery" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
] as const;

export function AdminPortalClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<NormalizedDashboard | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"orders" | "inquiries">("orders");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function fetchDashboard(pin: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Invalid Kitchen PIN.");
        if (!isRefresh) {
          setActivePin(null);
          setDashboard(null);
        }
        return;
      }

      setActivePin(pin);
      setDashboard(normalizeDashboardPayload(json.data));
    } catch {
      setErrorMsg("Network error connecting to Kitchen Portal.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handlePinSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pinInput.trim()) return;
    void fetchDashboard(pinInput.trim(), false);
  }

  async function handleUpdateStatus(
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setStatusFeedback(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Failed to update status.");
        return;
      }

      // Optimistic local sync + full refresh
      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "booking") {
          return {
            ...prev,
            orders: prev.orders.map((o) =>
              o.id === id ? { ...o, status: nextStatus } : o
            ),
          };
        }
        return {
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status: nextStatus } : inq
          ),
        };
      });

      setStatusFeedback(
        recordType === "booking"
          ? `Order updated to "${nextStatus.replaceAll("_", " ")}"`
          : `Inquiry marked as "${nextStatus}"`
      );
      setTimeout(() => setStatusFeedback(null), 3500);
    } catch {
      setErrorMsg("Network error while updating status.");
    } finally {
      setUpdatingKey(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPinInput("");
    setErrorMsg(null);
    setStatusFeedback(null);
  }

  // PIN Gate Screen
  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col bg-parchment-grain">
        <header className="border-b border-ivory-border bg-ivory/90 px-4 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-cocoa-muted hover:text-terracotta"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Arahmeals Storefront
            </Link>
            <span className="font-editorial text-sm font-bold text-cocoa">
              Bisec Junction · Kumba
            </span>
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-ivory-border bg-white shadow-xl">
            <div className="bg-emerald-manyu px-6 py-7 text-center text-ivory">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-plantain/20 text-amber-plantain ring-1 ring-amber-plantain/40">
                <ChefHat className="h-7 w-7" />
              </div>
              <h1 className="font-editorial mt-4 text-2xl font-bold">
                Arahmeals Kitchen Portal
              </h1>
              <p className="mt-1 text-xs text-ivory/75">
                Live Kumba order queue, rider dispatch &amp; event catering desk
              </p>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-4 p-6 sm:p-8">
              <div>
                <label
                  htmlFor="kitchen-pin"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted"
                >
                  Enter Kitchen Access PIN
                </label>
                <div className="relative mt-2">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-muted" />
                  <input
                    id="kitchen-pin"
                    type="password"
                    inputMode="numeric"
                    autoFocus
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="••••"
                    className="w-full rounded-xl border border-ivory-border bg-ivory/40 py-3 pl-10 pr-4 font-mono text-base tracking-[0.25em] text-cocoa outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
                <p className="mt-2 text-xs text-cocoa-muted">
                  Demo Kitchen PIN:{" "}
                  <button
                    type="button"
                    onClick={() => setPinInput("2370")}
                    className="rounded bg-amber-soft px-1.5 py-0.5 font-mono font-bold text-terracotta underline decoration-terracotta/40 underline-offset-2 hover:bg-amber-plantain/30"
                  >
                    2370
                  </button>
                </p>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !pinInput.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-bold text-ivory shadow-md transition-all hover:bg-terracotta-dark disabled:opacity-55"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Unlocking Kitchen Desk...
                  </>
                ) : (
                  "Unlock Kitchen Portal"
                )}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // Dashboard Metrics Calculation
  const orders = dashboard.orders;
  const inquiries = dashboard.inquiries;

  const activeRevenueXaf = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + (Number(o.total_xaf) || 0), 0);

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const preparingCount = orders.filter((o) => o.status === "preparing").length;
  const outForDeliveryCount = orders.filter(
    (o) => o.status === "out_for_delivery"
  ).length;
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;

  const filteredOrders =
    statusFilter === "all"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="min-h-screen bg-ivory text-cocoa">
      {/* Admin Topbar */}
      <header className="sticky top-0 z-40 border-b border-ivory-border bg-emerald-manyu text-ivory shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-plantain/20 text-amber-plantain">
              <ChefHat className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-bold leading-tight">
                Arahmeals Kitchen &amp; Dispatch Portal
              </h1>
              <p className="text-[11px] text-ivory/70">
                Bisec Junction, Buea Road, Kumba · Live Supabase Sync
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-3.5 py-2 text-xs font-semibold text-ivory hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Storefront
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-plantain px-3.5 py-2 text-xs font-bold text-cocoa hover:bg-[#E3A64E] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 bg-emerald-deep px-3.5 py-2 text-xs font-semibold text-ivory/85 hover:bg-rose-700 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Feedback Banners */}
        {statusFeedback && (
          <div className="mb-5 flex items-center gap-2 rounded-2xl border border-emerald-manyu/30 bg-emerald-soft px-4 py-3 text-sm font-semibold text-emerald-manyu">
            <CheckCircle2 className="h-4 w-4" />
            {statusFeedback}
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800"
          >
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cocoa-muted">
              <span>Projected / Active Revenue</span>
              <TrendingUp className="h-4 w-4 text-terracotta" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-cocoa sm:text-3xl">
              {formatXaf(activeRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-cocoa-muted">
              Across {orders.filter((o) => o.status !== "cancelled").length}{" "}
              active orders
            </p>
          </div>

          <div className="rounded-2xl border border-amber-300/70 bg-amber-soft/50 p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-900">
              <span>Pending Orders</span>
              <Clock className="h-4 w-4 text-amber-700" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-cocoa">
              {pendingCount}
            </p>
            <p className="mt-1 text-xs text-amber-900/80">
              Awaiting kitchen start
            </p>
          </div>

          <div className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cocoa-muted">
              <span>Kitchen &amp; Dispatch</span>
              <Bike className="h-4 w-4 text-emerald-manyu" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-cocoa">
              {preparingCount + outForDeliveryCount}
              <span className="ml-2 font-sans text-xs font-semibold text-emerald-manyu">
                · {deliveredCount} delivered
              </span>
            </p>
            <p className="mt-1 text-xs text-cocoa-muted">
              {preparingCount} preparing · {outForDeliveryCount} out for
              delivery
            </p>
          </div>

          <div className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cocoa-muted">
              <span>Catering Inquiries</span>
              <Inbox className="h-4 w-4 text-terracotta" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-cocoa">
              {inquiries.length}
            </p>
            <p className="mt-1 text-xs text-cocoa-muted">
              {newInquiriesCount} new unread request
              {newInquiriesCount === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        {/* Main Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-ivory-border pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                activeTab === "orders"
                  ? "bg-emerald-manyu text-ivory"
                  : "border border-ivory-border bg-white text-cocoa-muted hover:text-cocoa"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              Live Food Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-emerald-manyu text-ivory"
                  : "border border-ivory-border bg-white text-cocoa-muted hover:text-cocoa"
              }`}
            >
              <Inbox className="h-4 w-4" />
              Catering Inquiries ({inquiries.length})
            </button>
          </div>

          {activeTab === "orders" && (
            <div className="flex flex-wrap gap-1.5">
              {ORDER_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setStatusFilter(f.key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    statusFilter === f.key
                      ? "bg-terracotta text-ivory"
                      : "border border-ivory-border bg-white text-cocoa-muted hover:text-cocoa"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Orders View */}
        {activeTab === "orders" ? (
          <div className="mt-6 space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-ivory-border bg-white p-12 text-center">
                <p className="font-editorial text-xl font-bold text-cocoa">
                  No orders in this status yet
                </p>
                <p className="mt-1 text-sm text-cocoa-muted">
                  New online orders placed from the Arahmeals menu will appear
                  here immediately.
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const meta = getStatusMeta(order.status);
                const isUpdating = updatingKey === `booking:${order.id}`;
                const parsedItems = Array.isArray(order.items)
                  ? order.items
                  : [];
                const phoneDigits = formatPhoneDigits(order.customer_phone);

                const transitions: Array<{
                  status: OrderStatus;
                  label: string;
                  style: string;
                }> = [
                  {
                    status: "preparing",
                    label: "Preparing",
                    style:
                      "border-orange-300 bg-orange-50 text-orange-900 hover:bg-orange-600 hover:text-white",
                  },
                  {
                    status: "out_for_delivery",
                    label: "Out for Delivery",
                    style:
                      "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-600 hover:text-white",
                  },
                  {
                    status: "delivered",
                    label: "Delivered",
                    style:
                      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-700 hover:text-white",
                  },
                  {
                    status: "cancelled",
                    label: "Cancel",
                    style:
                      "border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-600 hover:text-white",
                  },
                ];

                return (
                  <article
                    key={order.id}
                    className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-ivory-border pb-4 lg:flex-row lg:items-center">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-lg bg-cocoa px-3 py-1 font-mono text-sm font-bold text-amber-plantain">
                          {order.booking_code}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-ivory-deep px-2.5 py-1 text-xs font-semibold text-cocoa">
                          {order.fulfillment_type === "pickup" ? (
                            <>
                              <Store className="h-3.5 w-3.5 text-emerald-manyu" />
                              Pickup
                            </>
                          ) : (
                            <>
                              <Bike className="h-3.5 w-3.5 text-terracotta" />
                              Delivery
                            </>
                          )}
                        </span>
                        <span className="text-xs text-cocoa-muted">
                          {formatDateTime(order.created_at)}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-semibold text-cocoa-muted">
                          Total:
                        </span>
                        <span className="font-editorial text-xl font-bold text-terracotta">
                          {formatXaf(Number(order.total_xaf) || 0)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-5 lg:grid-cols-12">
                      {/* Customer & Delivery Area */}
                      <div className="space-y-2 lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-cocoa-muted">
                          Customer &amp; Kumba Location
                        </p>
                        <p className="text-base font-bold text-cocoa">
                          {order.customer_name}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <a
                            href={`tel:${order.customer_phone}`}
                            className="inline-flex items-center gap-1 rounded-full border border-ivory-border bg-ivory px-2.5 py-1 font-semibold text-cocoa hover:border-terracotta hover:text-terracotta"
                          >
                            <Phone className="h-3 w-3" />
                            {order.customer_phone}
                          </a>
                          {phoneDigits.length >= 8 && (
                            <a
                              href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                                `Hello ${order.customer_name}, this is Arahmeals Restaurant Kumba updating your order ${order.booking_code}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-1 font-semibold text-emerald-manyu hover:bg-emerald-manyu hover:text-ivory"
                            >
                              <MessageCircle className="h-3 w-3" />
                              WhatsApp
                            </a>
                          )}
                        </div>
                        <p className="flex items-start gap-1.5 text-xs text-cocoa-muted">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                          <span>
                            <strong className="text-cocoa">
                              {order.delivery_area || "Kumba"}
                            </strong>
                            {order.delivery_address
                              ? ` — ${order.delivery_address}`
                              : ""}
                          </span>
                        </p>
                      </div>

                      {/* Itemized Dishes */}
                      <div className="space-y-2 lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-cocoa-muted">
                          Itemized Kitchen Ticket
                        </p>
                        {parsedItems.length > 0 ? (
                          <ul className="space-y-1.5 rounded-xl bg-ivory/75 p-3 text-xs">
                            {parsedItems.map((it, idx) => (
                              <li
                                key={`${it.name}-${idx}`}
                                className="flex justify-between gap-2"
                              >
                                <span className="font-medium text-cocoa">
                                  <strong className="text-terracotta">
                                    {it.qty}×
                                  </strong>{" "}
                                  {it.name}
                                </span>
                                <span className="shrink-0 font-semibold text-cocoa-muted">
                                  {formatXaf(it.price_xaf * it.qty)}
                                </span>
                              </li>
                            ))}
                            <li className="flex justify-between border-t border-ivory-border pt-1.5 text-[11px] text-cocoa-muted">
                              <span>
                                Subtotal:{" "}
                                {formatXaf(Number(order.subtotal_xaf) || 0)}
                              </span>
                              <span>
                                Delivery:{" "}
                                {formatXaf(Number(order.delivery_fee_xaf) || 0)}
                              </span>
                            </li>
                          </ul>
                        ) : (
                          <p className="text-xs text-cocoa-muted">
                            No line items recorded
                          </p>
                        )}
                        {order.notes && (
                          <p className="rounded-lg border border-amber-300/60 bg-amber-soft px-3 py-1.5 text-xs text-cocoa">
                            <strong>Kitchen Note:</strong> {order.notes}
                          </p>
                        )}
                      </div>

                      {/* 1-Click Status Actions */}
                      <div className="space-y-2 lg:col-span-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-cocoa-muted">
                          Update Status
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {transitions.map((t) => {
                            const isCurrent = order.status === t.status;
                            return (
                              <button
                                key={t.status}
                                type="button"
                                disabled={isUpdating || isCurrent}
                                onClick={() =>
                                  void handleUpdateStatus(
                                    "booking",
                                    order.id,
                                    t.status
                                  )
                                }
                                className={`inline-flex items-center justify-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${t.style}`}
                              >
                                {isUpdating ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : t.status === "cancelled" ? (
                                  <XCircle className="h-3 w-3" />
                                ) : null}
                                {t.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
          /* Catering Inquiries Inbox */
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-ivory-border bg-white p-12 text-center">
                <p className="font-editorial text-xl font-bold text-cocoa">
                  No catering inquiries yet
                </p>
                <p className="mt-1 text-sm text-cocoa-muted">
                  Event catering quote requests submitted from the homepage will
                  appear here.
                </p>
              </div>
            ) : (
              inquiries.map((inq) => {
                const isUpdating = updatingKey === `inquiry:${inq.id}`;
                const digits = formatPhoneDigits(inq.sender_phone);
                return (
                  <article
                    key={inq.id}
                    className="rounded-2xl border border-ivory-border bg-white p-5 shadow-xs sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ivory-border pb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-lg font-bold text-cocoa">
                            {inq.subject || "Event Catering Request"}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                              inq.status === "new"
                                ? "bg-amber-100 text-amber-900"
                                : inq.status === "resolved"
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-stone-100 text-stone-800"
                            }`}
                          >
                            {inq.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-cocoa-muted">
                          From <strong className="text-cocoa">{inq.sender_name}</strong>{" "}
                          · {inq.sender_phone}
                          {inq.sender_email ? ` · ${inq.sender_email}` : ""} ·{" "}
                          {formatDateTime(inq.created_at)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {digits.length >= 8 && (
                          <a
                            href={`https://wa.me/${digits}?text=${encodeURIComponent(
                              `Hello ${inq.sender_name}, thank you for reaching out to Arahmeals Restaurant Kumba regarding "${
                                inq.subject || "your event catering"
                              }".`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-soft px-3 py-1.5 text-xs font-bold text-emerald-manyu hover:bg-emerald-manyu hover:text-ivory"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Reply WhatsApp
                          </a>
                        )}
                        {(["contacted", "resolved"] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            disabled={isUpdating || inq.status === st}
                            onClick={() =>
                              void handleUpdateStatus("inquiry", inq.id, st)
                            }
                            className="rounded-xl border border-ivory-border bg-ivory px-3 py-1.5 text-xs font-bold capitalize text-cocoa transition-colors hover:border-terracotta hover:bg-terracotta hover:text-ivory disabled:opacity-45"
                          >
                            Mark {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-cocoa-muted">
                      {inq.message}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        )}

        <p className="mt-10 text-center text-xs text-cocoa-muted">
          Arahmeals Restaurant Kitchen Portal · {BUSINESS_INFO.addressLine1} ·
          Support: {BUSINESS_INFO.phoneDisplay}
        </p>
      </main>
    </div>
  );
}
