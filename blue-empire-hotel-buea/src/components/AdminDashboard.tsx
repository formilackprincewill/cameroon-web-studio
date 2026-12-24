"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BedDouble,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
  Wine,
} from "lucide-react";
import { HOTEL_INFO, formatXaf } from "@/lib/hotel-data";

interface AdminBooking {
  id: string;
  booking_code: string;
  booking_kind: string;
  guest_name: string;
  guest_phone: string;
  guest_email?: string | null;
  selection_name: string;
  unit_price_xaf?: number;
  check_in: string;
  check_out?: string | null;
  nights?: number;
  preferred_time?: string | null;
  guests: number;
  total_xaf: number;
  special_requests?: string | null;
  status: string;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: string;
  created_at?: string;
}

const BOOKING_STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  checked_in: "bg-teal/15 text-teal border-teal/35",
  completed: "bg-sapphire/10 text-sapphire border-sapphire/25",
  cancelled: "bg-red-100 text-red-900 border-red-300",
};

const INQUIRY_STATUS_BADGE: Record<string, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-300",
  read: "bg-blue-100 text-blue-900 border-blue-300",
  replied: "bg-emerald-100 text-emerald-900 border-emerald-300",
  resolved: "bg-sapphire/10 text-sapphire border-sapphire/25",
  archived: "bg-slate-100 text-slate-700 border-slate-300",
};

