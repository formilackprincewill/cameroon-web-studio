"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Inbox,
  KeyRound,
  LogOut,
  Plane,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { formatEur, formatXaf, type Language } from "@/lib/units";

interface ResidenceBooking {
  id: string;
  booking_code: string;
  guest_name: string;
  guest_phone: string;
  guest_email: string | null;
  guest_origin: string;
  unit_type: string;
  nightly_rate_xaf: number;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  discount_pct: number;
  total_xaf: number;
  airport_transfer: boolean;
  preferred_language?: string;
  special_requests: string | null;
  status: string;
  created_at: string;
}

interface BusinessInquiry {
  id: string;
  business_slug: string;
  sender_name: string;
  sender_phone: string;
  sender_email: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface DashboardStats {
  total_revenue_xaf: number;
  pending_count: number;
  confirmed_count: number;
  total_bookings: number;
  total_inquiries: number;
}

interface DashboardData {
  authorized: boolean;
  bookings: ResidenceBooking[];
  inquiries: BusinessInquiry[];
  stats: DashboardStats;
}

const BOOKING_STATUS_STYLES: Record<string, string> = {
  pending: "border-amber-300 bg-amber-50 text-amber-900",
  confirmed: "border-emerald-300 bg-emerald-50 text-emerald-900",
  checked_in: "border-sky-300 bg-sky-50 text-sky-900",
  completed: "border-stone-300 bg-stone-100 text-stone-700",
  cancelled: "border-rose-300 bg-rose-50 text-rose-800",
};

const INQUIRY_STATUS_STYLES: Record<string, string> = {
  new: "border-amber-300 bg-amber-50 text-amber-900",
  replied: "border-emerald-300 bg-emerald-50 text-emerald-900",
  archived: "border-stone-300 bg-stone-100 text-stone-600",
};

export default function AdminDashboardClient() {
  const [lang, setLang] = useState<Language>("fr");
  const [pin, setPin] = useState<string>("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const json = await res.json();
      if (!res.ok || !json?.authorized) {
        setError(
          json?.error ??
            (lang === "fr"
              ? "Code PIN invalide ou connexion impossible."
              : "Invalid PIN or connection unavailable.")
        );
        return;
      }

      setData(json as DashboardData);
      setActivePin(pinToUse);
    } catch {
      setError(
        lang === "fr"
          ? "Impossible de joindre le serveur de gestion."
          : "Unable to reach the management API."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    recordType: "booking" | "inquiry",
    id: string,
    status: string
  ) {
    if (!activePin) return;
    setUpdatingId(`${recordType}:${id}`);
    setError(null);

    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json?.ok) {
        setError(json?.error ?? "Unable to update status");
        return;
      }

      await fetchDashboard(activePin);
    } catch {
      setError(
        lang === "fr"
          ? "Erreur lors de la mise à jour du statut."
          : "Error updating record status."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setData(null);
    setPin("");
    setError(null);
  }

  const filteredBookings = useMemo(() => {
    if (!data?.bookings) return [];
    if (statusFilter === "all") return data.bookings;
    return data.bookings.filter((b) => b.status === statusFilter);
  }, [data, statusFilter]);

  const checkedInOrConfirmedCount = useMemo(() => {
    if (!data?.bookings) return data?.stats?.confirmed_count ?? 0;
    const computed = data.bookings.filter(
      (b) => b.status === "confirmed" || b.status === "checked_in"
    ).length;
    return Math.max(computed, data.stats?.confirmed_count ?? 0);
  }, [data]);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#141414]">
      <header className="sticky top-0 z-30 border-b border-[#E2DDD5] bg-[#F9F8F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D0C4] px-3.5 py-1.5 text-xs font-medium text-[#4A4640] transition hover:border-[#141414] hover:text-[#141414]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {lang === "fr" ? "Site public" : "Public site"}
            </Link>
            <div>
              <p className="font-display text-xl font-semibold tracking-[0.12em]">
                RÉSIDENCE TIFFANY
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
                {lang === "fr"
                  ? "Portail Gestionnaire · Makepe"
                  : "Property Manager Portal · Makepe"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex rounded-full border border-[#D8D0C4] bg-[#EFECE6] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr"
                    ? "bg-[#141414] text-white"
                    : "text-[#5A554E]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en"
                    ? "bg-[#141414] text-white"
                    : "text-[#5A554E]"
                }`}
              >
                EN
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8D0C4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#141414] transition hover:bg-[#EFECE6]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  {lang === "fr" ? "Actualiser" : "Refresh"}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#2C2A27]"
                >
                  <LogOut className="h-3.5 w-3.5 text-[#D5B582]" />
                  {lang === "fr" ? "Déconnexion" : "Sign Out"}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {!data ? (
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-[#DDD6CA] bg-white p-8 shadow-sm sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#141414] text-[#E5C99A]">
              <KeyRound className="h-5 w-5" />
            </div>
            <h1 className="font-display mt-5 text-3xl font-medium text-[#141414]">
              {lang === "fr" ? "Accès Gestionnaire" : "Manager Access"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#555049]">
              {lang === "fr"
                ? "Connectez-vous avec votre code PIN pour gérer les réservations, remises longs séjours, transferts aéroport et messages clients."
                : "Sign in with your PIN to manage reservations, long-stay discounts, airport transfers, and guest inquiries."}
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                >
                  {lang === "fr" ? "Code PIN Gestionnaire" : "Manager PIN"}
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-[#F9F8F6] px-4 py-3.5 text-center font-mono text-lg tracking-[0.35em] text-[#141414] outline-none transition focus:border-[#A6814C] focus:bg-white focus:ring-2 focus:ring-[#A6814C]/20"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F9F8F6] transition hover:bg-[#2B2825] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 text-[#D5B582]" />
                {loading
                  ? lang === "fr"
                    ? "Vérification..."
                    : "Verifying..."
                  : lang === "fr"
                    ? "Ouvrir le tableau de bord"
                    : "Unlock Dashboard"}
              </button>
            </form>

            <p className="mt-6 rounded-xl border border-[#EFECE6] bg-[#F9F8F6] px-4 py-3 text-center text-xs text-[#7A746B]">
              Code PIN Démo Gestionnaire :{" "}
              <span className="font-mono font-semibold text-[#141414]">
                2370
              </span>
            </p>
          </div>
        ) : (
          <div>
            {error && (
              <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#2A2825] bg-[#141414] p-6 text-[#F9F8F6]">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D5B582]">
                  <span>
                    {lang === "fr" ? "Revenu Projeté" : "Projected Revenue"}
                  </span>
                  <Wallet className="h-4 w-4" />
                </div>
                <p className="font-display mt-3 text-3xl font-semibold">
                  {formatXaf(data.stats.total_revenue_xaf ?? 0, lang)}
                </p>
                <p className="mt-1 text-xs font-medium text-[#E5C99A]">
                  ~{formatEur(data.stats.total_revenue_xaf ?? 0, lang)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDD6CA] bg-white p-6">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#7A746B]">
                  <span>
                    {lang === "fr" ? "En Attente" : "Pending Requests"}
                  </span>
                  <CalendarClock className="h-4 w-4 text-amber-600" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#141414]">
                  {data.stats.pending_count ?? 0}
                </p>
                <p className="mt-1 text-xs text-[#6F6A62]">
                  {lang === "fr"
                    ? "À confirmer par WhatsApp"
                    : "Awaiting confirmation"}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDD6CA] bg-white p-6">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#7A746B]">
                  <span>
                    {lang === "fr"
                      ? "Confirmées / En Séjour"
                      : "Confirmed / Checked-In"}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#141414]">
                  {checkedInOrConfirmedCount}
                </p>
                <p className="mt-1 text-xs text-[#6F6A62]">
                  {data.stats.total_bookings ?? data.bookings.length}{" "}
                  {lang === "fr" ? "réservations totales" : "total bookings"}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDD6CA] bg-white p-6">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#7A746B]">
                  <span>
                    {lang === "fr" ? "Messages Clients" : "Guest Inquiries"}
                  </span>
                  <Inbox className="h-4 w-4 text-[#A6814C]" />
                </div>
                <p className="font-display mt-3 text-4xl font-semibold text-[#141414]">
                  {data.stats.total_inquiries ?? data.inquiries.length}
                </p>
                <p className="mt-1 text-xs text-[#6F6A62]">
                  {data.inquiries.filter((i) => i.status === "new").length}{" "}
                  {lang === "fr" ? "non traités" : "unread / new"}
                </p>
              </div>
            </div>

            {/* Section Tabs */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD5] pb-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("bookings")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    activeTab === "bookings"
                      ? "bg-[#141414] text-white"
                      : "bg-[#EFECE6] text-[#555049] hover:text-[#141414]"
                  }`}
                >
                  {lang === "fr" ? "Réservations" : "Reservations"} (
                  {data.bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    activeTab === "inquiries"
                      ? "bg-[#141414] text-white"
                      : "bg-[#EFECE6] text-[#555049] hover:text-[#141414]"
                  }`}
                >
                  {lang === "fr" ? "Boîte de réception" : "Inquiries Inbox"} (
                  {data.inquiries.length})
                </button>
              </div>

              {activeTab === "bookings" && (
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "all",
                    "pending",
                    "confirmed",
                    "checked_in",
                    "completed",
                    "cancelled",
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium capitalize transition ${
                        statusFilter === st
                          ? "border-[#A6814C] bg-[#A6814C] text-white"
                          : "border-[#D8D0C4] bg-white text-[#555049] hover:border-[#141414]"
                      }`}
                    >
                      {st.replace("_", " ")}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Live Reservations Table */}
            {activeTab === "bookings" ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#DDD6CA] bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-[#EFECE6] text-left text-sm">
                    <thead className="bg-[#EFECE6]/70 text-[11px] font-semibold uppercase tracking-wider text-[#6F6A62]">
                      <tr>
                        <th className="px-5 py-3.5">
                          {lang === "fr" ? "Référence & Client" : "Ref & Guest"}
                        </th>
                        <th className="px-5 py-3.5">
                          {lang === "fr" ? "Provenance" : "Origin"}
                        </th>
                        <th className="px-5 py-3.5">
                          {lang === "fr" ? "Unité & Dates" : "Unit & Dates"}
                        </th>
                        <th className="px-5 py-3.5">
                          {lang === "fr" ? "Montant & Remise" : "Amount"}
                        </th>
                        <th className="px-5 py-3.5">
                          {lang === "fr" ? "Statut" : "Status"}
                        </th>
                        <th className="px-5 py-3.5 text-right">
                          {lang === "fr" ? "Actions" : "Actions"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE6]">
                      {filteredBookings.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-6 py-12 text-center text-sm text-[#7A746B]"
                          >
                            {lang === "fr"
                              ? "Aucune réservation dans cette catégorie."
                              : "No reservations in this filter."}
                          </td>
                        </tr>
                      ) : (
                        filteredBookings.map((booking) => {
                          const isDiaspora =
                            booking.guest_origin
                              .toLowerCase()
                              .includes("france") ||
                            booking.guest_origin
                              .toLowerCase()
                              .includes("diaspora") ||
                            booking.guest_origin
                              .toLowerCase()
                              .includes("europe");
                          const isBusy = updatingId === `booking:${booking.id}`;

                          return (
                            <tr
                              key={booking.id}
                              className="transition hover:bg-[#F9F8F6]/80"
                            >
                              <td className="px-5 py-4 align-top">
                                <p className="font-mono text-xs font-bold text-[#8C6A3A]">
                                  {booking.booking_code}
                                </p>
                                <p className="mt-0.5 font-semibold text-[#141414]">
                                  {booking.guest_name}
                                </p>
                                <p className="text-xs text-[#6F6A62]">
                                  {booking.guest_phone}
                                </p>
                                {booking.guest_email && (
                                  <p className="text-[11px] text-[#8A8378]">
                                    {booking.guest_email}
                                  </p>
                                )}
                                {booking.special_requests && (
                                  <p className="mt-1.5 max-w-xs rounded bg-[#EFECE6] px-2 py-1 text-[11px] text-[#4A4640]">
                                    “{booking.special_requests}”
                                  </p>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                                    isDiaspora
                                      ? "border-[#A6814C]/40 bg-[#A6814C]/15 text-[#72552B]"
                                      : "border-stone-200 bg-stone-100 text-stone-700"
                                  }`}
                                >
                                  <Globe2 className="h-3 w-3" />
                                  {booking.guest_origin}
                                </span>
                                {booking.airport_transfer && (
                                  <div className="mt-2">
                                    <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-sky-900">
                                      <Plane className="h-3 w-3" />
                                      Transfert DLA
                                    </span>
                                  </div>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <p className="font-medium text-[#141414]">
                                  {booking.unit_type}
                                </p>
                                <p className="mt-0.5 text-xs text-[#555049]">
                                  {booking.check_in} → {booking.check_out}
                                </p>
                                <p className="mt-0.5 text-xs text-[#7A746B]">
                                  {booking.nights}{" "}
                                  {lang === "fr" ? "nuits" : "nights"} ·{" "}
                                  {booking.guests}{" "}
                                  {lang === "fr" ? "pers." : "guests"}
                                </p>
                              </td>

                              <td className="px-5 py-4 align-top">
                                <p className="font-semibold text-[#141414]">
                                  {formatXaf(booking.total_xaf, lang)}
                                </p>
                                <p className="text-xs text-[#8C6A3A]">
                                  ~{formatEur(booking.total_xaf, lang)}
                                </p>
                                {booking.discount_pct > 0 && (
                                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                                    <Sparkles className="h-3 w-3" />-
                                    {booking.discount_pct}%
                                  </span>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <span
                                  className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                                    BOOKING_STATUS_STYLES[booking.status] ??
                                    "border-stone-200 bg-stone-100 text-stone-700"
                                  }`}
                                >
                                  {booking.status.replace("_", " ")}
                                </span>
                              </td>

                              <td className="px-5 py-4 text-right align-top">
                                <div className="flex flex-wrap justify-end gap-1.5">
                                  {booking.status !== "confirmed" &&
                                    booking.status !== "completed" && (
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() =>
                                          void handleUpdateStatus(
                                            "booking",
                                            booking.id,
                                            "confirmed"
                                          )
                                        }
                                        className="rounded-lg bg-emerald-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                                      >
                                        Confirm
                                      </button>
                                    )}
                                  {booking.status !== "checked_in" &&
                                    booking.status !== "completed" &&
                                    booking.status !== "cancelled" && (
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() =>
                                          void handleUpdateStatus(
                                            "booking",
                                            booking.id,
                                            "checked_in"
                                          )
                                        }
                                        className="rounded-lg bg-sky-700 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-sky-800 disabled:opacity-50"
                                      >
                                        Check In
                                      </button>
                                    )}
                                  {booking.status !== "completed" &&
                                    booking.status !== "cancelled" && (
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() =>
                                          void handleUpdateStatus(
                                            "booking",
                                            booking.id,
                                            "completed"
                                          )
                                        }
                                        className="rounded-lg border border-[#D6CFC3] bg-[#F9F8F6] px-2.5 py-1.5 text-[11px] font-semibold text-[#141414] transition hover:bg-[#EFECE6] disabled:opacity-50"
                                      >
                                        Complete
                                      </button>
                                    )}
                                  {booking.status !== "cancelled" &&
                                    booking.status !== "completed" && (
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() =>
                                          void handleUpdateStatus(
                                            "booking",
                                            booking.id,
                                            "cancelled"
                                          )
                                        }
                                        className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-800 transition hover:bg-rose-100 disabled:opacity-50"
                                      >
                                        Cancel
                                      </button>
                                    )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="mt-6 grid gap-4">
                {data.inquiries.length === 0 ? (
                  <div className="rounded-2xl border border-[#DDD6CA] bg-white p-12 text-center text-sm text-[#7A746B]">
                    {lang === "fr"
                      ? "Aucun message client pour le moment."
                      : "No guest inquiries yet."}
                  </div>
                ) : (
                  data.inquiries.map((inq) => {
                    const isBusy = updatingId === `inquiry:${inq.id}`;
                    return (
                      <div
                        key={inq.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DDD6CA] bg-white p-6 shadow-sm sm:flex-row sm:items-start"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-semibold text-[#141414]">
                              {inq.sender_name}
                            </h3>
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                                INQUIRY_STATUS_STYLES[inq.status] ??
                                "border-stone-200 bg-stone-100 text-stone-700"
                              }`}
                            >
                              {inq.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#6F6A62]">
                            {inq.sender_phone}
                            {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                          </p>
                          {inq.subject && (
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6A3A]">
                              {inq.subject}
                            </p>
                          )}
                          <p className="max-w-2xl text-sm leading-relaxed text-[#3A3732]">
                            {inq.message}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-2">
                          {inq.status !== "replied" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleUpdateStatus(
                                  "inquiry",
                                  inq.id,
                                  "replied"
                                )
                              }
                              className="rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                            >
                              Mark Replied
                            </button>
                          )}
                          {inq.status !== "archived" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleUpdateStatus(
                                  "inquiry",
                                  inq.id,
                                  "archived"
                                )
                              }
                              className="rounded-lg border border-[#D6CFC3] bg-[#F9F8F6] px-3.5 py-2 text-xs font-semibold text-[#4A4640] transition hover:bg-[#EFECE6] disabled:opacity-50"
                            >
                              Archive
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
