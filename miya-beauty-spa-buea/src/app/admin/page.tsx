"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { BUSINESS_INFO, formatXaf } from "@/lib/catalog";
import type {
  AdminDashboardResponse,
  AdminDashboardStats,
  AppointmentStatus,
  BusinessInquiry,
  InquiryStatus,
  SpaAppointment,
} from "@/lib/supabase";

const BOOKING_BADGE: Record<AppointmentStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-900",
  confirmed: "border-emerald-200 bg-emerald-50 text-emerald-900",
  completed: "border-[#5C6E63]/30 bg-[#E8EEEA] text-[#334239]",
  cancelled: "border-rose-200 bg-rose-50 text-rose-900",
};

const INQUIRY_BADGE: Record<InquiryStatus, string> = {
  new: "border-amber-200 bg-amber-50 text-amber-900",
  replied: "border-emerald-200 bg-emerald-50 text-emerald-900",
  archived: "border-stone-200 bg-stone-100 text-stone-700",
};

function sanitizeWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("6")) {
    return `237${digits}`;
  }
  return digits;
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<SpaAppointment[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState<
    "all" | AppointmentStatus
  >("all");
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<
    "all" | InquiryStatus
  >("all");

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);

    try {
      const response = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const data = (await response.json()) as AdminDashboardResponse;
      if (!response.ok || !data.authorized) {
        setAuthError(data.error || "Invalid admin PIN. Please try again.");
        return false;
      }

      setActivePin(pinToUse);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setStats(
        data.stats ?? {
          total_revenue_xaf: 0,
          pending_count: 0,
          confirmed_count: 0,
          total_bookings: 0,
          total_inquiries: 0,
        }
      );
      return true;
    } catch {
      setAuthError("Unable to reach the admin dashboard right now.");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function handleUnlock(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    status: AppointmentStatus | InquiryStatus
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setToast(null);

    try {
      const response = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setToast({
          type: "error",
          text: data.error || "Failed to update status.",
        });
        return;
      }

      setToast({
        type: "success",
        text: `${
          recordType === "booking" ? "Appointment" : "Inquiry"
        } marked as "${status}".`,
      });
      await fetchDashboard(activePin);
    } catch {
      setToast({
        type: "error",
        text: "Network error while updating status.",
      });
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLock() {
    setActivePin(null);
    setPin("");
    setBookings([]);
    setInquiries([]);
    setStats(null);
    setToast(null);
  }

  const completedCount = useMemo(
    () => bookings.filter((b) => b.status === "completed").length,
    [bookings]
  );

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((item) => {
      if (bookingStatusFilter !== "all" && item.status !== bookingStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.booking_code.toLowerCase().includes(q) ||
        item.customer_name.toLowerCase().includes(q) ||
        item.customer_phone.toLowerCase().includes(q) ||
        item.service_name.toLowerCase().includes(q) ||
        item.service_category.toLowerCase().includes(q)
      );
    });
  }, [bookings, bookingStatusFilter, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (inquiryStatusFilter !== "all" && item.status !== inquiryStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.sender_name.toLowerCase().includes(q) ||
        item.sender_phone.toLowerCase().includes(q) ||
        (item.subject || "").toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, inquiryStatusFilter, searchQuery]);

  // PIN Lock Screen
  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#FAF7F2] px-4 py-10">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61] transition-colors hover:text-[#1F1916]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Miya Website
          </Link>
        </div>

        <div className="mx-auto my-8 w-full max-w-md rounded-3xl border border-[#1F1916]/10 bg-white p-8 shadow-xl sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#A97452]/50 bg-[#1F1916] text-[#E6C7B0] shadow-sm">
              <span className="font-editorial text-2xl font-semibold">M</span>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE3] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B5D3F]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Staff &amp; Management Access
            </span>

            <h1 className="mt-4 font-editorial text-3xl font-semibold text-[#1F1916]">
              Owner &amp; Reception Portal
            </h1>
            <p className="mt-2 text-sm text-[#4E433C]">
              Sign in with your reception PIN to manage live Molyko bookings,
              update appointment statuses, and reply to client inquiries.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="admin-pin"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4E433C]"
              >
                <KeyRound className="h-3.5 w-3.5 text-[#A97452]" />
                Reception Access PIN
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN"
                className="mt-2 w-full rounded-2xl border border-[#1F1916]/15 bg-[#FAF7F2] px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-[#1F1916] placeholder:font-sans placeholder:text-sm placeholder:tracking-normal placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none focus:ring-2 focus:ring-[#A97452]/20"
              />
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-center text-sm text-rose-900"
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1916] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-md transition-colors hover:bg-[#A97452] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {loading ? "Verifying PIN..." : "Unlock Portal"}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-[#A97452]/25 bg-[#FAF7F2] p-3.5 text-center text-xs text-[#786A61]">
            Owner Demo Access PIN:{" "}
            <span className="font-mono font-bold text-[#1F1916]">2370</span>
          </div>
        </div>

        <p className="text-center text-xs text-[#9A8D84]">
          {BUSINESS_INFO.name} · {BUSINESS_INFO.shortAddress}
        </p>
      </div>
    );
  }

  // Unlocked Admin Dashboard
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1916]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#1F1916]/10 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1916] text-[#E6C7B0]">
              <span className="font-editorial text-xl font-semibold">M</span>
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold leading-tight text-[#1F1916]">
                Miya Owner &amp; Reception Portal
              </h1>
              <p className="text-xs text-[#786A61]">
                Live Molyko Spa Operations · Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1916]/15 bg-white px-4 py-2 text-xs font-semibold text-[#1F1916] transition-colors hover:bg-[#F2ECE3] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1916]/15 bg-[#F2ECE3] px-4 py-2 text-xs font-semibold text-[#4E433C] transition-colors hover:text-[#1F1916]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Live Site
            </Link>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1916] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A97452]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Status Toast */}
        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
              toast.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <section
          aria-label="Key business metrics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-3xl border border-[#1F1916]/10 bg-[#1F1916] p-6 text-[#FAF7F2] shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D7C9BE]">
                Projected Revenue
              </span>
              <TrendingUp className="h-4 w-4 text-[#E6C7B0]" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#E6C7B0]">
              {formatXaf(stats?.total_revenue_xaf ?? 0)}
            </p>
            <p className="mt-1 text-xs text-[#C5B4A7]">
              Across {stats?.total_bookings ?? bookings.length} total bookings
            </p>
          </div>

          <div className="rounded-3xl border border-[#1F1916]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                Pending Requests
              </span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-3 font-editorial text-4xl font-semibold text-[#1F1916]">
              {stats?.pending_count ?? 0}
            </p>
            <p className="mt-1 text-xs text-[#786A61]">
              Awaiting reception confirmation
            </p>
          </div>

          <div className="rounded-3xl border border-[#1F1916]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                Confirmed / Completed
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#5C6E63]" />
            </div>
            <p className="mt-3 font-editorial text-4xl font-semibold text-[#1F1916]">
              {(stats?.confirmed_count ?? 0) + completedCount}
            </p>
            <p className="mt-1 text-xs text-[#786A61]">
              {stats?.confirmed_count ?? 0} confirmed · {completedCount} completed
            </p>
          </div>

          <div className="rounded-3xl border border-[#1F1916]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                Client Inquiries
              </span>
              <Inbox className="h-4 w-4 text-[#A97452]" />
            </div>
            <p className="mt-3 font-editorial text-4xl font-semibold text-[#1F1916]">
              {stats?.total_inquiries ?? inquiries.length}
            </p>
            <p className="mt-1 text-xs text-[#786A61]">
              {inquiries.filter((i) => i.status === "new").length} unread new
              messages
            </p>
          </div>
        </section>

        {/* Tabs & Search Controls */}
        <section className="mt-8 rounded-3xl border border-[#1F1916]/10 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1F1916]/10 pb-5 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  activeTab === "bookings"
                    ? "bg-[#1F1916] text-[#FAF7F2]"
                    : "bg-[#F2ECE3] text-[#4E433C] hover:text-[#1F1916]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Appointments ({bookings.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  activeTab === "inquiries"
                    ? "bg-[#1F1916] text-[#FAF7F2]"
                    : "bg-[#F2ECE3] text-[#4E433C] hover:text-[#1F1916]"
                }`}
              >
                <Inbox className="h-3.5 w-3.5" />
                Inquiries ({inquiries.length})
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#786A61]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === "bookings"
                    ? "Search code, client, phone, treatment..."
                    : "Search sender, subject, message..."
                }
                className="w-full rounded-full border border-[#1F1916]/15 bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#1F1916] placeholder:text-[#9A8D84] focus:border-[#A97452] focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {activeTab === "bookings"
              ? (["all", "pending", "confirmed", "completed", "cancelled"] as const).map(
                  (status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setBookingStatusFilter(status)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        bookingStatusFilter === status
                          ? "bg-[#A97452] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#4E433C] hover:bg-[#F2ECE3]"
                      }`}
                    >
                      {status}
                    </button>
                  )
                )
              : (["all", "new", "replied", "archived"] as const).map(
                  (status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setInquiryStatusFilter(status)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        inquiryStatusFilter === status
                          ? "bg-[#A97452] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#4E433C] hover:bg-[#F2ECE3]"
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
          </div>

          {/* Tab Content */}
          {activeTab === "bookings" ? (
            <div className="mt-6 overflow-x-auto">
              {filteredBookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#1F1916]/15 bg-[#FAF7F2] p-10 text-center text-sm text-[#786A61]">
                  No appointments match your current filter.
                </div>
              ) : (
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#1F1916]/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#786A61]">
                      <th className="py-3 pr-4">Booking</th>
                      <th className="py-3 pr-4">Client</th>
                      <th className="py-3 pr-4">Treatment</th>
                      <th className="py-3 pr-4">Schedule</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F1916]/8">
                    {filteredBookings.map((item) => {
                      const isBusy = updatingId === item.id;
                      const clientWa = sanitizeWhatsAppPhone(
                        item.customer_phone
                      );
                      return (
                        <tr key={item.id} className="align-top hover:bg-[#FAF7F2]/70">
                          <td className="py-4 pr-4">
                            <span className="block font-mono text-xs font-bold text-[#1F1916]">
                              {item.booking_code}
                            </span>
                            <span className="mt-1 block font-semibold text-[#A97452]">
                              {formatXaf(item.price_xaf)}
                            </span>
                          </td>

                          <td className="py-4 pr-4">
                            <p className="font-semibold text-[#1F1916]">
                              {item.customer_name}
                            </p>
                            <div className="mt-0.5 flex items-center gap-2 text-xs text-[#4E433C]">
                              <span>{item.customer_phone}</span>
                              {clientWa && (
                                <a
                                  href={`https://wa.me/${clientWa}?text=${encodeURIComponent(
                                    `Hello ${item.customer_name}, this is Miya Beauty Salon & Spa (Molyko, Buea) regarding your booking ${item.booking_code} for ${item.service_name} on ${item.preferred_date} at ${item.preferred_time}.`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-[#256D4F] hover:underline"
                                  title="Message client on WhatsApp"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  WA
                                </a>
                              )}
                            </div>
                            {item.customer_email && (
                              <p className="mt-0.5 text-xs text-[#786A61]">
                                {item.customer_email}
                              </p>
                            )}
                          </td>

                          <td className="py-4 pr-4">
                            <p className="font-medium text-[#1F1916]">
                              {item.service_name}
                            </p>
                            <p className="text-xs text-[#786A61]">
                              {item.service_category}
                            </p>
                            {item.notes && (
                              <p className="mt-1.5 max-w-xs rounded-lg bg-[#F2ECE3]/80 px-2.5 py-1.5 text-xs text-[#4E433C]">
                                Note: {item.notes}
                              </p>
                            )}
                          </td>

                          <td className="py-4 pr-4 text-xs text-[#4E433C]">
                            <p className="inline-flex items-center gap-1.5 font-medium text-[#1F1916]">
                              <Calendar className="h-3.5 w-3.5 text-[#A97452]" />
                              {item.preferred_date}
                            </p>
                            <p className="mt-1 inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-[#786A61]" />
                              {item.preferred_time}
                            </p>
                          </td>

                          <td className="py-4 pr-4">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${
                                BOOKING_BADGE[item.status]
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>

                          <td className="py-4 text-right">
                            <div className="flex flex-wrap justify-end gap-1.5">
                              {item.status !== "confirmed" &&
                                item.status !== "completed" && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        item.id,
                                        "confirmed"
                                      )
                                    }
                                    className="inline-flex items-center gap-1 rounded-full bg-[#256D4F] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D573F] disabled:opacity-50"
                                  >
                                    <CheckCircle2 className="h-3 w-3" />
                                    Confirm
                                  </button>
                                )}

                              {item.status !== "completed" && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusUpdate(
                                      "booking",
                                      item.id,
                                      "completed"
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#5C6E63]/35 bg-[#E8EEEA] px-3 py-1.5 text-xs font-semibold text-[#334239] transition-colors hover:bg-[#5C6E63] hover:text-white disabled:opacity-50"
                                >
                                  Complete
                                </button>
                              )}

                              {item.status !== "cancelled" && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleStatusUpdate(
                                      "booking",
                                      item.id,
                                      "cancelled"
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-600 hover:text-white disabled:opacity-50"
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
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {filteredInquiries.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#1F1916]/15 bg-[#FAF7F2] p-10 text-center text-sm text-[#786A61]">
                  No client inquiries match your current filter.
                </div>
              ) : (
                filteredInquiries.map((inq) => {
                  const isBusy = updatingId === inq.id;
                  const waDigits = sanitizeWhatsAppPhone(inq.sender_phone);
                  return (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-[#1F1916]/10 bg-[#FAF7F2]/80 p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-sans text-base font-semibold text-[#1F1916]">
                              {inq.sender_name}
                            </h3>
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                                INQUIRY_BADGE[inq.status]
                              }`}
                            >
                              {inq.status}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#786A61]">
                            {inq.sender_phone}
                            {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                            {inq.subject ? ` · Topic: ${inq.subject}` : ""}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {waDigits && (
                            <a
                              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                `Hello ${inq.sender_name}, thank you for contacting Miya Beauty Salon & Spa in Molyko, Buea!`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#5C6E63]/35 bg-[#E8EEEA] px-3.5 py-1.5 text-xs font-semibold text-[#334239] hover:bg-[#5C6E63] hover:text-white"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp Reply
                            </a>
                          )}

                          {inq.status !== "replied" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "inquiry",
                                  inq.id,
                                  "replied"
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-[#1F1916] px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#A97452] disabled:opacity-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Mark Replied
                            </button>
                          )}

                          {inq.status !== "archived" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "inquiry",
                                  inq.id,
                                  "archived"
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#1F1916]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4E433C] hover:bg-[#F2ECE3] disabled:opacity-50"
                            >
                              <Archive className="h-3.5 w-3.5" />
                              Archive
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-[#4E433C]">
                        {inq.message}
                      </p>
                    </article>
                  );
                })
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
