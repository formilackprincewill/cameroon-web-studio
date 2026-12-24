"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  RefreshCw,
  CalendarCheck,
  Clock,
  CheckCircle2,
  Banknote,
  Mail,
  Phone,
  LogOut,
  AlertCircle,
  Loader2,
  Inbox,
} from "lucide-react";
import { HOTEL_PROFILE, formatXaf } from "@/lib/hotel-data";

interface AdminBooking {
  id: string;
  booking_code: string;
  record_kind: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  selection_title: string;
  scheduled_date: string;
  scheduled_time?: string | null;
  end_date?: string | null;
  quantity_or_guests: number;
  total_xaf: number;
  status: string;
  notes?: string | null;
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

interface DashboardPayload {
  records?: AdminBooking[];
  bookings?: AdminBooking[];
  inquiries?: AdminInquiry[];
}

const STATUS_BADGES: Record<string, string> = {
  pending: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  confirmed: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  checked_in: "border-sky-400/40 bg-sky-400/15 text-sky-200",
  completed: "border-[#C59A45]/50 bg-[#C59A45]/20 text-[#DEC07D]",
  cancelled: "border-rose-500/40 bg-rose-500/15 text-rose-300",
};

export function AdminPortal() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid PIN. Access denied.");
        return;
      }

      const payload = (data.dashboard ?? {}) as DashboardPayload;
      const list = Array.isArray(payload.records)
        ? payload.records
        : Array.isArray(payload.bookings)
          ? payload.bookings
          : [];
      const inqList = Array.isArray(payload.inquiries) ? payload.inquiries : [];

      setBookings(list);
      setInquiries(inqList);
      setActivePin(targetPin);
    } catch {
      setError("Could not connect to Hotel Management Portal.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    void loadDashboard(pin.trim());
  }

  async function handleStatusChange(
    recordId: string,
    newStatus: "confirmed" | "checked_in" | "completed" | "cancelled"
  ) {
    if (!activePin) return;
    setUpdatingId(recordId);
    setError(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_id: recordId,
          status: newStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update booking status.");
        return;
      }

      setBookings((prev) =>
        prev.map((item) =>
          item.id === recordId ? { ...item, status: newStatus } : item
        )
      );
    } catch {
      setError("Network error while updating booking status.");
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredBookings =
    statusFilter === "all"
      ? bookings
      : bookings.filter((b) => b.status.toLowerCase() === statusFilter);

  const totalBookings = bookings.length;
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const activeCount = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in"
  ).length;
  const projectedRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + (Number(b.total_xaf) || 0), 0);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#121417] px-4 py-12 text-[#F9F7F3]">
        <div className="w-full max-w-md rounded-sm border border-[#C59A45]/35 bg-[#191D22] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C59A45]/60 text-[#C59A45]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/60 hover:text-[#DEC07D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Hotel
            </Link>
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C59A45]">
            Charvic Luxury Hotel · Kumba
          </p>
          <h1 className="font-editorial mt-1 text-3xl font-semibold text-white">
            Hotel Management Portal
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-white/65">
            Enter your front-desk management PIN to review room stays, wedding &amp;
            conference bookings, and guest concierge inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
                <Lock className="h-3.5 w-3.5 text-[#C59A45]" />
                Access PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN"
                className="w-full rounded-sm border border-white/15 bg-[#121417] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-white focus:border-[#C59A45] focus:outline-none"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-sm border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <p>{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C59A45] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#121417] transition-colors hover:bg-[#DEC07D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Unlock Hotel Portal"
              )}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/70">
            <span>Demo Front-Desk PIN:</span>
            <button
              type="button"
              onClick={() => setPin(HOTEL_PROFILE.demoPin)}
              className="font-mono font-bold text-[#DEC07D] underline-offset-4 hover:underline"
            >
              {HOTEL_PROFILE.demoPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121417] text-[#F9F7F3]">
      {/* Top Admin Header */}
      <header className="border-b border-white/10 bg-[#171A1F]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C59A45]">
              Charvic Luxury Hotel · Front Desk Operations
            </p>
            <h1 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
              Executive Hotel Portal
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-white/85 hover:border-[#C59A45] hover:text-[#DEC07D]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-sm border border-white/15 px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-white/85 hover:border-white/40"
            >
              Live Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-sm bg-rose-500/15 px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-rose-300 hover:bg-rose-500/25"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center gap-2.5 rounded-sm border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <p>{error}</p>
          </div>
        )}

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-white/10 bg-[#191D22] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-white/60">
              <span>Total Reservations</span>
              <CalendarCheck className="h-4 w-4 text-[#C59A45]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-white">
              {totalBookings}
            </p>
            <p className="mt-1 text-[11px] text-white/50">
              Rooms, suites &amp; event bookings
            </p>
          </div>

          <div className="rounded-sm border border-amber-500/25 bg-[#191D22] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-300/80">
              <span>Pending Confirmation</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-amber-200">
              {pendingCount}
            </p>
            <p className="mt-1 text-[11px] text-white/50">
              Awaiting front-desk action
            </p>
          </div>

          <div className="rounded-sm border border-emerald-500/25 bg-[#191D22] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-emerald-300/80">
              <span>Confirmed &amp; In-House</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-emerald-200">
              {activeCount}
            </p>
            <p className="mt-1 text-[11px] text-white/50">
              Confirmed or checked-in guests
            </p>
          </div>

          <div className="rounded-sm border border-[#C59A45]/35 bg-[#1E4652]/30 p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#DEC07D]">
              <span>Projected Revenue</span>
              <Banknote className="h-4 w-4 text-[#C59A45]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-white">
              {formatXaf(projectedRevenue)}
            </p>
            <p className="mt-1 text-[11px] text-white/60">
              Excludes cancelled bookings
            </p>
          </div>
        </div>

        {/* Bookings Table */}
        <section className="mt-8 rounded-sm border border-white/10 bg-[#191D22]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-white">
                Reservations &amp; Events Ledger
              </h2>
              <p className="text-xs text-white/55">
                1-click front-desk workflow synced directly with Supabase
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["all", "pending", "confirmed", "checked_in", "completed", "cancelled"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-sm px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      statusFilter === st
                        ? "bg-[#C59A45] text-[#121417]"
                        : "bg-white/5 text-white/70 hover:bg-white/10"
                    }`}
                  >
                    {st.replace("_", " ")}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-xs">
              <thead className="border-b border-white/10 bg-white/[0.02] text-[10px] uppercase tracking-wider text-white/55">
                <tr>
                  <th className="px-5 py-3.5">Ref &amp; Type</th>
                  <th className="px-5 py-3.5">Guest / Organizer</th>
                  <th className="px-5 py-3.5">Suite / Package</th>
                  <th className="px-5 py-3.5">Schedule</th>
                  <th className="px-5 py-3.5">Tariff</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">1-Click Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-10 text-center text-sm text-white/50"
                    >
                      No reservations match the selected filter.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((b) => {
                    const badge =
                      STATUS_BADGES[b.status.toLowerCase()] ??
                      "border-white/20 bg-white/10 text-white";
                    const isBusy = updatingId === b.id;

                    return (
                      <tr key={b.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4 align-top">
                          <span className="block font-mono font-bold text-[#DEC07D]">
                            {b.booking_code}
                          </span>
                          <span className="mt-1 inline-block rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white/75">
                            {b.record_kind}
                          </span>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <p className="font-semibold text-white">
                            {b.customer_name}
                          </p>
                          <p className="mt-0.5 text-white/60">{b.customer_phone}</p>
                          {b.customer_email && (
                            <p className="text-white/50">{b.customer_email}</p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <p className="font-medium text-white">
                            {b.selection_title}
                          </p>
                          <p className="mt-0.5 text-white/55">
                            {b.quantity_or_guests} guest
                            {b.quantity_or_guests === 1 ? "" : "s"}
                          </p>
                          {b.notes && (
                            <p className="mt-1 max-w-xs truncate text-[11px] italic text-white/50">
                              &ldquo;{b.notes}&rdquo;
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top text-white/80">
                          <p>{b.scheduled_date}</p>
                          {b.end_date && b.end_date !== b.scheduled_date && (
                            <p className="text-white/55">→ {b.end_date}</p>
                          )}
                          {b.scheduled_time && (
                            <p className="text-white/50">{b.scheduled_time}</p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top font-semibold text-white">
                          {formatXaf(b.total_xaf)}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${badge}`}
                          >
                            {b.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-5 py-4 align-top text-right">
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy || b.status === "confirmed"}
                              onClick={() =>
                                void handleStatusChange(b.id, "confirmed")
                              }
                              className="rounded-sm border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-35"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || b.status === "checked_in"}
                              onClick={() =>
                                void handleStatusChange(b.id, "checked_in")
                              }
                              className="rounded-sm border border-sky-400/40 bg-sky-400/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-sky-200 hover:bg-sky-400/30 disabled:opacity-35"
                            >
                              Check In
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || b.status === "completed"}
                              onClick={() =>
                                void handleStatusChange(b.id, "completed")
                              }
                              className="rounded-sm border border-[#C59A45]/50 bg-[#C59A45]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#DEC07D] hover:bg-[#C59A45]/30 disabled:opacity-35"
                            >
                              Completed
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || b.status === "cancelled"}
                              onClick={() =>
                                void handleStatusChange(b.id, "cancelled")
                              }
                              className="rounded-sm border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-rose-300 hover:bg-rose-500/30 disabled:opacity-35"
                            >
                              Cancelled
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Inquiries Inbox */}
        <section className="mt-8 rounded-sm border border-white/10 bg-[#191D22] p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <Inbox className="h-5 w-5 text-[#C59A45]" />
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-white">
                  Concierge Inquiries Inbox
                </h2>
                <p className="text-xs text-white/55">
                  Direct messages sent from the website concierge form
                </p>
              </div>
            </div>
            <span className="rounded-full border border-[#C59A45]/40 bg-[#C59A45]/10 px-3 py-1 text-xs font-semibold text-[#DEC07D]">
              {inquiries.length} Total
            </span>
          </div>

          {inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-white/50">
              No concierge inquiries received yet.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {inquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="rounded-sm border border-white/10 bg-[#121417] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {inq.subject || "General Concierge Inquiry"}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#DEC07D]">
                        {inq.customer_name}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#C59A45]/40 bg-[#C59A45]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#DEC07D]">
                      {inq.status || "new"}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/75">
                    {inq.message}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-3 text-[11px] text-white/55">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3 text-[#C59A45]" />
                      {inq.customer_phone}
                    </span>
                    {inq.customer_email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-[#C59A45]" />
                        {inq.customer_email}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
