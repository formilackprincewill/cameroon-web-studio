"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  Banknote,
  BedDouble,
  CalendarClock,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  MailCheck,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { formatXaf, HOTEL_INFO } from "@/lib/rooms";
import type {
  AdminDashboardResponse,
  AdminDashboardStats,
  BookingStatus,
  BusinessInquiryRecord,
  HotelBookingRecord,
  InquiryStatus,
} from "@/lib/types";

const BOOKING_STATUS_BADGE: Record<BookingStatus, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  checked_in: "bg-sky-100 text-sky-900 border-sky-300",
  completed: "bg-stone-200 text-stone-800 border-stone-300",
  cancelled: "bg-red-100 text-red-900 border-red-300",
};

const INQUIRY_STATUS_BADGE: Record<InquiryStatus, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-300",
  replied: "bg-emerald-100 text-emerald-900 border-emerald-300",
  archived: "bg-stone-200 text-stone-700 border-stone-300",
};

function sanitizePhoneForWhatsApp(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  return digits.startsWith("237") ? digits : `237${digits}`;
}

export function AdminPortal() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<HotelBookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiryRecord[]>([]);
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current));
    }, 4000);
  }

  async function fetchDashboard(pinToUse: string, isRefresh = false) {
    if (!isRefresh) setAuthError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = (await res.json()) as AdminDashboardResponse;
      if (!res.ok || !data.authorized) {
        const msg = data.error ?? "Invalid Front-Desk PIN.";
        if (isRefresh) {
          showToast("error", msg);
        } else {
          setAuthError(msg);
        }
        return;
      }

      setActivePin(pinToUse);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setStats(data.stats ?? null);
      if (isRefresh) {
        showToast("success", "Front-desk data refreshed.");
      }
    } catch {
      const msg = "Unable to connect to the Front-Desk API right now.";
      if (isRefresh) {
        showToast("error", msg);
      } else {
        setAuthError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    void fetchDashboard(pinInput.trim(), false);
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string | undefined,
    newStatus: BookingStatus | InquiryStatus
  ) {
    if (!activePin || !id) return;
    setUpdatingId(`${recordType}-${id}-${newStatus}`);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        showToast("error", data.error ?? "Failed to update status.");
        return;
      }

      showToast(
        "success",
        `${recordType === "booking" ? "Reservation" : "Inquiry"} marked as ${newStatus.replace("_", " ")}.`
      );
      await fetchDashboard(activePin, true);
    } catch {
      showToast("error", "Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLockPortal() {
    setActivePin(null);
    setPinInput("");
    setBookings([]);
    setInquiries([]);
    setStats(null);
    setAuthError(null);
  }

  const computedKpis = useMemo(() => {
    const activeRevenue = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + Number(b.total_xaf || 0), 0);

    const pendingCount = bookings.filter((b) => b.status === "pending").length;
    const confirmedOrInCount = bookings.filter(
      (b) => b.status === "confirmed" || b.status === "checked_in"
    ).length;

    return {
      revenueXaf: stats?.total_revenue_xaf ?? activeRevenue,
      pendingCount: stats?.pending_count ?? pendingCount,
      confirmedOrInCount,
      totalInquiries: stats?.total_inquiries ?? inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === "new").length,
    };
  }, [bookings, inquiries, stats]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.booking_code.toLowerCase().includes(q) ||
        b.guest_name.toLowerCase().includes(q) ||
        (b.guest_phone ?? "").toLowerCase().includes(q) ||
        b.room_type.toLowerCase().includes(q)
      );
    });
  }, [bookings, statusFilter, searchQuery]);

  // PIN Authentication Gate
  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-obsidian px-4 py-10 text-alabaster">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-alabaster/70 transition-colors hover:text-gold-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to {HOTEL_INFO.name}
          </Link>
        </div>

        <div className="mx-auto my-10 w-full max-w-md rounded-sm border border-gold/30 bg-obsidian-soft p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-obsidian text-gold-light">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                {HOTEL_INFO.name} · Kumba
              </p>
              <h1 className="font-display text-2xl font-semibold text-alabaster">
                Front-Desk Management Portal
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-alabaster/70">
            Authorized hotel reception &amp; management staff only. Enter your
            Front-Desk PIN to manage reservations, check-ins, and guest
            inquiries.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2 rounded-sm border border-red-400/40 bg-red-950/60 px-3.5 py-3 text-sm text-red-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-alabaster/75"
              >
                <KeyRound className="h-3.5 w-3.5 text-gold-light" />
                Front-Desk PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 4-digit PIN"
                className="w-full rounded-sm border border-alabaster/20 bg-obsidian px-4 py-3 font-mono text-base tracking-[0.3em] text-alabaster placeholder:font-sans placeholder:tracking-normal placeholder:text-alabaster/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            <button
              type="submit"
              disabled={loading || pinInput.trim().length < 3}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-gold-light disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Unlock Front Desk
                </>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-sm border border-alabaster/10 bg-obsidian/70 px-4 py-3 text-center text-xs text-alabaster/65">
            Demo Front-Desk PIN:{" "}
            <span className="font-mono font-semibold text-gold-light">
              2370
            </span>
          </div>
        </div>

        <p className="text-center text-xs text-alabaster/45">
          {HOTEL_INFO.name} · {HOTEL_INFO.landmark}, {HOTEL_INFO.city}
        </p>
      </div>
    );
  }

  // Authenticated Management Dashboard
  return (
    <div className="min-h-screen bg-alabaster text-obsidian">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-obsidian/15 bg-obsidian text-alabaster">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-gold/50 bg-obsidian-soft text-gold-light">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                {HOTEL_INFO.name} · Front Desk
              </h1>
              <p className="text-[11px] text-alabaster/65">
                Live Reservations &amp; Guest Inquiries Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-alabaster/20 px-3 py-2 text-xs font-medium text-alabaster/85 transition-colors hover:border-gold hover:text-gold-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Hotel Site
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin, true)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold/40 bg-obsidian-soft px-3 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLockPortal}
              className="inline-flex items-center gap-1.5 rounded-sm bg-red-900/60 px-3 py-2 text-xs font-semibold text-red-100 transition-colors hover:bg-red-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Feedback Toast */}
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2.5 rounded-sm border px-4 py-3 text-sm font-medium ${
              toast.type === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-red-300 bg-red-50 text-red-900"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
            )}
            <span>{toast.text}</span>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-gold/35 bg-forest p-5 text-alabaster shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                Projected Room Revenue
              </span>
              <Banknote className="h-5 w-5 text-gold-light" />
            </div>
            <p className="mt-3 font-display text-2xl font-bold">
              {formatXaf(computedKpis.revenueXaf)}
            </p>
            <p className="mt-1 text-xs text-alabaster/70">
              Across {bookings.length} total reservation
              {bookings.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="rounded-sm border border-obsidian/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian/60">
                Pending Reservations
              </span>
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-obsidian">
              {computedKpis.pendingCount}
            </p>
            <p className="mt-1 text-xs text-obsidian/60">
              Awaiting front-desk confirmation
            </p>
          </div>

          <div className="rounded-sm border border-obsidian/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian/60">
                Confirmed / Checked-In
              </span>
              <BedDouble className="h-5 w-5 text-forest" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-obsidian">
              {computedKpis.confirmedOrInCount}
            </p>
            <p className="mt-1 text-xs text-obsidian/60">
              Active upcoming &amp; in-house guests
            </p>
          </div>

          <div className="rounded-sm border border-obsidian/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-obsidian/60">
                Guest Inquiries
              </span>
              <Inbox className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-obsidian">
              {computedKpis.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-obsidian/60">
              {computedKpis.newInquiries} unread / new message
              {computedKpis.newInquiries === 1 ? "" : "s"}
            </p>
          </div>
        </section>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-obsidian/15 pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                activeTab === "bookings"
                  ? "bg-obsidian text-alabaster"
                  : "bg-parchment text-obsidian/75 hover:text-obsidian"
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5 text-gold-light" />
              Reservations ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                activeTab === "inquiries"
                  ? "bg-obsidian text-alabaster"
                  : "bg-parchment text-obsidian/75 hover:text-obsidian"
              }`}
            >
              <Inbox className="h-3.5 w-3.5 text-gold-light" />
              Inquiries Inbox ({inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-obsidian/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, guest, room..."
                  className="rounded-sm border border-obsidian/20 bg-white py-1.5 pl-8 pr-3 text-xs text-obsidian focus:border-gold focus:outline-none"
                />
              </div>
              <select
                aria-label="Filter reservations by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm border border-obsidian/20 bg-white px-3 py-1.5 text-xs font-medium text-obsidian focus:border-gold focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Reservations Table */}
        {activeTab === "bookings" && (
          <section className="mt-6 overflow-hidden rounded-sm border border-obsidian/10 bg-white shadow-sm">
            {filteredBookings.length === 0 ? (
              <div className="p-10 text-center text-sm text-obsidian/65">
                No reservations match the current filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-obsidian/10 text-left text-sm">
                  <thead className="bg-parchment/80 text-[11px] font-bold uppercase tracking-wider text-obsidian/70">
                    <tr>
                      <th className="px-4 py-3.5">Code &amp; Status</th>
                      <th className="px-4 py-3.5">Guest</th>
                      <th className="px-4 py-3.5">Room &amp; Dates</th>
                      <th className="px-4 py-3.5">Tariff</th>
                      <th className="px-4 py-3.5 text-right">
                        Front-Desk Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-obsidian/10">
                    {filteredBookings.map((b) => {
                      const waNum = sanitizePhoneForWhatsApp(b.guest_phone);
                      return (
                        <tr
                          key={b.id ?? b.booking_code}
                          className="hover:bg-alabaster/70"
                        >
                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <p className="font-mono text-xs font-bold text-obsidian">
                              {b.booking_code}
                            </p>
                            <span
                              className={`mt-1.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                                BOOKING_STATUS_BADGE[b.status] ??
                                BOOKING_STATUS_BADGE.pending
                              }`}
                            >
                              {b.status.replace("_", " ")}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <p className="font-semibold text-obsidian">
                              {b.guest_name}
                            </p>
                            {b.guest_phone && (
                              <div className="mt-1 flex items-center gap-2 text-xs text-obsidian/70">
                                <span>{b.guest_phone}</span>
                                {waNum && (
                                  <a
                                    href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                                      `Hello ${b.guest_name}, this is Mac Penny Hotel Kumba regarding reservation ${b.booking_code}.`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Message guest on WhatsApp"
                                    className="inline-flex items-center gap-1 text-forest hover:underline"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    WA
                                  </a>
                                )}
                              </div>
                            )}
                            {b.guest_email && (
                              <p className="text-xs text-obsidian/55">
                                {b.guest_email}
                              </p>
                            )}
                            {b.special_requests && (
                              <p className="mt-1.5 max-w-xs rounded-sm bg-parchment px-2 py-1 text-xs italic text-obsidian/75">
                                &ldquo;{b.special_requests}&rdquo;
                              </p>
                            )}
                          </td>

                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <p className="font-medium text-obsidian">
                              {b.room_type}
                            </p>
                            <p className="mt-0.5 text-xs text-obsidian/70">
                              {b.check_in} → {b.check_out}
                            </p>
                            <p className="text-xs text-obsidian/55">
                              {b.nights} night{b.nights > 1 ? "s" : ""} ·{" "}
                              {b.guests} guest{b.guests > 1 ? "s" : ""}
                            </p>
                          </td>

                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <p className="font-display text-base font-bold text-forest">
                              {formatXaf(b.total_xaf)}
                            </p>
                            {b.nightly_rate_xaf && (
                              <p className="text-xs text-obsidian/55">
                                {formatXaf(b.nightly_rate_xaf)}/nt
                              </p>
                            )}
                          </td>

                          <td className="px-4 py-4 text-right align-top">
                            <div className="flex flex-wrap justify-end gap-1.5">
                              {b.status !== "confirmed" &&
                                b.status !== "checked_in" &&
                                b.status !== "completed" && (
                                  <button
                                    type="button"
                                    disabled={
                                      updatingId ===
                                      `booking-${b.id}-confirmed`
                                    }
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        b.id,
                                        "confirmed"
                                      )
                                    }
                                    className="rounded-sm bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50"
                                  >
                                    Confirm
                                  </button>
                                )}
                              {b.status !== "checked_in" &&
                                b.status !== "completed" &&
                                b.status !== "cancelled" && (
                                  <button
                                    type="button"
                                    disabled={
                                      updatingId ===
                                      `booking-${b.id}-checked_in`
                                    }
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        b.id,
                                        "checked_in"
                                      )
                                    }
                                    className="rounded-sm bg-sky-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-sky-800 disabled:opacity-50"
                                  >
                                    Check In
                                  </button>
                                )}
                              {b.status !== "completed" &&
                                b.status !== "cancelled" && (
                                  <button
                                    type="button"
                                    disabled={
                                      updatingId ===
                                      `booking-${b.id}-completed`
                                    }
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        b.id,
                                        "completed"
                                      )
                                    }
                                    className="rounded-sm border border-obsidian/25 bg-parchment px-2.5 py-1.5 text-[11px] font-semibold text-obsidian transition-colors hover:bg-obsidian hover:text-alabaster disabled:opacity-50"
                                  >
                                    Complete
                                  </button>
                                )}
                              {b.status !== "cancelled" &&
                                b.status !== "completed" && (
                                  <button
                                    type="button"
                                    disabled={
                                      updatingId ===
                                      `booking-${b.id}-cancelled`
                                    }
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        b.id,
                                        "cancelled"
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-sm border border-red-300 bg-red-50 px-2.5 py-1.5 text-[11px] font-semibold text-red-800 transition-colors hover:bg-red-700 hover:text-white disabled:opacity-50"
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
          </section>
        )}

        {/* Inquiries Inbox */}
        {activeTab === "inquiries" && (
          <section className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-sm border border-obsidian/10 bg-white p-10 text-center text-sm text-obsidian/65">
                No guest or corporate inquiries yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="rounded-sm border border-obsidian/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                            INQUIRY_STATUS_BADGE[inq.status] ??
                            INQUIRY_STATUS_BADGE.new
                          }`}
                        >
                          {inq.status}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-obsidian">
                          {inq.subject}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-obsidian/65">
                        From{" "}
                        <strong className="font-semibold text-obsidian">
                          {inq.sender_name}
                        </strong>{" "}
                        · {inq.sender_phone}
                        {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {inq.status !== "replied" && (
                        <button
                          type="button"
                          disabled={
                            updatingId === `inquiry-${inq.id}-replied`
                          }
                          onClick={() =>
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id,
                              "replied"
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-sm bg-forest px-3 py-1.5 text-xs font-semibold text-alabaster transition-colors hover:bg-forest-light disabled:opacity-50"
                        >
                          <MailCheck className="h-3.5 w-3.5 text-gold-light" />
                          Mark Replied
                        </button>
                      )}
                      {inq.status !== "archived" && (
                        <button
                          type="button"
                          disabled={
                            updatingId === `inquiry-${inq.id}-archived`
                          }
                          onClick={() =>
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id,
                              "archived"
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-sm border border-obsidian/20 bg-parchment px-3 py-1.5 text-xs font-semibold text-obsidian transition-colors hover:bg-obsidian hover:text-alabaster disabled:opacity-50"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          Archive
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 rounded-sm bg-alabaster px-4 py-3 text-sm leading-relaxed text-obsidian/85">
                    {inq.message}
                  </p>
                </article>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}
