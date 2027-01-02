"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/hotel-data";

interface StudioRecord {
  id: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface BusinessInquiry {
  id: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardData {
  records?: StudioRecord[];
  bookings?: StudioRecord[];
  inquiries?: BusinessInquiry[];
}

const BOOKING_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "checked_in", label: "Check-in" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "contacted", label: "Contactée" },
  { value: "resolved", label: "Traitée" },
] as const;

export default function AdminPortalPage() {
  const [pin, setPin] = useState<string>("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [records, setRecords] = useState<StudioRecord[]>([]);
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);

  const loadDashboard = async (staffPin: string, isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: staffPin }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN invalide.");
        if (!isRefresh) setActivePin(null);
        return;
      }

      const data = (payload.data ?? {}) as DashboardData;
      const loadedRecords = Array.isArray(data.records)
        ? data.records
        : Array.isArray(data.bookings)
          ? data.bookings
          : [];
      const loadedInquiries = Array.isArray(data.inquiries)
        ? data.inquiries
        : [];

      setRecords(loadedRecords);
      setInquiries(loadedInquiries);
      setActivePin(staffPin);
    } catch {
      setError("Erreur réseau lors de la connexion au portail équipe.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    void loadDashboard(pin.trim());
  };

  const handleUpdateStatus = async (
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) => {
    if (!activePin) return;
    setUpdatingId(id);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      } else {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  };

  const totalRevenueXaf = records
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter(
    (r) => r.status === "confirmed" || r.status === "checked_in"
  ).length;

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#14213D]">
      {/* Top Bar */}
      <header className="bg-[#14213D] text-[#F9F8F5] border-b border-[#C59B5F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-[#DFC394] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour au site
            </Link>
            <span className="text-white/25">|</span>
            <span className="font-display text-lg font-semibold text-white">
              {BUSINESS_NAME} · Portail Équipe
            </span>
          </div>

          {activePin && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => void loadDashboard(activePin, true)}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
              <button
                type="button"
                onClick={() => {
                  setActivePin(null);
                  setPin("");
                  setRecords([]);
                  setInquiries([]);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A3412] hover:bg-[#7C280C] px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {!activePin ? (
          <div className="max-w-md mx-auto rounded-3xl bg-white p-8 shadow-xl border border-[#14213D]/10">
            <div className="h-12 w-12 rounded-2xl bg-[#14213D] text-[#DFC394] flex items-center justify-center mb-5">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A3412]">
              Accès Réception & Direction
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#14213D] mt-1">
              Portail Équipe Christine Hôtel
            </h1>
            <p className="mt-2 text-sm text-[#14213D]/70">
              Saisissez votre code PIN staff pour gérer les réservations et les
              demandes de colloques ou cérémonies.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff_pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                >
                  Code PIN Équipe
                </label>
                <div className="relative">
                  <KeyRound className="h-4 w-4 text-[#14213D]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="staff_pin"
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="••••"
                    className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 pl-10 pr-4 py-3 text-base tracking-[0.3em] text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] hover:bg-[#0E182E] disabled:opacity-60 text-white font-semibold py-3.5 px-5 text-sm transition-colors cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  "Ouvrir le Tableau de Bord"
                )}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t border-[#14213D]/10 flex items-center justify-between text-xs text-[#14213D]/65">
              <span>Accès démonstration :</span>
              <button
                type="button"
                onClick={() => {
                  setPin(DEMO_ADMIN_PIN);
                  void loadDashboard(DEMO_ADMIN_PIN);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F9F8F5] hover:bg-[#C59B5F]/20 border border-[#C59B5F]/50 px-3 py-1 font-mono font-semibold text-[#14213D] cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-[#9A3412]" />
                PIN démo : {DEMO_ADMIN_PIN}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white p-5 border border-[#14213D]/10 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-[#14213D]/55 font-semibold">
                  Réservations totales
                </p>
                <p className="font-display text-4xl font-semibold text-[#14213D] mt-1">
                  {records.length}
                </p>
                <p className="text-xs text-[#9A3412] mt-1">
                  {pendingCount} en attente · {confirmedCount} confirmées/en cours
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 border border-[#14213D]/10 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-[#14213D]/55 font-semibold">
                  Volume estimé (actifs)
                </p>
                <p className="font-display text-3xl font-semibold text-[#14213D] mt-1">
                  {formatXaf(totalRevenueXaf)}
                </p>
                <p className="text-xs text-[#14213D]/55 mt-1">
                  Hors réservations annulées
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 border border-[#14213D]/10 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-[#14213D]/55 font-semibold">
                  Demandes Groupes & Colloques
                </p>
                <p className="font-display text-4xl font-semibold text-[#14213D] mt-1">
                  {inquiries.length}
                </p>
                <p className="text-xs text-[#14213D]/55 mt-1">
                  Université, familles & cérémonies
                </p>
              </div>
              <div className="rounded-2xl bg-[#14213D] text-white p-5 border border-[#C59B5F]/30 shadow-sm">
                <p className="text-xs uppercase tracking-wider text-[#DFC394] font-semibold">
                  Statut Système
                </p>
                <p className="font-display text-2xl font-semibold text-white mt-2 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  Connecté en direct
                </p>
                <p className="text-xs text-white/65 mt-1">
                  Christine Hôtel — Foto-Fialah
                </p>
              </div>
            </div>

            {error && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-[#14213D]/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === "bookings"
                    ? "bg-[#14213D] text-white"
                    : "bg-white text-[#14213D]/75 border border-[#14213D]/10 hover:bg-[#F1EFE9]"
                }`}
              >
                <Calendar className="h-4 w-4" />
                Réservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === "inquiries"
                    ? "bg-[#14213D] text-white"
                    : "bg-white text-[#14213D]/75 border border-[#14213D]/10 hover:bg-[#F1EFE9]"
                }`}
              >
                <Inbox className="h-4 w-4" />
                Demandes Groupes ({inquiries.length})
              </button>
            </div>

            {/* Bookings List */}
            {activeTab === "bookings" ? (
              records.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center border border-[#14213D]/10 text-sm text-[#14213D]/60">
                  Aucune réservation enregistrée pour le moment.
                </div>
              ) : (
                <div className="space-y-4">
                  {records.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-white p-5 sm:p-6 border border-[#14213D]/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#9A3412] bg-[#9A3412]/10 px-2.5 py-0.5 rounded-md">
                            {item.reference_code}
                          </span>
                          <span className="font-semibold text-[#14213D]">
                            {item.customer_name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#14213D]/65">
                            <Phone className="h-3 w-3" />
                            {item.customer_phone}
                          </span>
                        </div>
                        {item.summary && (
                          <p className="text-sm text-[#14213D]/80">
                            {item.summary}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-4 text-xs text-[#14213D]/60">
                          {item.scheduled_date && (
                            <span>Arrivée : {item.scheduled_date}</span>
                          )}
                          {item.scheduled_time && (
                            <span>Heure : {item.scheduled_time}</span>
                          )}
                          {typeof item.total_xaf === "number" && (
                            <span className="font-semibold text-[#14213D]">
                              {formatXaf(item.total_xaf)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <label
                          htmlFor={`status-${item.id}`}
                          className="text-xs font-medium text-[#14213D]/60"
                        >
                          Statut :
                        </label>
                        <select
                          id={`status-${item.id}`}
                          value={item.status}
                          disabled={updatingId === item.id}
                          onChange={(e) =>
                            void handleUpdateStatus(
                              "record",
                              item.id,
                              e.target.value
                            )
                          }
                          className="rounded-xl bg-[#F9F8F5] border border-[#14213D]/20 px-3 py-2 text-xs font-semibold text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                        >
                          {BOOKING_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : inquiries.length === 0 ? (
              <div className="rounded-2xl bg-white p-10 text-center border border-[#14213D]/10 text-sm text-[#14213D]/60">
                Aucune demande de groupe ou colloque pour le moment.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl bg-white p-5 sm:p-6 border border-[#14213D]/10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-semibold text-[#14213D]">
                          {inq.customer_name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#14213D]/65">
                          <Phone className="h-3 w-3" />
                          {inq.customer_phone}
                        </span>
                        {inq.customer_email && (
                          <span className="text-xs text-[#14213D]/60">
                            · {inq.customer_email}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#14213D]/85 leading-relaxed">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label
                        htmlFor={`inq-${inq.id}`}
                        className="text-xs font-medium text-[#14213D]/60"
                      >
                        Statut :
                      </label>
                      <select
                        id={`inq-${inq.id}`}
                        value={inq.status}
                        disabled={updatingId === inq.id}
                        onChange={(e) =>
                          void handleUpdateStatus(
                            "inquiry",
                            inq.id,
                            e.target.value
                          )
                        }
                        className="rounded-xl bg-[#F9F8F5] border border-[#14213D]/20 px-3 py-2 text-xs font-semibold text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                      >
                        {INQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
