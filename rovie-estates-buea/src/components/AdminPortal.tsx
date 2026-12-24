"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Dumbbell,
  Globe2,
  Inbox,
  KeyRound,
  LogOut,
  Mail,
  Mountain,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  formatEur,
  formatMoney,
  formatXaf,
  type Currency,
  type Language,
} from "@/lib/apartments";
import { DICTIONARIES } from "@/lib/i18n";

interface AdminBooking {
  id: string;
  booking_code: string;
  guest_name: string;
  guest_phone: string;
  guest_email?: string | null;
  guest_origin?: string;
  apartment_type: string;
  nightly_rate_xaf?: number;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  discount_pct?: number;
  total_xaf: number;
  spa_or_gym_addon?: boolean;
  preferred_language?: string;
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

const BOOKING_STATUS_FILTERS = [
  "all",
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

function statusBadgeStyle(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-mt/15 text-emerald-mt border-emerald-mt/30";
    case "checked_in":
      return "bg-sky-100 text-sky-900 border-sky-300";
    case "completed":
    case "resolved":
      return "bg-charcoal/10 text-charcoal border-charcoal/20";
    case "cancelled":
      return "bg-red-100 text-red-800 border-red-200";
    case "replied":
      return "bg-emerald-mt/10 text-emerald-mt border-emerald-mt/25";
    default:
      return "bg-bronze/15 text-bronze border-bronze/35";
  }
}

export default function AdminPortal() {
  const [lang, setLang] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("XAF");
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const dict = DICTIONARIES[lang].admin;
  const trackerLabels = DICTIONARIES[lang].tracker.statusLabels;

  async function fetchDashboard(pinToUse: string) {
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
        setAuthError(
          data?.error ||
            (lang === "fr"
              ? "Code PIN invalide."
              : "Invalid manager PIN. Please try again.")
        );
        return;
      }

      setActivePin(pinToUse);
      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setAuthError(
        lang === "fr"
          ? "Impossible de joindre le serveur."
          : "Unable to connect to the management API."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleUnlock(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin) return;
    const key = `${recordType}:${id}:${nextStatus}`;
    setUpdatingKey(key);
    setToast(null);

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
      if (!res.ok) {
        setToast(data?.error || "Status update failed.");
        return;
      }

      if (recordType === "booking") {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b))
        );
      } else {
        setInquiries((prev) =>
          prev.map((inq) =>
            inq.id === id ? { ...inq, status: nextStatus } : inq
          )
        );
      }

      setToast(
        lang === "fr"
          ? `Statut mis à jour : ${nextStatus}`
          : `Status updated to ${nextStatus.replace("_", " ")}.`
      );
    } catch {
      setToast("Network error while updating status.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const kpis = useMemo(() => {
    const activeRevenueXaf = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + (Number(b.total_xaf) || 0), 0);
    const pendingCount = bookings.filter((b) => b.status === "pending").length;
    const diasporaOrNgoCount = bookings.filter(
      (b) =>
        b.guest_origin === "Diaspora / International" ||
        b.guest_origin === "NGO / Corporate"
    ).length;
    const newInquiries = inquiries.filter((i) => i.status === "new").length;
    return {
      totalBookings: bookings.length,
      pendingCount,
      activeRevenueXaf,
      diasporaOrNgoCount,
      totalInquiries: inquiries.length,
      newInquiries,
    };
  }, [bookings, inquiries]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.booking_code?.toLowerCase().includes(q) ||
        b.guest_name?.toLowerCase().includes(q) ||
        b.guest_phone?.toLowerCase().includes(q) ||
        b.apartment_type?.toLowerCase().includes(q) ||
        (b.guest_origin ?? "").toLowerCase().includes(q)
      );
    });
  }, [bookings, statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-travertine bg-charcoal text-ivory">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-mt text-bronze-light">
              <Mountain className="h-4 w-4" />
            </span>
            <div>
              <span className="block font-editorial text-lg font-semibold tracking-wide text-white uppercase">
                Rovie Estates
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.2em] text-bronze-light uppercase">
                {dict.badge}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en" ? "bg-bronze text-white" : "text-ivory/75"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr" ? "bg-bronze text-white" : "text-ivory/75"
                }`}
              >
                FR
              </button>
            </div>

            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setCurrency("XAF")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "XAF"
                    ? "bg-emerald-mt text-white"
                    : "text-ivory/75"
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "EUR"
                    ? "bg-emerald-mt text-white"
                    : "text-ivory/75"
                }`}
              >
                EUR
              </button>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-ivory transition hover:border-bronze-light hover:text-bronze-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{dict.backToSite}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          /* PIN Gate */
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-travertine bg-white p-8 shadow-[0_24px_60px_-28px_rgba(23,28,27,0.2)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-mt text-bronze-light">
              <KeyRound className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-editorial text-3xl font-semibold text-charcoal">
              {dict.pinTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
              {dict.pinSubtitle}
            </p>
            <p className="mt-3 inline-flex items-center rounded-full bg-bronze/15 px-3 py-1 font-mono text-xs font-semibold text-bronze">
              {dict.pinHint}
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder={dict.pinPlaceholder}
                  aria-label={dict.pinPlaceholder}
                  className="w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                />
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || pinInput.trim().length < 4}
                className="w-full rounded-full bg-emerald-mt px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? dict.unlocking : dict.unlockCta}
              </button>
            </form>
          </div>
        ) : (
          /* Operations Dashboard */
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-bronze uppercase">
                  {dict.badge}
                </p>
                <h1 className="mt-1 font-editorial text-4xl font-semibold text-charcoal">
                  {dict.title}
                </h1>
                <p className="mt-1 text-sm text-charcoal-muted">
                  {dict.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-full border border-travertine-strong bg-white px-4 py-2 text-xs font-semibold text-charcoal transition hover:border-emerald-mt hover:text-emerald-mt"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  {dict.refresh}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPinInput("");
                    setBookings([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-red-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {dict.signOut}
                </button>
              </div>
            </div>

            {toast && (
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-mt/25 bg-emerald-mt/10 px-4 py-3 text-sm font-medium text-emerald-mt">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{toast}</span>
              </div>
            )}

            {/* 4 KPI Cards (XAF & EUR) */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-travertine bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-charcoal-muted uppercase">
                    {dict.kpiBookings}
                  </span>
                  <Calendar className="h-4 w-4 text-emerald-mt" />
                </div>
                <p className="mt-3 font-editorial text-4xl font-semibold text-charcoal">
                  {kpis.totalBookings}
                </p>
                <p className="mt-1 text-xs text-bronze font-medium">
                  {kpis.pendingCount}{" "}
                  {lang === "fr" ? "en attente" : "pending confirmation"}
                </p>
              </div>

              <div className="rounded-2xl border border-travertine bg-emerald-mt p-5 text-ivory">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-bronze-light uppercase">
                    {dict.kpiRevenue}
                  </span>
                  <Wallet className="h-4 w-4 text-bronze-light" />
                </div>
                <p className="mt-3 font-editorial text-3xl font-semibold text-white">
                  {formatXaf(kpis.activeRevenueXaf, lang)}
                </p>
                <p className="mt-1 text-xs font-semibold text-ivory/80">
                  ≈ {formatEur(kpis.activeRevenueXaf, lang)}
                </p>
              </div>

              <div className="rounded-2xl border border-travertine bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-charcoal-muted uppercase">
                    {dict.kpiDiaspora}
                  </span>
                  <Globe2 className="h-4 w-4 text-bronze" />
                </div>
                <p className="mt-3 font-editorial text-4xl font-semibold text-charcoal">
                  {kpis.diasporaOrNgoCount}
                </p>
                <p className="mt-1 text-xs text-charcoal-muted">
                  {kpis.totalBookings > 0
                    ? `${Math.round(
                        (kpis.diasporaOrNgoCount / kpis.totalBookings) * 100
                      )}% ${lang === "fr" ? "des séjours" : "of total stays"}`
                    : "0%"}
                </p>
              </div>

              <div className="rounded-2xl border border-travertine bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wider text-charcoal-muted uppercase">
                    {dict.kpiInquiries}
                  </span>
                  <Inbox className="h-4 w-4 text-emerald-mt" />
                </div>
                <p className="mt-3 font-editorial text-4xl font-semibold text-charcoal">
                  {kpis.totalInquiries}
                </p>
                <p className="mt-1 text-xs font-medium text-emerald-mt">
                  {kpis.newInquiries}{" "}
                  {lang === "fr" ? "nouveaux messages" : "new messages"}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-travertine pb-3">
              <div className="inline-flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("bookings")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                    activeTab === "bookings"
                      ? "bg-charcoal text-ivory"
                      : "bg-white text-charcoal-muted border border-travertine hover:text-charcoal"
                  }`}
                >
                  {dict.tabBookings} ({bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                    activeTab === "inquiries"
                      ? "bg-charcoal text-ivory"
                      : "bg-white text-charcoal-muted border border-travertine hover:text-charcoal"
                  }`}
                >
                  {dict.tabInquiries} ({inquiries.length})
                </button>
              </div>
            </div>

            {activeTab === "bookings" ? (
              <div className="space-y-5">
                {/* Search & Status Filters */}
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="relative max-w-md flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-muted" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={dict.searchPlaceholder}
                      className="w-full rounded-full border border-travertine-strong bg-white py-2.5 pr-4 pl-10 text-xs text-charcoal outline-none focus:border-emerald-mt"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {BOOKING_STATUS_FILTERS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          statusFilter === st
                            ? "bg-emerald-mt text-ivory"
                            : "border border-travertine bg-white text-charcoal-muted hover:text-charcoal"
                        }`}
                      >
                        {st === "all"
                          ? dict.filterAll
                          : trackerLabels[st] ?? st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bookings List */}
                {filteredBookings.length === 0 ? (
                  <div className="rounded-3xl border border-travertine bg-white p-12 text-center text-sm text-charcoal-muted">
                    {dict.noBookings}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredBookings.map((booking) => (
                      <article
                        key={booking.id}
                        className="rounded-2xl border border-travertine bg-white p-5 shadow-xs"
                      >
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-sm font-bold text-emerald-mt">
                                {booking.booking_code}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeStyle(
                                  booking.status
                                )}`}
                              >
                                {trackerLabels[booking.status] ??
                                  booking.status}
                              </span>
                              {booking.guest_origin && (
                                <span className="rounded-full bg-charcoal/8 px-2.5 py-0.5 text-[11px] font-semibold text-charcoal">
                                  {booking.guest_origin}
                                </span>
                              )}
                              {typeof booking.discount_pct === "number" &&
                                booking.discount_pct > 0 && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-mt/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-mt">
                                    <Sparkles className="h-3 w-3" />-
                                    {booking.discount_pct}%
                                  </span>
                                )}
                              {booking.spa_or_gym_addon && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-bronze/15 px-2.5 py-0.5 text-[11px] font-semibold text-bronze">
                                  <Dumbbell className="h-3 w-3" />
                                  Spa / Gym
                                </span>
                              )}
                            </div>

                            <h3 className="text-base font-bold text-charcoal">
                              {booking.guest_name}{" "}
                              <span className="font-normal text-charcoal-muted">
                                · {booking.apartment_type}
                              </span>
                            </h3>

                            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-charcoal-muted">
                              <span>
                                {booking.check_in} → {booking.check_out} (
                                {booking.nights}{" "}
                                {lang === "fr" ? "nuits" : "nights"},{" "}
                                {booking.guests}{" "}
                                {lang === "fr" ? "pers." : "guests"})
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {booking.guest_phone}
                              </span>
                              {booking.guest_email && (
                                <span className="inline-flex items-center gap-1">
                                  <Mail className="h-3 w-3" />
                                  {booking.guest_email}
                                </span>
                              )}
                            </div>

                            {booking.special_requests && (
                              <p className="rounded-xl bg-ivory-soft px-3 py-2 text-xs text-charcoal-muted">
                                &ldquo;{booking.special_requests}&rdquo;
                              </p>
                            )}
                          </div>

                          <div className="flex flex-col items-start gap-3 lg:items-end">
                            <div className="lg:text-right">
                              <p className="font-editorial text-2xl font-bold text-emerald-mt">
                                {formatMoney(
                                  booking.total_xaf,
                                  currency,
                                  lang
                                )}
                              </p>
                              <p className="text-xs text-charcoal-muted">
                                {currency === "EUR"
                                  ? formatXaf(booking.total_xaf, lang)
                                  : `≈ ${formatEur(booking.total_xaf, lang)}`}
                              </p>
                            </div>

                            {/* 1-Click Status Actions */}
                            <div className="flex flex-wrap gap-1.5">
                              {(
                                [
                                  ["confirmed", dict.actions.confirm],
                                  ["checked_in", dict.actions.checkIn],
                                  ["completed", dict.actions.complete],
                                  ["cancelled", dict.actions.cancel],
                                ] as const
                              ).map(([st, label]) => {
                                const isCurrent = booking.status === st;
                                const busy =
                                  updatingKey ===
                                  `booking:${booking.id}:${st}`;
                                return (
                                  <button
                                    key={st}
                                    type="button"
                                    disabled={isCurrent || Boolean(updatingKey)}
                                    onClick={() =>
                                      void handleStatusUpdate(
                                        "booking",
                                        booking.id,
                                        st
                                      )
                                    }
                                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition disabled:opacity-45 ${
                                      st === "cancelled"
                                        ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                                        : st === "confirmed"
                                          ? "bg-emerald-mt text-ivory hover:bg-emerald-deep"
                                          : "border border-travertine-strong bg-ivory-soft text-charcoal hover:border-emerald-mt"
                                    }`}
                                  >
                                    {busy ? "..." : label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl border border-travertine bg-white p-12 text-center text-sm text-charcoal-muted">
                    {dict.noInquiries}
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-travertine bg-white p-5 shadow-xs"
                    >
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${statusBadgeStyle(
                                inq.status
                              )}`}
                            >
                              {inq.status}
                            </span>
                            <h3 className="text-sm font-bold text-charcoal">
                              {inq.subject}
                            </h3>
                          </div>
                          <p className="text-xs font-medium text-charcoal-muted">
                            {inq.sender_name} · {inq.sender_phone}
                            {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                          </p>
                          <p className="text-sm leading-relaxed text-charcoal">
                            {inq.message}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={
                              inq.status === "replied" || Boolean(updatingKey)
                            }
                            onClick={() =>
                              void handleStatusUpdate(
                                "inquiry",
                                inq.id,
                                "replied"
                              )
                            }
                            className="rounded-full border border-emerald-mt/40 bg-emerald-mt/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-mt transition hover:bg-emerald-mt hover:text-ivory disabled:opacity-45"
                          >
                            {dict.actions.markReplied}
                          </button>
                          <button
                            type="button"
                            disabled={
                              inq.status === "resolved" || Boolean(updatingKey)
                            }
                            onClick={() =>
                              void handleStatusUpdate(
                                "inquiry",
                                inq.id,
                                "resolved"
                              )
                            }
                            className="rounded-full bg-charcoal px-3.5 py-1.5 text-xs font-semibold text-ivory transition hover:bg-emerald-mt disabled:opacity-45"
                          >
                            {dict.actions.markResolved}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
