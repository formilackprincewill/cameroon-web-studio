"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Clock,
  Flame,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  X,
} from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl, formatXAF } from "@/lib/catalog";

interface AdminRecord {
  id: string;
  booking_code: string;
  record_kind: "order" | "table" | string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  quantity_or_guests?: number | null;
  total_xaf?: number | null;
  status: string;
  notes?: string | null;
  metadata?: Record<string, unknown> | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  subject?: string | null;
  message: string;
  status: string;
  created_at?: string;
}

interface DashboardKpis {
  totalRecords: number;
  pendingCount: number;
  activeCount: number;
  confirmedRevenueXaf: number;
  vipTableCount: number;
  grillOrderCount: number;
  newInquiriesCount: number;
}

const STATUS_BADGES: Record<string, string> = {
  pending: "bg-[#D68838]/20 text-[#E7A55B] border-[#D68838]/40",
  confirmed: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  in_progress: "bg-amber-500/20 text-amber-200 border-amber-400/50",
  completed: "bg-teal-500/20 text-teal-200 border-teal-400/50",
  delivered: "bg-emerald-500/25 text-emerald-200 border-emerald-400/50",
  cancelled: "bg-[#9E2A2B]/30 text-red-200 border-[#9E2A2B]",
  new: "bg-[#D68838]/20 text-[#E7A55B] border-[#D68838]/40",
  contacted: "bg-sky-500/20 text-sky-200 border-sky-400/40",
  resolved: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
  archived: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40",
};

