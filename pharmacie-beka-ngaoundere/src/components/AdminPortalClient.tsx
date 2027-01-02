"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Inbox,
  KeyRound,
  LogOut,
  Pill,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, DEMO_ADMIN_PIN, formatXaf } from "@/lib/catalog";

interface DashboardBooking {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

interface DashboardInquiry {
  id: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

interface NormalizedDashboard {
  bookings: DashboardBooking[];
  inquiries: DashboardInquiry[];
}

function normalizeDashboardPayload(raw: unknown): NormalizedDashboard {
  if (!raw || typeof raw !== "object") {
    return { bookings: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const bookingsCandidate =
    obj.records ?? obj.bookings ?? obj.orders ?? obj.studio_records ?? [];
  const inquiriesCandidate =
    obj.inquiries ?? obj.business_inquiries ?? obj.messages ?? [];

  return {
    bookings: Array.isArray(bookingsCandidate)
      ? (bookingsCandidate as DashboardBooking[])
      : [],
    inquiries: Array.isArray(inquiriesCandidate)
      ? (inquiriesCandidate as DashboardInquiry[])
      : [],
  };
}

const BOOKING_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée / En préparation" },
  { value: "completed", label: "Prête / Délivrée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "reviewed", label: "En cours de vérification" },
  { value: "resolved", label: "Traitée / Répondue" },
] as const;

function getBadgeStyle(status?: string): string {
  const s = (status || "pending").toLowerCase();
  if (s === "completed" || s === "resolved") {
    return "bg-emerald-100 text-[#064E3B] border-emerald-200";
  }
  if (s === "confirmed" || s === "reviewed") {
    return "bg-teal-50 text-teal-800 border-teal-200";
  }
  if (s === "cancelled") {
    return "bg-rose-50 text-rose-700 border-rose-200";
  }
  return "bg-amber-50 text-amber-800 border-amber-200";
}

function getStatusFrenchLabel(status?: string): string {
  const s = (status || "pending").toLowerCase();
  const map: Record<string, string> = {
    pending: "En attente",
    confirmed: "Confirmée",
    completed: "Délivrée",
    cancelled: "Annulée",
    new: "Nouvelle",
    reviewed: "En vérification",
    resolved: "Traitée",
  };
  return map[s] || status || "En attente";
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<NormalizedDashboard>({
    bookings: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setAuthError(payload.error || "Code PIN incorrect.");
        return;
      }

      setDashboard(normalizeDashboardPayload(payload.data));
      setActivePin(pinToUse);
    } catch {
      setAuthError("Erreur réseau lors de la connexion au portail officine.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setToast(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setToast(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      setDashboard((prev) => {
        if (recordType === "booking") {
          return {
            ...prev,
            bookings: prev.bookings.map((b) =>
              b.id === id ? { ...b, status: newStatus } : b
            ),
          };
        }
        return {
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status: newStatus } : inq
          ),
        };
      });

      setToast("Statut mis à jour avec succès.");
      setTimeout(() => setToast(null), 2500);
    } catch {
      setToast("Erreur réseau pendant la mise à jour.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const filteredBookings = useMemo(() => {
    if (statusFilter === "all") return dashboard.bookings;
    return dashboard.bookings.filter(
      (b) => (b.status || "pending").toLowerCase() === statusFilter
    );
  }, [dashboard.bookings, statusFilter]);

  const stats = useMemo(() => {
    const pendingOrders = dashboard.bookings.filter(
      (b) => (b.status || "pending").toLowerCase() === "pending"
    ).length;
    const completedOrders = dashboard.bookings.filter(
      (b) => (b.status || "").toLowerCase() === "completed"
    ).length;
    const totalXaf = dashboard.bookings.reduce(
      (acc, b) => acc + (typeof b.total_xaf === "number" ? b.total_xaf : 0),
      0
    );
    return {
      totalOrders: dashboard.bookings.length,
      pendingOrders,
      completedOrders,
      totalInquiries: dashboard.inquiries.length,
      totalXaf,
    };
  }, [dashboard]);