export function AdminDashboard() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [kindFilter, setKindFilter] = useState<"all" | "room" | "rooftop">(
    "all"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const fetchDashboard = useCallback(
    async (pin: string, isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setAuthError(null);
      setActionError(null);

      try {
        const res = await fetch("/api/admin/dashboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin }),
        });

        const data = await res.json();
        if (!res.ok || !data.ok) {
          setAuthError(data.error || "Invalid Manager PIN.");
          return false;
        }

        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
        setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
        setActivePin(pin);
        return true;
      } catch {
        setAuthError("Unable to reach management server. Please try again.");
        return false;
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  async function handlePinSubmit(e: FormEvent) {
    e.preventDefault();
    if (!pinInput.trim()) {
      setAuthError("Please enter your Manager PIN.");
      return;
    }
    await fetchDashboard(pinInput.trim(), false);
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin) return;
    const key = `${recordType}:${id}:${nextStatus}`;
    setUpdatingKey(key);
    setActionError(null);
    setActionMessage(null);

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

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setActionError(data.error || "Failed to update record status.");
        return;
      }

      setActionMessage(
        `Updated ${recordType} status to "${nextStatus.replace("_", " ")}".`
      );
      await fetchDashboard(activePin, true);
    } catch {
      setActionError("Network error while updating status.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const kpis = useMemo(() => {
    let projectedRevenue = 0;
    let pendingCount = 0;
    let activeConfirmedCount = 0;
    let roomCount = 0;
    let rooftopCount = 0;

    for (const b of bookings) {
      const st = (b.status || "").toLowerCase();
      if (st !== "cancelled") {
        projectedRevenue += Number(b.total_xaf) || 0;
      }
      if (st === "pending") pendingCount += 1;
      if (st === "confirmed" || st === "checked_in") activeConfirmedCount += 1;
      if ((b.booking_kind || "").toLowerCase() === "rooftop") {
        rooftopCount += 1;
      } else {
        roomCount += 1;
      }
    }

    const newInquiries = inquiries.filter(
      (i) => (i.status || "").toLowerCase() === "new"
    ).length;

    return {
      projectedRevenue,
      pendingCount,
      activeConfirmedCount,
      roomCount,
      rooftopCount,
      totalInquiries: inquiries.length,
      newInquiries,
    };
  }, [bookings, inquiries]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const kind = (b.booking_kind || "room").toLowerCase();
      const status = (b.status || "pending").toLowerCase();

      if (kindFilter !== "all" && kind !== kindFilter) return false;
      if (statusFilter !== "all" && status !== statusFilter) return false;
      if (q) {
        const haystack = [
          b.booking_code,
          b.guest_name,
          b.guest_phone,
          b.selection_name,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, kindFilter, statusFilter, searchQuery]);

  // PIN Lock Screen
  if (!activePin) {
    return (
      <div className="sapphire-editorial-bg flex min-h-screen flex-col items-center justify-center px-4 py-12 text-cream">
        <div className="w-full max-w-md overflow-hidden rounded-sm border border-gold/35 bg-sapphire-deep/90 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md">
          <div className="border-b border-cream/10 px-7 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/70 bg-sapphire text-gold">
                  <span className="font-display text-base font-semibold">
                    BE
                  </span>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Blue Empire Hotel
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Hotel &amp; Rooftop Manager Portal
                  </p>
                </div>
              </div>
              <ShieldCheck className="h-5 w-5 text-gold" />
            </div>
          </div>

          <form onSubmit={handlePinSubmit} className="p-7">
            <p className="text-xs leading-relaxed text-cream/75">
              Authorized front-desk and rooftop management portal for Blue
              Empire Hotel, Molyko, Buea. Enter your manager PIN to manage room
              stays, rooftop tables, and guest inquiries.
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-sm border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                <span>{authError}</span>
              </div>
            )}

            <div className="mt-5">
              <label
                htmlFor="manager-pin"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Manager PIN
              </label>
              <input
                id="manager-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                placeholder="Enter PIN"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="mt-2 w-full rounded-sm border border-cream/20 bg-sapphire/80 px-4 py-3 font-mono text-lg tracking-[0.35em] text-white placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-cream/35 focus:border-gold focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-sapphire-deep transition-colors hover:bg-gold-light disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying PIN...
                </>
              ) : (
                "Unlock Manager Dashboard"
              )}
            </button>

            <div className="mt-5 flex items-center justify-between rounded-sm border border-gold/25 bg-gold/10 px-3.5 py-2.5 text-xs">
              <span className="text-cream/80">
                Demo Manager PIN:{" "}
                <strong className="font-mono text-gold-light">
                  {HOTEL_INFO.demoPin}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setPinInput(HOTEL_INFO.demoPin)}
                className="font-semibold text-gold-light underline underline-offset-2 hover:text-white"
              >
                Auto-fill
              </button>
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-cream/65 hover:text-gold-light"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Blue Empire Hotel Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-sapphire">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-gold/25 bg-sapphire text-cream shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/70 bg-sapphire-deep text-gold">
              <span className="font-display text-base font-semibold">BE</span>
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-white sm:text-xl">
                Blue Empire Operations Portal
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Molyko, Buea · Rooms &amp; Rooftop Live Desk
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-sm border border-cream/25 px-3.5 py-2 text-xs font-medium text-cream transition-colors hover:border-gold hover:text-gold-light disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-cream/25 px-3.5 py-2 text-xs font-medium text-cream transition-colors hover:border-gold hover:text-gold-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
                setBookings([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-sapphire-deep hover:bg-gold-light"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Feedback Banners */}
        {actionMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            <span>{actionMessage}</span>
          </div>
        )}
        {actionError && (
          <div className="mb-6 flex items-center gap-2 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <span>{actionError}</span>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/60">
              <span>Projected XAF Revenue</span>
              <TrendingUp className="h-4 w-4 text-gold-dark" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-sapphire sm:text-3xl">
              {formatXaf(kpis.projectedRevenue)}
            </p>
            <p className="mt-1 text-xs text-sapphire/60">
              {kpis.roomCount} Room Stays · {kpis.rooftopCount} Rooftop Tables
            </p>
          </div>

          <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/60">
              <span>Pending Review</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-sapphire sm:text-3xl">
              {kpis.pendingCount}
            </p>
            <p className="mt-1 text-xs text-sapphire/60">
              Awaiting front-desk confirmation
            </p>
          </div>

          <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/60">
              <span>Confirmed / Checked-In</span>
              <CheckCircle2 className="h-4 w-4 text-teal" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-sapphire sm:text-3xl">
              {kpis.activeConfirmedCount}
            </p>
            <p className="mt-1 text-xs text-sapphire/60">
              Active upcoming &amp; in-house guests
            </p>
          </div>

          <div className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/60">
              <span>Guest Inquiries</span>
              <Inbox className="h-4 w-4 text-sapphire" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-sapphire sm:text-3xl">
              {kpis.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-sapphire/60">
              {kpis.newInquiries} unread / new inquiries
            </p>
          </div>
        </section>

        {/* Primary View Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-sapphire/10 pb-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === "bookings"
                  ? "bg-sapphire text-cream"
                  : "border border-sapphire/15 bg-white text-sapphire hover:bg-alabaster"
              }`}
            >
              <BedDouble className="h-4 w-4 text-gold" />
              Reservations ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === "inquiries"
                  ? "bg-sapphire text-cream"
                  : "border border-sapphire/15 bg-white text-sapphire hover:bg-alabaster"
              }`}
            >
              <Inbox className="h-4 w-4 text-gold" />
              Inquiries Inbox ({inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Kind Filter */}
              <div className="flex rounded-sm border border-sapphire/15 bg-white p-0.5 text-xs">
                {(
                  [
                    { value: "all", label: "All" },
                    { value: "room", label: "Room Stays" },
                    { value: "rooftop", label: "Rooftop Tables" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setKindFilter(item.value)}
                    className={`rounded-sm px-3 py-1.5 font-medium transition-colors ${
                      kindFilter === item.value
                        ? "bg-sapphire text-cream"
                        : "text-sapphire/70 hover:text-sapphire"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Status Filter */}
              <select
                aria-label="Filter by booking status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm border border-sapphire/15 bg-white px-3 py-2 text-xs font-medium text-sapphire focus:border-teal focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Search */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sapphire/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code or guest..."
                  className="w-48 rounded-sm border border-sapphire/15 bg-white py-2 pl-8 pr-3 text-xs text-sapphire placeholder:text-sapphire/45 focus:border-teal focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Reservations Table */}
        {activeTab === "bookings" ? (
          <div className="mt-6 overflow-hidden rounded-sm border border-sapphire/10 bg-white shadow-sm">
            {filteredBookings.length === 0 ? (
              <div className="px-6 py-14 text-center text-sm text-sapphire/65">
                No reservations match the selected filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-sapphire/10 text-left text-xs">
                  <thead className="bg-alabaster/80 text-[11px] font-semibold uppercase tracking-[0.14em] text-sapphire/70">
                    <tr>
                      <th className="px-4 py-3.5">Code &amp; Type</th>
                      <th className="px-4 py-3.5">Guest</th>
                      <th className="px-4 py-3.5">Selection &amp; Schedule</th>
                      <th className="px-4 py-3.5">Amount (XAF)</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sapphire/10">
                    {filteredBookings.map((b) => {
                      const isRooftop =
                        (b.booking_kind || "").toLowerCase() === "rooftop";
                      const st = (b.status || "pending").toLowerCase();
                      const badgeCls =
                        BOOKING_STATUS_BADGE[st] ??
                        BOOKING_STATUS_BADGE.pending;
                      const cleanPhone = (b.guest_phone || "").replace(
                        /[^\d+]/g,
                        ""
                      );

                      return (
                        <tr
                          key={b.id}
                          className="transition-colors hover:bg-cream/50"
                        >
                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <p className="font-mono text-xs font-bold text-sapphire">
                              {b.booking_code}
                            </p>
                            <span
                              className={`mt-1.5 inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                isRooftop
                                  ? "bg-gold/20 text-gold-dark"
                                  : "bg-teal/15 text-teal"
                              }`}
                            >
                              {isRooftop ? (
                                <>
                                  <Wine className="h-3 w-3" />
                                  Rooftop Table
                                </>
                              ) : (
                                <>
                                  <BedDouble className="h-3 w-3" />
                                  Room Stay
                                </>
                              )}
                            </span>
                          </td>

                          <td className="px-4 py-4 align-top">
                            <p className="font-semibold text-sapphire">
                              {b.guest_name}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-sapphire/70">
                              <a
                                href={`tel:${cleanPhone}`}
                                className="inline-flex items-center gap-1 hover:text-teal"
                              >
                                <Phone className="h-3 w-3" />
                                {b.guest_phone}
                              </a>
                              <a
                                href={`https://wa.me/${cleanPhone.replace(/^\+/, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                              >
                                <MessageCircle className="h-3 w-3" />
                                WhatsApp
                              </a>
                            </div>
                            {b.special_requests && (
                              <p className="mt-1.5 max-w-xs rounded-sm bg-alabaster/70 px-2 py-1 text-[11px] italic text-sapphire/75">
                                &ldquo;{b.special_requests}&rdquo;
                              </p>
                            )}
                          </td>

                          <td className="px-4 py-4 align-top">
                            <p className="font-semibold text-sapphire">
                              {b.selection_name}
                            </p>
                            <p className="mt-1 text-[11px] text-sapphire/75">
                              {isRooftop
                                ? `${b.check_in} · ${b.preferred_time || "Evening"}`
                                : `${b.check_in} → ${b.check_out || "—"} (${b.nights ?? 1}n)`}
                            </p>
                            <p className="mt-0.5 text-[11px] text-sapphire/60">
                              {b.guests} {b.guests === 1 ? "Guest" : "Guests"}
                            </p>
                          </td>

                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <p className="font-semibold text-sapphire">
                              {Number(b.total_xaf) === 0
                                ? "0 XAF"
                                : formatXaf(Number(b.total_xaf) || 0)}
                            </p>
                            {isRooftop && (
                              <p className="text-[10px] text-sapphire/55">
                                {Number(b.total_xaf) === 0
                                  ? "Min spend at venue"
                                  : "Table credit"}
                              </p>
                            )}
                          </td>

                          <td className="whitespace-nowrap px-4 py-4 align-top">
                            <span
                              className={`inline-block rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${badgeCls}`}
                            >
                              {st.replace("_", " ")}
                            </span>
                          </td>

                          <td className="px-4 py-4 text-right align-top">
                            <div className="flex flex-wrap justify-end gap-1.5">
                              {(
                                [
                                  {
                                    status: "confirmed",
                                    label: "Confirm",
                                    cls: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
                                  },
                                  {
                                    status: "checked_in",
                                    label: "Check In",
                                    cls: "border-teal/40 bg-teal/10 text-teal hover:bg-teal/20",
                                  },
                                  {
                                    status: "completed",
                                    label: "Complete",
                                    cls: "border-sapphire/25 bg-alabaster text-sapphire hover:bg-sapphire/10",
                                  },
                                  {
                                    status: "cancelled",
                                    label: "Cancel",
                                    cls: "border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
                                  },
                                ] as const
                              ).map((btn) => {
                                const busy =
                                  updatingKey ===
                                  `booking:${b.id}:${btn.status}`;
                                const isCurrent = st === btn.status;
                                return (
                                  <button
                                    key={btn.status}
                                    type="button"
                                    disabled={isCurrent || Boolean(updatingKey)}
                                    onClick={() =>
                                      handleStatusUpdate(
                                        "booking",
                                        b.id,
                                        btn.status
                                      )
                                    }
                                    className={`rounded-sm border px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${btn.cls}`}
                                  >
                                    {busy ? "..." : btn.label}
                                  </button>
                                );
                              })}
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
        ) : (
          /* Inquiries Inbox */
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-sm border border-sapphire/10 bg-white px-6 py-14 text-center text-sm text-sapphire/65">
                No guest inquiries yet.
              </div>
            ) : (
              inquiries.map((inq) => {
                const st = (inq.status || "new").toLowerCase();
                const badgeCls =
                  INQUIRY_STATUS_BADGE[st] ?? INQUIRY_STATUS_BADGE.new;
                return (
                  <div
                    key={inq.id}
                    className="rounded-sm border border-sapphire/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-lg font-semibold text-sapphire">
                            {inq.subject}
                          </h3>
                          <span
                            className={`rounded-sm border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${badgeCls}`}
                          >
                            {st}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-sapphire/70">
                          From{" "}
                          <strong className="font-semibold text-sapphire">
                            {inq.sender_name}
                          </strong>{" "}
                          · {inq.sender_phone}
                          {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {(
                          [
                            { status: "replied", label: "Mark Replied" },
                            { status: "resolved", label: "Resolve" },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.status}
                            type="button"
                            disabled={
                              st === btn.status || Boolean(updatingKey)
                            }
                            onClick={() =>
                              handleStatusUpdate("inquiry", inq.id, btn.status)
                            }
                            className="rounded-sm border border-sapphire/20 bg-alabaster px-3 py-1.5 text-[11px] font-semibold text-sapphire transition-colors hover:bg-sapphire hover:text-cream disabled:opacity-45"
                          >
                            {updatingKey === `inquiry:${inq.id}:${btn.status}`
                              ? "..."
                              : btn.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 rounded-sm bg-cream/70 p-4 text-sm leading-relaxed text-sapphire/85">
                      {inq.message}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}