export default function AdminDashboardClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [kpis, setKpis] = useState<DashboardKpis>({
    totalRecords: 0,
    pendingCount: 0,
    activeCount: 0,
    confirmedRevenueXaf: 0,
    vipTableCount: 0,
    grillOrderCount: 0,
    newInquiriesCount: 0,
  });

  const [activeSection, setActiveSection] = useState<"records" | "inquiries">(
    "records"
  );
  const [kindFilter, setKindFilter] = useState<"all" | "table" | "order">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function loadDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = await res.json();
      if (!res.ok) {
        setAuthError(data?.error || "Invalid Portal PIN.");
        return;
      }

      setActivePin(pinToUse);
      setRecords(Array.isArray(data.records) ? data.records : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      if (data.kpis) {
        setKpis(data.kpis);
      }
    } catch {
      setAuthError("Unable to connect to the Lounge & Kitchen Portal server.");
    } finally {
      setLoading(false);
    }
  }

  function handlePinSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pinInput.trim()) return;
    loadDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!activePin) return;
    setUpdatingId(`${recordType}:${id}`);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          recordType,
          id,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data?.error || "Status update failed.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) => {
          const updated = prev.map((r) =>
            r.id === id ? { ...r, status } : r
          );
          setKpis((prevKpis) => ({
            ...prevKpis,
            totalRecords: updated.length,
            pendingCount: updated.filter((r) => r.status === "pending").length,
            activeCount: updated.filter((r) =>
              ["confirmed", "in_progress"].includes(r.status)
            ).length,
            confirmedRevenueXaf: updated
              .filter((r) => r.status !== "cancelled")
              .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0),
          }));
          return updated;
        });
      } else {
        setInquiries((prev) => {
          const updated = prev.map((inq) =>
            inq.id === id ? { ...inq, status } : inq
          );
          setKpis((prevKpis) => ({
            ...prevKpis,
            newInquiriesCount: updated.filter((i) => i.status === "new").length,
          }));
          return updated;
        });
      }

      showToast(`Status updated to "${status.replace("_", " ")}".`);
    } catch {
      showToast("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredRecords = records.filter((rec) => {
    if (kindFilter !== "all" && rec.record_kind !== kindFilter) return false;
    if (statusFilter !== "all" && rec.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const hay = `${rec.booking_code} ${rec.customer_name} ${rec.customer_phone} ${rec.selection_title}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!activePin) {
    return (
      <div className="min-h-screen bg-[#110F0E] text-[#F7F2EA] flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md velvet-card rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D68838] to-[#9E2A2B] flex items-center justify-center shadow-xl shadow-[#D68838]/20 mb-5">
              <KeyRound className="w-7 h-7 text-[#110F0E]" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D68838]">
              {BUSINESS_INFO.name}
            </span>
            <h1 className="font-display text-3xl font-semibold text-[#F7F2EA] mt-2">
              Lounge & Kitchen Portal
            </h1>
            <p className="mt-2 text-sm text-[#C8BEB2]">
              PIN-protected operations dashboard for Chief Street grill orders, VIP
              AC lounge tables, and private event inquiries.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="adminPin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
              >
                Staff Access PIN
              </label>
              <input
                id="adminPin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 4-digit PIN"
                className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/30 px-4 py-3.5 text-center font-mono text-xl tracking-[0.35em] text-[#F7F2EA] placeholder:text-sm placeholder:tracking-normal placeholder:text-[#C8BEB2]/40 focus:outline-none focus:border-[#D68838]"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-xl bg-[#9E2A2B]/25 border border-[#9E2A2B] px-4 py-3 text-sm text-[#F7F2EA] text-center"
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying PIN...</span>
                </>
              ) : (
                <span>Unlock Operations Portal</span>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#D68838]/15 flex items-center justify-between text-xs text-[#C8BEB2]">
            <span className="px-2.5 py-1 rounded-lg bg-[#110F0E] border border-[#D68838]/20 font-mono text-[#D68838]">
              Demo PIN: 2370
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 hover:text-[#F7F2EA] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#110F0E] text-[#F7F2EA]">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-40 ember-glass">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D68838] to-[#9E2A2B] flex items-center justify-center">
              <Flame className="w-5 h-5 text-[#110F0E]" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold leading-none text-[#F7F2EA]">
                Network Lounge & Kitchen Portal
              </h1>
              <p className="text-[11px] text-[#D68838] uppercase tracking-wider mt-1">
                Chief Street, Molyko · Live Supabase Dispatch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B1715] hover:bg-[#241E1B] border border-[#D68838]/30 text-xs font-semibold text-[#F7F2EA] cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#D68838] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B1715] hover:bg-[#241E1B] border border-[#D68838]/20 text-xs font-semibold text-[#C8BEB2] hover:text-[#F7F2EA]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Storefront</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#9E2A2B]/25 hover:bg-[#9E2A2B]/40 border border-[#9E2A2B]/60 text-xs font-semibold text-[#F7F2EA] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#1B1715] border border-[#D68838] px-4 py-3 text-sm font-medium text-[#F7F2EA] shadow-2xl">
            {toast}
          </div>
        )}

        {/* 4 KPI CARDS */}
        <section
          aria-label="Key Performance Indicators"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="velvet-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#C8BEB2]">
              <span>Total Bookings & Orders</span>
              <ShoppingBag className="w-4 h-4 text-[#D68838]" />
            </div>
            <p className="font-display text-3xl font-semibold text-[#F7F2EA] mt-2">
              {kpis.totalRecords}
            </p>
            <p className="text-xs text-[#C8BEB2] mt-1">
              {kpis.vipTableCount} VIP tables · {kpis.grillOrderCount} grill orders
            </p>
          </div>

          <div className="velvet-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#C8BEB2]">
              <span>Pending Attention</span>
              <Clock className="w-4 h-4 text-[#D68838]" />
            </div>
            <p className="font-display text-3xl font-semibold text-[#E7A55B] mt-2">
              {kpis.pendingCount}
            </p>
            <p className="text-xs text-[#C8BEB2] mt-1">
              Awaiting host / kitchen confirmation
            </p>
          </div>

          <div className="velvet-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#C8BEB2]">
              <span>Confirmed & In Progress</span>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="font-display text-3xl font-semibold text-emerald-300 mt-2">
              {kpis.activeCount}
            </p>
            <p className="text-xs text-[#C8BEB2] mt-1">
              Active on charcoal pit or lounge floor
            </p>
          </div>

          <div className="velvet-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#C8BEB2]">
              <span>Orders & VIP Credits</span>
              <TrendingUp className="w-4 h-4 text-[#D68838]" />
            </div>
            <p className="font-display text-3xl font-semibold text-[#D68838] mt-2">
              {formatXAF(kpis.confirmedRevenueXaf)}
            </p>
            <p className="text-xs text-[#C8BEB2] mt-1">
              Excludes cancelled tickets · {kpis.newInquiriesCount} new inquiries
            </p>
          </div>
        </section>

        {/* Primary Section Switcher: Orders & VIP Tables vs Inquiries Inbox */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-2xl bg-[#1B1715] border border-[#D68838]/25">
            <button
              type="button"
              onClick={() => setActiveSection("records")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                activeSection === "records"
                  ? "bg-[#D68838] text-[#110F0E]"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>Orders & VIP Tables ({records.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("inquiries")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                activeSection === "inquiries"
                  ? "bg-[#9E2A2B] text-[#F7F2EA]"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Inquiries Inbox ({inquiries.length})</span>
            </button>
          </div>

          {activeSection === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Kind Filter */}
              <div className="inline-flex rounded-xl bg-[#1B1715] border border-[#D68838]/20 p-1 text-xs">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "table", label: "VIP Tables" },
                    { id: "order", label: "Grill Orders" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setKindFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                      kindFilter === tab.id
                        ? "bg-[#F7F2EA] text-[#110F0E]"
                        : "text-[#C8BEB2] hover:text-[#F7F2EA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl bg-[#1B1715] border border-[#D68838]/25 px-3 py-2 text-xs text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#D68838] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, guest..."
                  className="rounded-xl bg-[#1B1715] border border-[#D68838]/25 pl-8 pr-3 py-2 text-xs text-[#F7F2EA] placeholder:text-[#C8BEB2]/50 focus:outline-none focus:border-[#D68838] w-48"
                />
              </div>
            </div>
          )}
        </div>

        {/* RECORDS TABLE */}
        {activeSection === "records" ? (
          <section className="velvet-card rounded-3xl overflow-hidden">
            {filteredRecords.length === 0 ? (
              <div className="py-16 text-center px-6">
                <p className="text-sm text-[#C8BEB2]">
                  No orders or VIP lounge table bookings match your current filters.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[920px]">
                  <thead>
                    <tr className="border-b border-[#D68838]/20 bg-[#110F0E]/60 text-[11px] uppercase tracking-wider text-[#C8BEB2]">
                      <th className="py-3.5 px-5">Code & Type</th>
                      <th className="py-3.5 px-4">Guest</th>
                      <th className="py-3.5 px-4">Selection & Details</th>
                      <th className="py-3.5 px-4">Schedule</th>
                      <th className="py-3.5 px-4">Total XAF</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-5 text-right">1-Click Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D68838]/10 text-sm">
                    {filteredRecords.map((rec) => {
                      const isUpdating = updatingId === `record:${rec.id}`;
                      const badgeCls =
                        STATUS_BADGES[rec.status] ?? STATUS_BADGES.pending;
                      return (
                        <tr
                          key={rec.id}
                          className="hover:bg-[#110F0E]/35 transition-colors align-top"
                        >
                          <td className="py-4 px-5 whitespace-nowrap">
                            <span className="font-mono font-bold text-[#D68838] block">
                              {rec.booking_code}
                            </span>
                            <span
                              className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                rec.record_kind === "table"
                                  ? "bg-[#9E2A2B]/30 text-[#F7F2EA]"
                                  : "bg-[#D68838]/20 text-[#E7A55B]"
                              }`}
                            >
                              {rec.record_kind === "table"
                                ? "VIP Table"
                                : "Grill Order"}
                            </span>
                          </td>

                          <td className="py-4 px-4">
                            <p className="font-semibold text-[#F7F2EA]">
                              {rec.customer_name}
                            </p>
                            <p className="text-xs text-[#C8BEB2] mt-0.5">
                              {rec.customer_phone}
                            </p>
                          </td>

                          <td className="py-4 px-4 max-w-xs">
                            <p className="font-medium text-[#F7F2EA]">
                              {rec.selection_title}
                            </p>
                            <p className="text-xs text-[#C8BEB2] mt-0.5">
                              {rec.record_kind === "table"
                                ? `${rec.quantity_or_guests ?? 1} guests`
                                : `${rec.quantity_or_guests ?? 1} item(s)`}
                              {rec.metadata &&
                              typeof rec.metadata.delivery_address === "string" &&
                              rec.metadata.delivery_address
                                ? ` · ${rec.metadata.delivery_address}`
                                : ""}
                            </p>
                            {rec.notes && (
                              <p className="text-xs text-[#E7A55B]/90 mt-1 italic">
                                &ldquo;{rec.notes}&rdquo;
                              </p>
                            )}
                          </td>

                          <td className="py-4 px-4 whitespace-nowrap text-xs text-[#C8BEB2]">
                            <p className="text-[#F7F2EA] font-medium">
                              {rec.scheduled_date || "—"}
                            </p>
                            <p className="mt-0.5">{rec.scheduled_time || "—"}</p>
                          </td>

                          <td className="py-4 px-4 whitespace-nowrap font-bold text-[#D68838]">
                            {formatXAF(Number(rec.total_xaf) || 0)}
                          </td>

                          <td className="py-4 px-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${badgeCls}`}
                            >
                              {rec.status.replace("_", " ")}
                            </span>
                          </td>

                          <td className="py-4 px-5 text-right">
                            <div className="inline-flex flex-wrap justify-end gap-1.5 max-w-[270px]">
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleStatusUpdate("record", rec.id, "confirmed")
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 text-[11px] font-semibold text-emerald-200 cursor-pointer disabled:opacity-50"
                              >
                                <Check className="w-3 h-3" />
                                Confirm
                              </button>
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleStatusUpdate("record", rec.id, "in_progress")
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 border border-amber-400/40 text-[11px] font-semibold text-amber-200 cursor-pointer disabled:opacity-50"
                              >
                                <Flame className="w-3 h-3" />
                                In Progress
                              </button>
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleStatusUpdate("record", rec.id, "completed")
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/30 border border-teal-400/40 text-[11px] font-semibold text-teal-200 cursor-pointer disabled:opacity-50"
                              >
                                <Sparkles className="w-3 h-3" />
                                Completed
                              </button>
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleStatusUpdate("record", rec.id, "delivered")
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#D68838]/15 hover:bg-[#D68838]/30 border border-[#D68838]/40 text-[11px] font-semibold text-[#E7A55B] cursor-pointer disabled:opacity-50"
                              >
                                <Truck className="w-3 h-3" />
                                Delivered
                              </button>
                              <button
                                type="button"
                                disabled={isUpdating}
                                onClick={() =>
                                  handleStatusUpdate("record", rec.id, "cancelled")
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#9E2A2B]/25 hover:bg-[#9E2A2B]/45 border border-[#9E2A2B]/70 text-[11px] font-semibold text-red-200 cursor-pointer disabled:opacity-50"
                              >
                                <X className="w-3 h-3" />
                                Cancel
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : (
          /* INQUIRIES INBOX */
          <section className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="velvet-card rounded-3xl py-16 text-center px-6">
                <p className="text-sm text-[#C8BEB2]">
                  No private event inquiries received yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {inquiries.map((inq) => {
                  const isUpdating = updatingId === `inquiry:${inq.id}`;
                  const badgeCls =
                    STATUS_BADGES[inq.status] ?? STATUS_BADGES.new;
                  return (
                    <article
                      key={inq.id}
                      className="velvet-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-lg font-semibold text-[#F7F2EA]">
                              {inq.subject || "Private Event Inquiry"}
                            </h3>
                            <p className="text-xs text-[#D68838] font-semibold mt-0.5">
                              {inq.customer_name} · {inq.customer_phone}
                            </p>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border shrink-0 ${badgeCls}`}
                          >
                            {inq.status}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-[#C8BEB2] leading-relaxed">
                          {inq.message}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#D68838]/15 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusUpdate("inquiry", inq.id, "contacted")
                            }
                            className="px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/30 border border-sky-400/40 text-xs font-semibold text-sky-200 cursor-pointer disabled:opacity-50"
                          >
                            Mark Contacted
                          </button>
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusUpdate("inquiry", inq.id, "resolved")
                            }
                            className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-semibold text-emerald-200 cursor-pointer disabled:opacity-50"
                          >
                            Resolve
                          </button>
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() =>
                              handleStatusUpdate("inquiry", inq.id, "archived")
                            }
                            className="px-3 py-1.5 rounded-lg bg-zinc-500/15 hover:bg-zinc-500/30 border border-zinc-500/40 text-xs font-semibold text-zinc-300 cursor-pointer disabled:opacity-50"
                          >
                            Archive
                          </button>
                        </div>

                        <a
                          href={buildWhatsAppUrl(
                            `Hello ${inq.customer_name}, this is ${BUSINESS_INFO.name} following up on your inquiry: ${inq.subject || "Private Event"}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-xs font-semibold text-[#F7F2EA]"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          Reply
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