  if (!activePin) {
    return (
      <div className="min-h-screen bg-[#F8FAF9] px-4 py-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-emerald-950/12 bg-white p-8 apothecary-shadow">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064E3B] text-white">
              <Pill className="h-6 w-6 text-[#10B981]" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52675F] hover:text-[#064E3B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>

          <h1 className="font-editorial mt-6 text-2xl font-semibold text-[#064E3B]">
            Portail Officine — Staff
          </h1>
          <p className="mt-2 text-sm text-[#52675F]">
            Accès sécurisé de la <strong>{BUSINESS_NAME}</strong> pour gérer les
            ordonnances, commandes et vérifications de stock.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchDashboard(pin);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#354E45]">
                Code PIN Pharmacien / Staff
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52675F]" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Saisissez le code PIN"
                  className="w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] py-3 pl-10 pr-4 font-mono text-sm tracking-widest text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#04382B] disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4" />
              {loading ? "Vérification..." : "Ouvrir le tableau de bord"}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-[#C59B5F]/35 bg-[#F8FAF9] p-3.5 text-center text-xs text-[#52675F]">
            Code PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => {
                setPin(DEMO_ADMIN_PIN);
                fetchDashboard(DEMO_ADMIN_PIN);
              }}
              className="font-mono font-bold text-[#064E3B] underline decoration-[#C59B5F] underline-offset-2"
            >
              {DEMO_ADMIN_PIN}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241D]">
      <header className="border-b border-emerald-950/10 bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Pill className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-white">
                {BUSINESS_NAME} — Portail Staff
              </h1>
              <p className="text-xs text-emerald-200/80">
                Gestion des ordonnances, commandes et disponibilités · Ngaoundéré
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#064E3B] transition hover:bg-emerald-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Verrouiller
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-[#064E3B]">
            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52675F]">
              Commandes &amp; Ordonnances
            </p>
            <p className="mt-2 text-3xl font-bold text-[#064E3B]">
              {stats.totalOrders}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52675F]">
              En attente de préparation
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-700">
              {stats.pendingOrders}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52675F]">
              Demandes Stock / Mutuelles
            </p>
            <p className="mt-2 text-3xl font-bold text-[#064E3B]">
              {stats.totalInquiries}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-950/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#52675F]">
              Volume indicatif
            </p>
            <p className="mt-2 text-2xl font-bold text-[#064E3B]">
              {formatXaf(stats.totalXaf)}
            </p>
          </div>
        </div>

        {/* Tabs & Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-emerald-950/12 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "bookings"
                  ? "bg-[#064E3B] text-white"
                  : "text-[#52675F] hover:text-[#064E3B]"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Commandes ({dashboard.bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#064E3B] text-white"
                  : "text-[#52675F] hover:text-[#064E3B]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Disponibilités &amp; Mutuelles ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-full border border-emerald-950/15 bg-white px-4 py-2 text-xs font-semibold text-[#354E45] focus:border-[#064E3B] focus:outline-none"
            >
              <option value="all">Tous les statuts</option>
              {BOOKING_STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Table / Cards Content */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredBookings.length === 0 ? (
              <div className="rounded-2xl border border-emerald-950/10 bg-white p-10 text-center text-sm text-[#52675F]">
                Aucune commande ou ordonnance enregistrée dans cette vue.
              </div>
            ) : (
              filteredBookings.map((booking) => {
                const isUpdating = updatingKey === `booking:${booking.id}`;
                return (
                  <div
                    key={booking.id}
                    className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#064E3B]">
                            {booking.reference_code || booking.id}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                              booking.status
                            )}`}
                          >
                            {getStatusFrenchLabel(booking.status)}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#0F241D]">
                          {booking.customer_name || "Patient"} ·{" "}
                          <span className="font-normal text-[#52675F]">
                            {booking.customer_phone || "—"}
                          </span>
                        </p>
                        <p className="mt-1 text-sm text-[#354E45]">
                          {booking.summary || "Commande officinale"}
                        </p>
                        <p className="mt-1.5 text-xs text-[#52675F]">
                          Retrait : {booking.scheduled_date || "—"}{" "}
                          {booking.scheduled_time
                            ? `à ${booking.scheduled_time}`
                            : ""}
                          {typeof booking.total_xaf === "number"
                            ? ` · ${formatXaf(booking.total_xaf)}`
                            : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={(booking.status || "pending").toLowerCase()}
                          disabled={isUpdating}
                          onChange={(e) =>
                            handleStatusUpdate(
                              "booking",
                              booking.id,
                              e.target.value
                            )
                          }
                          className="rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#064E3B] focus:outline-none disabled:opacity-60"
                        >
                          {BOOKING_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-emerald-950/10 bg-white p-10 text-center text-sm text-[#52675F]">
                Aucune demande de disponibilité ou mutuelle pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq) => {
                const isUpdating = updatingKey === `inquiry:${inq.id}`;
                return (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="max-w-3xl">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-bold text-[#064E3B]">
                            {inq.customer_name || "Client"}
                          </span>
                          <span className="text-xs text-[#52675F]">
                            {inq.customer_phone || "—"}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                              inq.status || "new"
                            )}`}
                          >
                            {getStatusFrenchLabel(inq.status || "new")}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#354E45]">
                          {inq.message || "—"}
                        </p>
                      </div>

                      <select
                        value={(inq.status || "new").toLowerCase()}
                        disabled={isUpdating}
                        onChange={(e) =>
                          handleStatusUpdate("inquiry", inq.id, e.target.value)
                        }
                        className="rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#064E3B] focus:outline-none disabled:opacity-60"
                      >
                        {INQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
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
