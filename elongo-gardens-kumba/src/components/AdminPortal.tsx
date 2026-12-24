"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { BUSINESS_PROFILE, buildWhatsAppUrl, formatXaf } from "@/lib/catalog";
import type { BusinessInquiryRow, StudioRecordRow } from "@/lib/validation";

type KindFilter = "all" | "room" | "wedding";

const RECORD_STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald/12 text-emerald border-emerald/25",
  checked_in: "bg-lagoon-soft text-lagoon border-lagoon/30",
  completed: "bg-emerald text-ivory border-emerald",
  cancelled: "bg-red-100 text-red-900 border-red-300",
};

const INQUIRY_STATUS_STYLES: Record<string, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-300",
  contacted: "bg-lagoon-soft text-lagoon border-lagoon/30",
  resolved: "bg-emerald/15 text-emerald border-emerald/25",
  archived: "bg-stone-200 text-stone-700 border-stone-300",
};

function readField(
  obj: Record<string, unknown>,
  keys: string[],
  fallback = ""
): string {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === "string" && val.trim().length > 0) return val;
  }
  return fallback;
}

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [records, setRecords] = useState<StudioRecordRow[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiryRow[]>([]);
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  async function loadDashboard(targetPin: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setAuthError(null);
    setActionError(null);

    try {
      const response = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setAuthError(data.error || "Unable to unlock the Resort Admin Portal.");
        if (!isRefresh) {
          setAuthenticatedPin(null);
        }
        return;
      }

      setRecords(Array.isArray(data.records) ? data.records : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setAuthenticatedPin(targetPin);
    } catch {
      setAuthError("Network error while connecting to the Resort Admin Portal.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) {
      setAuthError("Please enter the Resort Admin PIN.");
      return;
    }
    await loadDashboard(pin.trim(), false);
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!authenticatedPin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setActionError(null);

    try {
      const response = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setActionError(data.error || "Could not update status.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, status: nextStatus } : row
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, status: nextStatus } : row
          )
        );
      }
    } catch {
      setActionError("Network error while saving status update.");
    } finally {
      setUpdatingKey(null);
    }
  }

  function handleSignOut() {
    setAuthenticatedPin(null);
    setPin("");
    setRecords([]);
    setInquiries([]);
    setActionError(null);
  }

  const kpis = useMemo(() => {
    const totalBookings = records.length;
    const roomCount = records.filter((r) => r.record_kind === "room").length;
    const weddingCount = records.filter(
      (r) => r.record_kind === "wedding"
    ).length;
    const pendingCount = records.filter(
      (r) => (r.status || "").toLowerCase() === "pending"
    ).length;
    const activeRevenueXaf = records
      .filter((r) => (r.status || "").toLowerCase() !== "cancelled")
      .reduce((sum, r) => sum + Number(r.total_xaf || 0), 0);
    const openInquiries = inquiries.filter(
      (i) => (i.status || "new").toLowerCase() === "new"
    ).length;

    return {
      totalBookings,
      roomCount,
      weddingCount,
      pendingCount,
      activeRevenueXaf,
      openInquiries,
      totalInquiries: inquiries.length,
    };
  }, [records, inquiries]);

  const filteredRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return records.filter((row) => {
      if (kindFilter !== "all" && row.record_kind !== kindFilter) return false;
      if (
        statusFilter !== "all" &&
        (row.status || "").toLowerCase() !== statusFilter
      ) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        row.booking_code,
        row.customer_name,
        row.customer_phone,
        row.selection_title,
        row.scheduled_date,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [records, kindFilter, statusFilter, searchQuery]);

  if (!authenticatedPin) {
    return (
      <div className="min-h-screen bg-emerald-deep text-ivory flex flex-col justify-between relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 botanical-pattern opacity-35" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />

        <header className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/80 hover:text-gold-soft transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Elongo Gardens
          </Link>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
            Alaska Street · Kumba
          </span>
        </header>

        <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md rounded-3xl bg-ivory text-charcoal p-8 sm:p-10 shadow-2xl border border-gold/30">
            <div className="h-14 w-14 rounded-2xl bg-emerald text-gold-soft flex items-center justify-center shadow-md">
              <ShieldCheck className="h-7 w-7" />
            </div>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-lagoon">
              Owner &amp; Events Management
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-emerald">
              Elongo Gardens Admin Portal
            </h1>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Manage live suite bookings, grand wedding &amp; seminar hall
              reservations, and guest event inquiries.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold text-emerald mb-1.5"
                >
                  Resort Admin PIN
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-lagoon" />
                  <input
                    id="admin-pin"
                    type="password"
                    inputMode="numeric"
                    autoComplete="current-password"
                    required
                    placeholder="Enter 4-digit PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full rounded-xl border border-emerald/20 bg-white pl-10 pr-4 py-3.5 text-sm font-mono tracking-[0.25em] text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                  />
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-800"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald hover:bg-emerald-light disabled:opacity-60 text-ivory px-5 py-3.5 text-sm font-semibold transition shadow-lg cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying PIN...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 text-gold-soft" />
                    Unlock Resort Dashboard
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 rounded-2xl bg-ivory-deep border border-emerald/12 px-4 py-3 flex items-center justify-between gap-3 text-xs">
              <span className="text-muted">
                Demo PIN:{" "}
                <strong className="font-mono text-emerald">2370</strong>
              </span>
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-semibold text-lagoon hover:text-emerald underline underline-offset-2 cursor-pointer"
              >
                Use Demo PIN
              </button>
            </div>
          </div>
        </main>

        <footer className="relative z-10 py-6 text-center text-xs text-ivory/55">
          {BUSINESS_PROFILE.name} · Secure Supabase RPC Portal
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Admin Topbar */}
      <header className="sticky top-0 z-40 bg-emerald text-ivory border-b border-gold/25 shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-deep border border-gold/40 text-gold-soft flex items-center justify-center font-serif text-lg font-bold">
              EG
            </div>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-semibold text-white leading-none">
                Resort &amp; Events Portal
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft mt-1">
                Elongo Gardens · Live Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Website</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold hover:bg-gold-soft text-emerald-deep px-3.5 py-2 text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {actionError && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-800 flex items-center justify-between gap-4"
          >
            <span>{actionError}</span>
            <button
              type="button"
              onClick={() => setActionError(null)}
              className="text-xs font-bold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 4 KPI Cards */}
        <section aria-label="Resort KPIs" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="ivory-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Total Bookings
              </p>
              <CalendarDays className="h-5 w-5 text-lagoon" />
            </div>
            <p className="mt-3 font-serif text-4xl font-bold text-emerald tabular-nums">
              {kpis.totalBookings}
            </p>
            <p className="mt-1 text-xs text-muted">
              {kpis.roomCount} resort stays · {kpis.weddingCount} events
            </p>
          </div>

          <div className="ivory-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Pending Approval
              </p>
              <Clock3 className="h-5 w-5 text-gold" />
            </div>
            <p className="mt-3 font-serif text-4xl font-bold text-emerald tabular-nums">
              {kpis.pendingCount}
            </p>
            <p className="mt-1 text-xs text-muted">
              Awaiting front desk confirmation
            </p>
          </div>

          <div className="ivory-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Active Pipeline (XAF)
              </p>
              <TrendingUp className="h-5 w-5 text-lagoon" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-emerald tabular-nums">
              {formatXaf(kpis.activeRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-muted">
              Excludes cancelled bookings
            </p>
          </div>

          <div className="ivory-card rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                Guest Inquiries
              </p>
              <Inbox className="h-5 w-5 text-gold" />
            </div>
            <p className="mt-3 font-serif text-4xl font-bold text-emerald tabular-nums">
              {kpis.openInquiries}
              <span className="text-lg font-sans font-normal text-muted ml-1.5">
                / {kpis.totalInquiries}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted">
              New event quotes &amp; questions
            </p>
          </div>
        </section>

        {/* Reservations Management Table */}
        <section className="ivory-card rounded-3xl overflow-hidden">
          <div className="p-6 sm:p-7 border-b border-emerald/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald">
                Reservations &amp; Event Hall Schedule
              </h2>
              <p className="text-xs text-muted mt-1">
                Filter by Resort Stays or Weddings/Events and update guest
                status in one click.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Kind Filter Pills */}
              <div className="inline-flex rounded-xl bg-ivory-deep p-1 border border-emerald/10">
                {[
                  { id: "all" as const, label: "All", icon: null },
                  { id: "room" as const, label: "Stays (room)", icon: BedDouble },
                  { id: "wedding" as const, label: "Events (wedding)", icon: Sparkles },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = kindFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setKindFilter(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-emerald text-ivory shadow-sm"
                          : "text-emerald/80 hover:text-emerald"
                      }`}
                    >
                      {Icon && <Icon className="h-3.5 w-3.5" />}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-emerald/18 bg-white px-3 py-2 text-xs font-semibold text-emerald focus:outline-none focus:border-lagoon"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code or guest..."
                  className="rounded-xl border border-emerald/18 bg-white pl-8 pr-3 py-2 text-xs text-charcoal focus:outline-none focus:border-lagoon w-44 sm:w-52"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <div className="p-12 text-center text-sm text-muted">
                No reservations match your current filter.
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-ivory-deep/65 border-b border-emerald/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    <th className="py-3.5 px-5">Code &amp; Type</th>
                    <th className="py-3.5 px-5">Guest / Host</th>
                    <th className="py-3.5 px-5">Suite or Package</th>
                    <th className="py-3.5 px-5">Schedule</th>
                    <th className="py-3.5 px-5">Total (XAF)</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald/10 text-sm">
                  {filteredRecords.map((row) => {
                    const statusKey = (row.status || "pending").toLowerCase();
                    const rowUpdating = updatingKey === `record:${row.id}`;
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-ivory/70 transition-colors"
                      >
                        <td className="py-4 px-5 align-top">
                          <span className="font-mono text-xs font-bold text-emerald block">
                            {row.booking_code}
                          </span>
                          <span
                            className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                              row.record_kind === "wedding"
                                ? "bg-gold/18 text-emerald-deep"
                                : "bg-lagoon-soft text-lagoon"
                            }`}
                          >
                            {row.record_kind}
                          </span>
                        </td>

                        <td className="py-4 px-5 align-top">
                          <p className="font-semibold text-charcoal">
                            {row.customer_name}
                          </p>
                          {row.customer_phone && (
                            <p className="text-xs text-muted mt-0.5">
                              {row.customer_phone}
                            </p>
                          )}
                          {row.notes && (
                            <p className="text-[11px] text-muted/85 mt-1 max-w-[200px] line-clamp-2">
                              {row.notes}
                            </p>
                          )}
                        </td>

                        <td className="py-4 px-5 align-top max-w-[230px]">
                          <p className="font-medium text-emerald leading-snug">
                            {row.selection_title}
                          </p>
                          <p className="text-xs text-muted mt-1 inline-flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {row.quantity_or_guests} guest
                            {Number(row.quantity_or_guests) > 1 ? "s" : ""}
                          </p>
                        </td>

                        <td className="py-4 px-5 align-top text-xs text-charcoal tabular-nums">
                          <p className="font-semibold">{row.scheduled_date}</p>
                          {row.end_date && (
                            <p className="text-muted">to {row.end_date}</p>
                          )}
                          {row.scheduled_time && (
                            <p className="text-muted mt-0.5">
                              {row.scheduled_time}
                            </p>
                          )}
                        </td>

                        <td className="py-4 px-5 align-top font-serif text-lg font-bold text-emerald tabular-nums">
                          {formatXaf(Number(row.total_xaf || 0))}
                        </td>

                        <td className="py-4 px-5 align-top">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                              RECORD_STATUS_STYLES[statusKey] ||
                              RECORD_STATUS_STYLES.pending
                            }`}
                          >
                            {statusKey.replace("_", " ")}
                          </span>
                        </td>

                        <td className="py-4 px-5 align-top text-right">
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={rowUpdating || statusKey === "confirmed"}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  row.id,
                                  "confirmed"
                                )
                              }
                              className="rounded-lg bg-emerald/10 hover:bg-emerald hover:text-ivory disabled:opacity-40 text-emerald px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              disabled={rowUpdating || statusKey === "checked_in"}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  row.id,
                                  "checked_in"
                                )
                              }
                              className="rounded-lg bg-lagoon-soft hover:bg-lagoon hover:text-white disabled:opacity-40 text-lagoon px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
                            >
                              Check In
                            </button>
                            <button
                              type="button"
                              disabled={rowUpdating || statusKey === "completed"}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  row.id,
                                  "completed"
                                )
                              }
                              className="rounded-lg bg-emerald text-ivory hover:bg-emerald-light disabled:opacity-40 px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
                            >
                              Complete
                            </button>
                            <button
                              type="button"
                              disabled={rowUpdating || statusKey === "cancelled"}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  row.id,
                                  "cancelled"
                                )
                              }
                              className="rounded-lg bg-red-50 hover:bg-red-600 hover:text-white disabled:opacity-40 text-red-700 border border-red-200 px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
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
        <section className="ivory-card rounded-3xl overflow-hidden">
          <div className="p-6 sm:p-7 border-b border-emerald/10 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald">
                Event Quotes &amp; Concierge Inbox
              </h2>
              <p className="text-xs text-muted mt-1">
                Direct inquiries submitted from the Alaska Street Event Quote
                Form.
              </p>
            </div>
            <span className="rounded-full bg-ivory-deep border border-emerald/12 px-3.5 py-1.5 text-xs font-semibold text-emerald">
              {inquiries.length} Total
            </span>
          </div>

          {inquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted">
              No guest inquiries have been received yet.
            </div>
          ) : (
            <div className="divide-y divide-emerald/10">
              {inquiries.map((inq) => {
                const raw = inq as unknown as Record<string, unknown>;
                const guestName = readField(
                  raw,
                  ["customer_name", "full_name", "name"],
                  "Guest"
                );
                const guestPhone = readField(raw, [
                  "customer_phone",
                  "phone",
                ]);
                const guestEmail = readField(raw, [
                  "customer_email",
                  "email",
                ]);
                const subject = readField(
                  raw,
                  ["subject", "topic"],
                  "Event & Concierge Inquiry"
                );
                const statusKey = (inq.status || "new").toLowerCase();
                const inqUpdating = updatingKey === `inquiry:${inq.id}`;

                return (
                  <article
                    key={inq.id}
                    className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-5 hover:bg-ivory/60 transition"
                  >
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            INQUIRY_STATUS_STYLES[statusKey] ||
                            INQUIRY_STATUS_STYLES.new
                          }`}
                        >
                          {statusKey}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-emerald">
                          {subject}
                        </h3>
                      </div>

                      <p className="text-sm text-charcoal leading-relaxed">
                        {inq.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted pt-1">
                        <span className="font-semibold text-charcoal">
                          {guestName}
                        </span>
                        {guestPhone && <span>{guestPhone}</span>}
                        {guestEmail && <span>{guestEmail}</span>}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${guestName}, thank you for contacting Elongo Gardens Hotel & Resort regarding "${subject}".`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald/10 hover:bg-emerald hover:text-ivory text-emerald px-3 py-2 text-xs font-semibold transition"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        disabled={inqUpdating || statusKey === "contacted"}
                        onClick={() =>
                          void handleStatusUpdate(
                            "inquiry",
                            inq.id,
                            "contacted"
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-lagoon-soft hover:bg-lagoon hover:text-white disabled:opacity-40 text-lagoon px-3 py-2 text-xs font-semibold transition cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Contacted
                      </button>
                      <button
                        type="button"
                        disabled={inqUpdating || statusKey === "resolved"}
                        onClick={() =>
                          void handleStatusUpdate("inquiry", inq.id, "resolved")
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald hover:bg-emerald-light disabled:opacity-40 text-ivory px-3 py-2 text-xs font-semibold transition cursor-pointer"
                      >
                        Resolve
                      </button>
                      <button
                        type="button"
                        disabled={inqUpdating || statusKey === "archived"}
                        onClick={() =>
                          void handleStatusUpdate("inquiry", inq.id, "archived")
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald/20 hover:bg-stone-200 disabled:opacity-40 text-muted px-3 py-2 text-xs font-semibold transition cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Archive
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
