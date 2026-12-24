"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { formatXaf, type Language } from "@/lib/catalog";
import type { BookingRecord, InquiryRecord } from "@/lib/validation";
import { PalaceCrest } from "./PalaceCrest";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  checked_in: "bg-sky-100 text-sky-900 border-sky-300",
  completed: "bg-slate-200 text-slate-900 border-slate-300",
  cancelled: "bg-rose-100 text-rose-900 border-rose-300",
  new: "bg-amber-100 text-amber-900 border-amber-300",
  in_progress: "bg-sky-100 text-sky-900 border-sky-300",
  replied: "bg-emerald-100 text-emerald-900 border-emerald-300",
  resolved: "bg-slate-200 text-slate-900 border-slate-300",
  archived: "bg-zinc-200 text-zinc-700 border-zinc-300",
};

export function AdminPortal() {
  const [lang, setLang] = useState<Language>("en");
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [kindFilter, setKindFilter] = useState<"all" | "room" | "conference">(
    "all"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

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
              ? "Code PIN de réception invalide."
              : "Invalid Front-Desk PIN.")
        );
        return false;
      }

      setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
      setActivePin(pinToUse);
      return true;
    } catch {
      setAuthError(
        lang === "fr"
          ? "Erreur réseau lors de la connexion au portail."
          : "Network error connecting to Front-Desk server."
      );
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin || !id) return;
    setUpdatingId(`${recordType}:${id}`);
    setActionNotice(null);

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
        setActionNotice(data?.error || "Unable to update status.");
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

      setActionNotice(
        lang === "fr"
          ? `Statut mis à jour : ${nextStatus.replace("_", " ")}`
          : `Status updated to ${nextStatus.replace("_", " ")}`
      );
    } catch {
      setActionNotice("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setPinInput("");
    setBookings([]);
    setInquiries([]);
    setActionNotice(null);
  }

  const kpis = useMemo(() => {
    const projectedRevenueXaf = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((acc, b) => acc + (Number(b.total_xaf) || 0), 0);
    const pendingCount = bookings.filter((b) => b.status === "pending").length;
    const confirmedActiveCount = bookings.filter(
      (b) => b.status === "confirmed" || b.status === "checked_in"
    ).length;
    const conferenceCount = bookings.filter(
      (b) => b.booking_kind === "conference"
    ).length;

    return {
      projectedRevenueXaf,
      pendingCount,
      confirmedActiveCount,
      conferenceCount,
      inquiriesCount: inquiries.length,
    };
  }, [bookings, inquiries]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (kindFilter !== "all" && b.booking_kind !== kindFilter) return false;
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.booking_code.toLowerCase().includes(q) ||
        b.guest_name.toLowerCase().includes(q) ||
        b.guest_phone.toLowerCase().includes(q) ||
        (b.organization ?? "").toLowerCase().includes(q) ||
        b.selection_name.toLowerCase().includes(q)
      );
    });
  }, [bookings, kindFilter, statusFilter, searchQuery]);

  if (!activePin) {
    return (
      <div className="min-h-screen bg-[#1D1417] text-[#F8F6F2] imperial-grain flex flex-col justify-between px-4 py-8">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AA5A] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "fr" ? "Retour au Site Public" : "Back to Public Site"}
          </Link>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "fr" : "en")}
            className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#D4AA5A] cursor-pointer"
          >
            {lang === "en" ? "FR" : "EN"}
          </button>
        </div>

        <div className="max-w-md w-full mx-auto bg-[#F8F6F2] text-[#1D1417] rounded-2xl p-8 shadow-2xl border border-[#B68938]/50">
          <div className="flex flex-col items-center text-center mb-7">
            <PalaceCrest size={56} variant="dark" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#B68938]">
              Eta Palace Hotel · Buea
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#1D1417] mt-1">
              {lang === "fr"
                ? "Portail Réception & Événements"
                : "Front-Desk & Events Portal"}
            </h1>
            <p className="text-xs text-[#5C5350] mt-2">
              {lang === "fr"
                ? "Accès sécurisé pour gérer chambres, conférences 250 places et demandes corporate."
                : "PIN-protected portal for room reservations, 250-seat conference bookings, and corporate inquiries."}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
              >
                {lang === "fr" ? "Code PIN Réception" : "Front-Desk PIN"}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#B68938] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl bg-white border border-[#1D1417]/15 pl-10 pr-4 py-3 text-base font-mono tracking-[0.35em] text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs bg-[#EFECE6] px-3.5 py-2.5 rounded-xl border border-[#1D1417]/10">
              <span className="text-[#5C5350] font-medium">
                Demo Front-Desk PIN:{" "}
                <strong className="font-mono text-[#1D1417]">2370</strong>
              </span>
              <button
                type="button"
                onClick={() => setPinInput("2370")}
                className="text-[#B68938] hover:underline font-semibold cursor-pointer"
              >
                {lang === "fr" ? "Remplir" : "Fill PIN"}
              </button>
            </div>

            {authError && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium"
              >
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pinInput.trim().length < 3}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#1D1417] hover:bg-[#2A1E22] disabled:opacity-50 text-[#F8F6F2] font-semibold text-sm transition cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#D4AA5A]" />
                  {lang === "fr" ? "Vérification..." : "Verifying..."}
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#D4AA5A]" />
                  {lang === "fr"
                    ? "Ouvrir le Tableau de Bord"
                    : "Unlock Front-Desk Dashboard"}
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#F8F6F2]/50">
          Eta Palace Hotel (EPH) · Molyko / Mile 17, Buea, Cameroon
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#1D1417]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-[#1D1417] text-[#F8F6F2] border-b border-[#B68938]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PalaceCrest size={36} variant="dark" />
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                EPH Front-Desk & Events Portal
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AA5A]">
                Eta Palace Hotel · Buea
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 text-xs font-bold text-[#D4AA5A] cursor-pointer"
            >
              {lang === "en" ? "FR" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#D4AA5A] ${loading ? "animate-spin" : ""}`}
              />
              {lang === "fr" ? "Actualiser" : "Refresh"}
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {lang === "fr" ? "Site Public" : "Website"}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-rose-200 text-xs font-semibold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {lang === "fr" ? "Verrouiller" : "Lock"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#1D1417] text-[#F8F6F2] rounded-2xl p-6 border border-[#B68938]/35 shadow-lg">
            <div className="flex items-center justify-between text-[#D4AA5A]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                {lang === "fr" ? "Revenu Projeté" : "Projected Revenue"}
              </span>
              <TrendingUp className="w-4 h-4" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-2">
              {formatXaf(kpis.projectedRevenueXaf, lang)}
            </p>
            <p className="text-xs text-[#F8F6F2]/65 mt-1">
              {bookings.length} {lang === "fr" ? "folios au total" : "total folios"} ·{" "}
              {kpis.conferenceCount}{" "}
              {lang === "fr" ? "conférences" : "conference/events"}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#1D1417]/10 shadow-sm">
            <div className="flex items-center justify-between text-amber-700">
              <span className="text-xs font-semibold uppercase tracking-wider">
                {lang === "fr" ? "En Attente" : "Pending Review"}
              </span>
              <Clock className="w-4 h-4" />
            </div>
            <p className="font-display text-3xl font-bold text-[#1D1417] mt-2">
              {kpis.pendingCount}
            </p>
            <p className="text-xs text-[#5C5350] mt-1">
              {lang === "fr"
                ? "À confirmer par la réception"
                : "Awaiting front-desk confirmation"}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#1D1417]/10 shadow-sm">
            <div className="flex items-center justify-between text-emerald-700">
              <span className="text-xs font-semibold uppercase tracking-wider">
                {lang === "fr"
                  ? "Confirmées / Arrivées"
                  : "Confirmed / Checked-In"}
              </span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="font-display text-3xl font-bold text-[#1D1417] mt-2">
              {kpis.confirmedActiveCount}
            </p>
            <p className="text-xs text-[#5C5350] mt-1">
              {lang === "fr"
                ? "Séjours & salles actifs"
                : "Active room & hall schedules"}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#1D1417]/10 shadow-sm">
            <div className="flex items-center justify-between text-[#2E3B4E]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                {lang === "fr" ? "Demandes Corporate" : "Inquiries Inbox"}
              </span>
              <Inbox className="w-4 h-4" />
            </div>
            <p className="font-display text-3xl font-bold text-[#1D1417] mt-2">
              {kpis.inquiriesCount}
            </p>
            <p className="text-xs text-[#5C5350] mt-1">
              {lang === "fr"
                ? "ONG, entreprises & mariages"
                : "Corporate, NGO & event requests"}
            </p>
          </div>
        </section>

        {actionNotice && (
          <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium flex items-center justify-between">
            <span>{actionNotice}</span>
            <button
              type="button"
              onClick={() => setActionNotice(null)}
              className="text-xs underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Primary View Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D1417]/10 pb-4">
          <div className="inline-flex p-1 rounded-xl bg-[#EFECE6] border border-[#1D1417]/10">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                activeTab === "bookings"
                  ? "bg-[#1D1417] text-[#F8F6F2]"
                  : "text-[#5C5350] hover:text-[#1D1417]"
              }`}
            >
              {lang === "fr" ? "Réservations & Conférences" : "Reservations & Events"}{" "}
              ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                activeTab === "inquiries"
                  ? "bg-[#1D1417] text-[#F8F6F2]"
                  : "text-[#5C5350] hover:text-[#1D1417]"
              }`}
            >
              {lang === "fr" ? "Boîte Demandes" : "Inquiries Inbox"} (
              {inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5C5350] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === "fr"
                      ? "Code, nom, organisation..."
                      : "Search code, guest, org..."
                  }
                  className="rounded-xl bg-white border border-[#1D1417]/15 pl-9 pr-3 py-2 text-xs text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50"
                />
              </div>

              <select
                aria-label="Filter by type"
                value={kindFilter}
                onChange={(e) =>
                  setKindFilter(e.target.value as "all" | "room" | "conference")
                }
                className="rounded-xl bg-white border border-[#1D1417]/15 px-3 py-2 text-xs font-semibold text-[#1D1417]"
              >
                <option value="all">
                  {lang === "fr" ? "Tous Types" : "All Types"}
                </option>
                <option value="room">
                  {lang === "fr" ? "Chambres Uniquement" : "Room Stays Only"}
                </option>
                <option value="conference">
                  {lang === "fr"
                    ? "Conférences / Événements"
                    : "Conference / Event Hall"}
                </option>
              </select>

              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl bg-white border border-[#1D1417]/15 px-3 py-2 text-xs font-semibold text-[#1D1417]"
              >
                <option value="all">
                  {lang === "fr" ? "Tous Statuts" : "All Statuses"}
                </option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="checked_in">Checked In</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings Ledger */}
        {activeTab === "bookings" ? (
          <div className="bg-white rounded-2xl border border-[#1D1417]/10 shadow-sm overflow-hidden">
            {filteredBookings.length === 0 ? (
              <div className="p-12 text-center text-sm text-[#5C5350]">
                {lang === "fr"
                  ? "Aucune réservation ne correspond à vos filtres."
                  : "No reservations match your current filters."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#EFECE6] text-[11px] uppercase tracking-wider text-[#2E3B4E] border-b border-[#1D1417]/10">
                      <th className="py-3.5 px-4 font-semibold">Folio & Type</th>
                      <th className="py-3.5 px-4 font-semibold">
                        Guest & Organization
                      </th>
                      <th className="py-3.5 px-4 font-semibold">
                        Selection & Schedule
                      </th>
                      <th className="py-3.5 px-4 font-semibold">Total (XAF)</th>
                      <th className="py-3.5 px-4 font-semibold">Status</th>
                      <th className="py-3.5 px-4 font-semibold text-right">
                        Quick Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D1417]/10 text-sm">
                    {filteredBookings.map((b) => {
                      const isConference = b.booking_kind === "conference";
                      const busy = updatingId === `booking:${b.id}`;
                      return (
                        <tr
                          key={b.id ?? b.booking_code}
                          className="hover:bg-[#F8F6F2]/70 transition align-top"
                        >
                          <td className="py-4 px-4 whitespace-nowrap">
                            <p className="font-mono font-bold text-[#1D1417]">
                              {b.booking_code}
                            </p>
                            <span
                              className={`mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                isConference
                                  ? "bg-[#1D1417] text-[#D4AA5A]"
                                  : "bg-[#2E3B4E]/12 text-[#2E3B4E]"
                              }`}
                            >
                              {isConference ? (
                                <>
                                  <Building2 className="w-3 h-3" />
                                  Conference/Event
                                </>
                              ) : (
                                <>
                                  <BedDouble className="w-3 h-3" />
                                  Room Stay
                                </>
                              )}
                            </span>
                          </td>

                          <td className="py-4 px-4">
                            <p className="font-semibold text-[#1D1417]">
                              {b.guest_name}
                            </p>
                            {b.organization && (
                              <span className="mt-1 inline-flex items-center px-2 py-0.5 rounded-md bg-[#B68938]/15 border border-[#B68938]/35 text-[#7a5818] text-[11px] font-semibold">
                                {b.organization}
                              </span>
                            )}
                            <p className="text-xs text-[#5C5350] mt-1">
                              {b.guest_phone}
                              {b.guest_email ? ` · ${b.guest_email}` : ""}
                            </p>
                            <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#EFECE6] text-[#2E3B4E]">
                              {b.preferred_language}
                            </span>
                          </td>

                          <td className="py-4 px-4">
                            <p className="font-medium text-[#1D1417]">
                              {b.selection_name}
                            </p>
                            <p className="text-xs text-[#5C5350] mt-1 font-mono">
                              {b.check_in}
                              {b.check_out ? ` → ${b.check_out}` : ""} (
                              {b.nights_or_days}{" "}
                              {isConference ? "day(s)" : "night(s)"})
                            </p>
                            <p className="text-xs text-[#5C5350] mt-0.5 inline-flex items-center gap-1">
                              <Users className="w-3 h-3 text-[#B68938]" />
                              {b.guests} guest(s)
                            </p>
                            {b.special_requests && (
                              <p className="text-xs text-[#2E3B4E] italic mt-1 max-w-xs">
                                &ldquo;{b.special_requests}&rdquo;
                              </p>
                            )}
                          </td>

                          <td className="py-4 px-4 whitespace-nowrap">
                            <p className="font-display text-base font-bold text-[#1D1417]">
                              {formatXaf(b.total_xaf, lang)}
                            </p>
                            <p className="text-[11px] text-[#5C5350]">
                              {formatXaf(b.unit_price_xaf, lang)} /{" "}
                              {isConference ? "day" : "night"}
                            </p>
                          </td>

                          <td className="py-4 px-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border capitalize ${
                                STATUS_STYLES[b.status] ?? STATUS_STYLES.pending
                              }`}
                            >
                              {b.status.replace("_", " ")}
                            </span>
                          </td>

                          <td className="py-4 px-4 text-right whitespace-nowrap">
                            {b.id && (
                              <div className="inline-flex flex-wrap justify-end gap-1.5 max-w-[230px]">
                                <button
                                  type="button"
                                  disabled={busy || b.status === "confirmed"}
                                  onClick={() =>
                                    handleStatusUpdate(
                                      "booking",
                                      b.id!,
                                      "confirmed"
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || b.status === "checked_in"}
                                  onClick={() =>
                                    handleStatusUpdate(
                                      "booking",
                                      b.id!,
                                      "checked_in"
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer"
                                >
                                  Check In
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || b.status === "completed"}
                                  onClick={() =>
                                    handleStatusUpdate(
                                      "booking",
                                      b.id!,
                                      "completed"
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-[#2E3B4E] hover:bg-[#1D1417] disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer"
                                >
                                  Complete
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || b.status === "cancelled"}
                                  onClick={() =>
                                    handleStatusUpdate(
                                      "booking",
                                      b.id!,
                                      "cancelled"
                                    )
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1"
                                >
                                  <XCircle className="w-3 h-3" />
                                  Cancel
                                </button>
                              </div>
                            )}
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
          /* Corporate & Guest Inquiries Inbox */
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center text-sm text-[#5C5350] border border-[#1D1417]/10">
                {lang === "fr"
                  ? "Aucune demande reçue pour le moment."
                  : "No corporate or guest inquiries yet."}
              </div>
            ) : (
              inquiries.map((inq) => {
                const busy = updatingId === `inquiry:${inq.id}`;
                return (
                  <article
                    key={inq.id}
                    className="bg-white rounded-2xl p-6 border border-[#1D1417]/10 shadow-sm flex flex-col lg:flex-row lg:items-start justify-between gap-5"
                  >
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${
                            STATUS_STYLES[inq.status] ?? STATUS_STYLES.new
                          }`}
                        >
                          {inq.status.replace("_", " ")}
                        </span>
                        <h3 className="font-display text-xl font-semibold text-[#1D1417]">
                          {inq.subject}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C5350]">
                        <span className="font-semibold text-[#1D1417]">
                          {inq.sender_name}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-[#B68938]" />
                          {inq.sender_phone}
                        </span>
                        {inq.sender_email && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-[#B68938]" />
                            {inq.sender_email}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-[#2E3B4E] leading-relaxed pt-1">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={busy || inq.status === "replied"}
                        onClick={() =>
                          handleStatusUpdate("inquiry", inq.id, "replied")
                        }
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Mark Replied
                      </button>
                      <button
                        type="button"
                        disabled={busy || inq.status === "resolved"}
                        onClick={() =>
                          handleStatusUpdate("inquiry", inq.id, "resolved")
                        }
                        className="px-3.5 py-2 rounded-xl bg-[#2E3B4E] hover:bg-[#1D1417] disabled:opacity-35 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Resolve
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}
