"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Inbox,
  KeyRound,
  LogOut,
  Mail,
  Phone,
  Plane,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  HOTEL_CONTACT,
  STATUS_LABELS,
  formatCurrencyPair,
  formatEur,
  formatXaf,
  type Currency,
  type Lang,
} from "@/lib/hotel-data";

interface AdminRecord {
  id: string;
  reference_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  service_name?: string | null;
  scheduled_date?: string | null;
  amount_xaf?: number | null;
  status: string;
  notes?: string | null;
  created_at?: string | null;
  metadata?: {
    room_name_fr?: string;
    room_name_en?: string;
    check_in?: string;
    check_out?: string;
    nights?: number;
    guests?: number;
    airport_transfer?: boolean;
    flight_number?: string | null;
  } | null;
}

interface AdminInquiry {
  id: string;
  sender_name: string;
  sender_phone?: string | null;
  sender_email?: string | null;
  subject?: string | null;
  message: string;
  status?: string | null;
  created_at?: string | null;
}

export default function AdminPortal() {
  const [lang, setLang] = useState<Lang>("fr");
  const [currency, setCurrency] = useState<Currency>("XAF");
  const [pin, setPin] = useState<string>("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  const isFr = lang === "fr";

  const fetchDashboard = async (pinToUse: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(
          json.error ??
            (isFr ? "Code PIN incorrect." : "Invalid Reception PIN.")
        );
        return;
      }
      setActivePin(pinToUse);
      setRecords((json.records ?? []) as AdminRecord[]);
      setInquiries((json.inquiries ?? []) as AdminInquiry[]);
    } catch {
      setError(
        isFr
          ? "Erreur réseau lors de la connexion."
          : "Network error while authenticating."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  };

  const handleStatusUpdate = async (recordId: string, nextStatus: string) => {
    if (!activePin) return;
    setUpdatingId(recordId);
    try {
      const res = await fetch("/api/admin/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_id: recordId,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setRecords((prev) =>
          prev.map((r) =>
            r.id === recordId ? { ...r, status: nextStatus } : r
          )
        );
      } else {
        setError(
          json.error ??
            (isFr
              ? "Échec de la mise à jour du statut."
              : "Failed to update status.")
        );
      }
    } catch {
      setError(
        isFr
          ? "Erreur réseau lors de la mise à jour."
          : "Network error while updating status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const kpis = useMemo(() => {
    const totalBookings = records.length;
    const activeConfirmed = records.filter(
      (r) => r.status === "confirmed" || r.status === "checked_in"
    ).length;
    const totalRevenueXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.amount_xaf) || 0), 0);
    const transferCount = records.filter(
      (r) => r.metadata?.airport_transfer === true
    ).length;
    return {
      totalBookings,
      activeConfirmed,
      totalRevenueXaf,
      transferCount,
      totalInquiries: inquiries.length,
    };
  }, [records, inquiries]);

  const revenueFormatted = formatCurrencyPair(
    kpis.totalRevenueXaf,
    currency,
    lang
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141D29]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#BA9146]/25 bg-[#141D29] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-[#EFEAE0] transition-colors hover:border-[#D7B676] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isFr ? "Site Hôtel" : "Hotel Site"}</span>
            </Link>
            <div>
              <div className="font-editorial text-lg font-semibold leading-none tracking-wide text-white sm:text-xl">
                LA PRINCIPAUTÉ · {isFr ? "PORTAIL RÉCEPTION" : "RECEPTION PORTAL"}
              </div>
              <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#D7B676]">
                Rue Koloko, Bonapriso · Douala
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* FR | EN */}
            <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 ${
                  lang === "fr"
                    ? "bg-[#FAF8F4] text-[#141D29]"
                    : "text-[#EFEAE0]/70"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 ${
                  lang === "en"
                    ? "bg-[#FAF8F4] text-[#141D29]"
                    : "text-[#EFEAE0]/70"
                }`}
              >
                EN
              </button>
            </div>

            {/* XAF | EUR */}
            <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurrency("XAF")}
                className={`rounded-full px-2.5 py-1 ${
                  currency === "XAF"
                    ? "bg-[#BA9146] text-white"
                    : "text-[#EFEAE0]/70"
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`rounded-full px-2.5 py-1 ${
                  currency === "EUR"
                    ? "bg-[#BA9146] text-white"
                    : "text-[#EFEAE0]/70"
                }`}
              >
                EUR
              </button>
            </div>

            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#EFEAE0] hover:border-[#D7B676]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  <span className="hidden sm:inline">
                    {isFr ? "Actualiser" : "Refresh"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setPin("");
                    setRecords([]);
                    setInquiries([]);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#EFEAE0] hover:bg-rose-600/80"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">
                    {isFr ? "Quitter" : "Sign Out"}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!activePin ? (
          <div className="mx-auto mt-8 max-w-md rounded-3xl border border-[#BA9146]/30 bg-white p-8 shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#141D29] text-[#D7B676]">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="font-editorial mt-5 text-center text-3xl font-semibold text-[#141D29]">
              {isFr ? "Accès Réception & Direction" : "Reception & Owner Access"}
            </h1>
            <p className="mt-2 text-center text-sm text-[#5F6875]">
              {isFr
                ? "Saisissez votre code PIN pour gérer les réservations directes, transferts aéroport DLA et demandes corporate."
                : "Enter your PIN to manage direct bookings, DLA airport transfers, and corporate inquiries."}
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                  {isFr ? "Code PIN Réception" : "Reception PIN"}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-[#141D29]/20 bg-[#FAF8F4] px-4 py-3 text-center font-mono text-xl tracking-[0.35em] text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-center text-xs font-medium text-rose-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#141D29] py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#BA9146] disabled:opacity-60"
              >
                {loading
                  ? isFr
                    ? "Vérification..."
                    : "Authenticating..."
                  : isFr
                    ? "Ouvrir le Tableau de Bord"
                    : "Open Reception Dashboard"}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#BA9146]/30 bg-[#EFEAE0] px-4 py-3 text-xs">
              <span className="font-medium text-[#141D29]">
                {isFr
                  ? `Code PIN Démo : ${HOTEL_CONTACT.demoPin}`
                  : `Demo PIN: ${HOTEL_CONTACT.demoPin}`}
              </span>
              <button
                type="button"
                onClick={() => setPin(HOTEL_CONTACT.demoPin)}
                className="rounded-full bg-[#141D29] px-3 py-1 text-[11px] font-semibold text-[#FAF8F4] hover:bg-[#BA9146]"
              >
                {isFr ? "Remplir" : "Fill PIN"}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#141D29]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                  <span>{isFr ? "Réservations Directes" : "Direct Bookings"}</span>
                  <CalendarCheck className="h-4 w-4 text-[#BA9146]" />
                </div>
                <div className="mt-3 text-3xl font-bold text-[#141D29]">
                  {kpis.totalBookings}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#5F6875]">
                  <Plane className="h-3.5 w-3.5 text-[#BA9146]" />
                  <span>
                    {kpis.transferCount}{" "}
                    {isFr ? "avec navette DLA" : "with DLA transfer"}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#141D29]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                  <span>
                    {isFr ? "Séjours Confirmés / Actifs" : "Confirmed / Checked In"}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="mt-3 text-3xl font-bold text-[#141D29]">
                  {kpis.activeConfirmed}
                </div>
                <div className="mt-1 text-xs text-emerald-700">
                  {isFr ? "Suivi réception en direct" : "Live front-desk status"}
                </div>
              </div>

              <div className="rounded-2xl border border-[#BA9146]/35 bg-[#141D29] p-5 text-[#FAF8F4] shadow-sm">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#D7B676]">
                  <span>
                    {isFr ? "Chiffre Direct (XAF / EUR)" : "Direct Revenue (XAF / EUR)"}
                  </span>
                  <TrendingUp className="h-4 w-4 text-[#D7B676]" />
                </div>
                <div className="mt-3 text-2xl font-bold text-white">
                  {revenueFormatted.primary}
                </div>
                <div className="mt-1 text-xs font-medium text-[#D7B676]">
                  {revenueFormatted.secondary} ·{" "}
                  {isFr ? "Hors annulées" : "Excl. cancelled"}
                </div>
              </div>

              <div className="rounded-2xl border border-[#141D29]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                  <span>
                    {isFr ? "Demandes Corporate" : "Corporate Inquiries"}
                  </span>
                  <Inbox className="h-4 w-4 text-[#BA9146]" />
                </div>
                <div className="mt-3 text-3xl font-bold text-[#141D29]">
                  {kpis.totalInquiries}
                </div>
                <div className="mt-1 text-xs text-[#5F6875]">
                  {isFr ? "Boîte de réception direction" : "Management inbox"}
                </div>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-[#141D29]/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  activeTab === "bookings"
                    ? "bg-[#141D29] text-[#FAF8F4]"
                    : "bg-[#EFEAE0] text-[#141D29]/75 hover:text-[#141D29]"
                }`}
              >
                {isFr
                  ? `Réservations (${records.length})`
                  : `Reservations (${records.length})`}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                  activeTab === "inquiries"
                    ? "bg-[#141D29] text-[#FAF8F4]"
                    : "bg-[#EFEAE0] text-[#141D29]/75 hover:text-[#141D29]"
                }`}
              >
                {isFr
                  ? `Demandes & Corporate (${inquiries.length})`
                  : `Inquiries Inbox (${inquiries.length})`}
              </button>
            </div>

            {/* Bookings Table */}
            {activeTab === "bookings" ? (
              <div className="overflow-hidden rounded-3xl border border-[#141D29]/10 bg-white shadow-xs">
                {records.length === 0 ? (
                  <div className="p-10 text-center text-sm text-[#5F6875]">
                    {isFr
                      ? "Aucune réservation enregistrée pour le moment."
                      : "No reservations recorded yet."}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#141D29]/10 bg-[#FAF8F4] text-[11px] font-semibold uppercase tracking-wider text-[#5F6875]">
                          <th className="px-5 py-3.5">
                            {isFr ? "Référence" : "Reference"}
                          </th>
                          <th className="px-5 py-3.5">
                            {isFr ? "Client" : "Guest"}
                          </th>
                          <th className="px-5 py-3.5">
                            {isFr ? "Chambre & Dates" : "Room & Dates"}
                          </th>
                          <th className="px-5 py-3.5">
                            {isFr ? "Montant (XAF / EUR)" : "Amount (XAF / EUR)"}
                          </th>
                          <th className="px-5 py-3.5">
                            {isFr ? "Statut" : "Status"}
                          </th>
                          <th className="px-5 py-3.5 text-right">
                            {isFr ? "Actions Rapides" : "Quick Actions"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#141D29]/10">
                        {records.map((rec) => {
                          const st =
                            STATUS_LABELS[rec.status] ?? STATUS_LABELS.pending;
                          const amount = Number(rec.amount_xaf) || 0;
                          const hasTransfer =
                            rec.metadata?.airport_transfer === true;

                          return (
                            <tr
                              key={rec.id}
                              className="transition-colors hover:bg-[#FAF8F4]/70"
                            >
                              <td className="px-5 py-4 align-top">
                                <div className="font-mono text-xs font-bold text-[#141D29]">
                                  {rec.reference_code}
                                </div>
                                {hasTransfer && (
                                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#BA9146]/40 bg-[#EFEAE0] px-2.5 py-0.5 text-[10px] font-semibold text-[#141D29]">
                                    <Plane className="h-3 w-3 text-[#BA9146]" />
                                    {isFr ? "Navette DLA" : "DLA Transfer"}
                                    {rec.metadata?.flight_number
                                      ? ` · ${rec.metadata.flight_number}`
                                      : ""}
                                  </span>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <div className="font-semibold text-[#141D29]">
                                  {rec.customer_name}
                                </div>
                                <div className="mt-0.5 text-xs text-[#5F6875]">
                                  {rec.customer_phone}
                                </div>
                                {rec.customer_email && (
                                  <div className="text-xs text-[#5F6875]">
                                    {rec.customer_email}
                                  </div>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <div className="font-medium text-[#141D29]">
                                  {isFr
                                    ? rec.metadata?.room_name_fr ??
                                      rec.service_name ??
                                      "—"
                                    : rec.metadata?.room_name_en ??
                                      rec.service_name ??
                                      "—"}
                                </div>
                                <div className="mt-0.5 text-xs text-[#5F6875]">
                                  {rec.metadata?.check_in
                                    ? `${rec.metadata.check_in} → ${rec.metadata.check_out ?? ""} (${rec.metadata.nights ?? 1}n)`
                                    : rec.scheduled_date ?? "—"}
                                </div>
                                {rec.notes && (
                                  <div className="mt-1 max-w-xs text-[11px] italic text-[#5F6875]">
                                    “{rec.notes}”
                                  </div>
                                )}
                              </td>

                              <td className="px-5 py-4 align-top">
                                <div className="font-bold text-[#141D29]">
                                  {formatXaf(amount, lang)}
                                </div>
                                <div className="text-xs font-medium text-[#BA9146]">
                                  ~{formatEur(amount)}
                                </div>
                              </td>

                              <td className="px-5 py-4 align-top">
                                <span
                                  className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${st.colorClass}`}
                                >
                                  {isFr ? st.fr : st.en}
                                </span>
                              </td>

                              <td className="px-5 py-4 text-right align-top">
                                <div className="flex flex-wrap justify-end gap-1.5">
                                  {rec.status !== "confirmed" && (
                                    <button
                                      type="button"
                                      disabled={updatingId === rec.id}
                                      onClick={() =>
                                        handleStatusUpdate(rec.id, "confirmed")
                                      }
                                      className="rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                                    >
                                      {isFr ? "Confirmer" : "Confirm"}
                                    </button>
                                  )}
                                  {rec.status !== "checked_in" && (
                                    <button
                                      type="button"
                                      disabled={updatingId === rec.id}
                                      onClick={() =>
                                        handleStatusUpdate(rec.id, "checked_in")
                                      }
                                      className="rounded-full bg-sky-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
                                    >
                                      Check-in
                                    </button>
                                  )}
                                  {rec.status !== "completed" && (
                                    <button
                                      type="button"
                                      disabled={updatingId === rec.id}
                                      onClick={() =>
                                        handleStatusUpdate(rec.id, "completed")
                                      }
                                      className="rounded-full bg-[#141D29] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#1F2C3D] disabled:opacity-50"
                                    >
                                      {isFr ? "Terminer" : "Complete"}
                                    </button>
                                  )}
                                  {rec.status !== "cancelled" && (
                                    <button
                                      type="button"
                                      disabled={updatingId === rec.id}
                                      onClick={() =>
                                        handleStatusUpdate(rec.id, "cancelled")
                                      }
                                      className="rounded-full border border-rose-300 bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-800 hover:bg-rose-100 disabled:opacity-50"
                                    >
                                      {isFr ? "Annuler" : "Cancel"}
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
              </div>
            ) : (
              /* Inquiries Inbox */
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl border border-[#141D29]/10 bg-white p-10 text-center text-sm text-[#5F6875]">
                    {isFr
                      ? "Aucune demande corporate ou message reçu pour le moment."
                      : "No corporate inquiries received yet."}
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <article
                      key={inq.id}
                      className="rounded-2xl border border-[#141D29]/10 bg-white p-6 shadow-xs"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#141D29]/10 pb-3">
                        <div>
                          <div className="inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#BA9146]" />
                            <h3 className="font-semibold text-[#141D29]">
                              {inq.subject ??
                                (isFr ? "Demande Client" : "Guest Inquiry")}
                            </h3>
                          </div>
                          <p className="mt-0.5 text-xs font-medium text-[#5F6875]">
                            {inq.sender_name}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#5F6875]">
                          {inq.sender_phone && (
                            <span className="inline-flex items-center gap-1 font-medium text-[#141D29]">
                              <Phone className="h-3.5 w-3.5 text-[#BA9146]" />
                              {inq.sender_phone}
                            </span>
                          )}
                          {inq.sender_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-[#BA9146]" />
                              {inq.sender_email}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#141D29]/85">
                        {inq.message}
                      </p>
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
