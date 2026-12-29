"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_NAME,
  formatXaf,
  getStatusMeta,
} from "@/lib/hotel";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf: number;
  summary: string;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "checked_in", label: "Arrivé (Check-in)" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const recordsRaw =
    (Array.isArray(obj.records) && obj.records) ||
    (Array.isArray(obj.bookings) && obj.bookings) ||
    [];
  const inquiriesRaw = Array.isArray(obj.inquiries) ? obj.inquiries : [];

  return {
    records: recordsRaw as AdminRecord[],
    inquiries: inquiriesRaw as AdminInquiry[],
  };
}

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  async function fetchDashboard(targetPin: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Code PIN invalide.");
        return;
      }
      setAuthenticatedPin(targetPin);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setErrorMsg("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible de mettre à jour le statut."
        );
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
              : rec
          ),
        };
      });
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  function handleLogout() {
    setAuthenticatedPin(null);
    setDashboard(null);
    setPin("");
    setErrorMsg(null);
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter(
    (r) => r.status === "confirmed" || r.status === "checked_in"
  ).length;
  const totalRevenueXaf = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + Number(r.total_xaf || 0), 0);

  return (
    <div className="min-h-screen bg-ivory text-royal">
      <header className="border-b border-gold/25 bg-royal text-ivory">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-royal-soft text-gold">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-ivory">
                Portail Réception · {BUSINESS_NAME}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                Gestion des réservations &amp; demandes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-xs font-medium text-ivory hover:border-gold hover:text-gold-light"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            {authenticatedPin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-royal hover:bg-gold-light"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-gold/30 bg-white p-8 shadow-xl shadow-royal/5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-royal text-gold">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-center font-serif text-3xl font-semibold text-royal">
              Accès Personnel Hôtel
            </h1>
            <p className="mt-2 text-center text-sm text-royal/70">
              Saisissez votre code PIN de réception pour consulter et confirmer
              les réservations du Saint James Hôtel Bonamoussadi.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                >
                  Code PIN Réception
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/50 px-4 py-3 text-center text-lg font-semibold tracking-[0.4em] text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-center text-sm text-rose-800">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory hover:bg-royal-soft disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-gold" />
                    Vérification...
                  </>
                ) : (
                  "Ouvrir le tableau de bord"
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-royal/55">
              PIN démo réception : <strong className="text-bronze">2370</strong>
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Top KPI Cards */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-royal sm:text-4xl">
                  Tableau de bord de la réception
                </h1>
                <p className="text-sm text-royal/70">
                  Données synchronisées en temps réel avec Supabase.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void fetchDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex items-center gap-2 self-start rounded-full border border-royal/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-royal hover:border-gold"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-bronze ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-2xl border border-rose-300 bg-rose-50 px-5 py-4 text-sm text-rose-800">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-gold/25 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze">
                  Total Réservations
                </p>
                <p className="mt-2 font-serif text-4xl font-bold text-royal">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-300/70 bg-amber-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                  En attente
                </p>
                <p className="mt-2 font-serif text-4xl font-bold text-amber-900">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-300/70 bg-emerald-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                  Confirmées / En séjour
                </p>
                <p className="mt-2 font-serif text-4xl font-bold text-emerald-900">
                  {confirmedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-gold/30 bg-royal p-5 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  Volume estimé (actif)
                </p>
                <p className="mt-2 font-serif text-3xl font-bold text-gold-light">
                  {formatXaf(totalRevenueXaf)}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gold/25 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === "bookings"
                    ? "bg-royal text-ivory"
                    : "bg-ivory-soft text-royal/75 hover:text-royal"
                }`}
              >
                Réservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === "inquiries"
                    ? "bg-royal text-ivory"
                    : "bg-ivory-soft text-royal/75 hover:text-royal"
                }`}
              >
                Demandes Corporate &amp; Navettes ({inquiries.length})
              </button>
            </div>

            {activeTab === "bookings" ? (
              <div className="space-y-4">
                {records.length === 0 ? (
                  <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-royal/70">
                    Aucune réservation enregistrée pour le moment.
                  </div>
                ) : (
                  records.map((rec) => {
                    const meta = getStatusMeta(rec.status);
                    return (
                      <div
                        key={rec.reference_code}
                        className="rounded-2xl border border-gold/25 bg-white p-5 shadow-sm sm:p-6"
                      >
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-serif text-2xl font-bold text-royal">
                                {rec.reference_code}
                              </span>
                              <span
                                className={`rounded-full px-3 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                              <span className="font-serif text-lg font-bold text-bronze">
                                {formatXaf(Number(rec.total_xaf || 0))}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-royal">
                              {rec.customer_name} ·{" "}
                              <span className="font-normal text-royal/75">
                                {rec.customer_phone}
                              </span>
                              {rec.customer_email ? (
                                <span className="font-normal text-royal/65">
                                  {" "}
                                  · {rec.customer_email}
                                </span>
                              ) : null}
                            </p>
                            <p className="text-sm text-royal/80">
                              {rec.summary}
                            </p>
                            {rec.scheduled_date && (
                              <p className="inline-flex items-center gap-1.5 text-xs text-bronze">
                                <Calendar className="h-3.5 w-3.5" />
                                Arrivée prévue : {rec.scheduled_date}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <label
                              htmlFor={`status-${rec.reference_code}`}
                              className="text-xs font-semibold uppercase tracking-wider text-bronze"
                            >
                              Statut :
                            </label>
                            <select
                              id={`status-${rec.reference_code}`}
                              value={rec.status}
                              disabled={updatingCode === rec.reference_code}
                              onChange={(e) =>
                                void handleStatusChange(
                                  rec.reference_code,
                                  e.target.value
                                )
                              }
                              className="rounded-xl border border-royal/20 bg-ivory px-3.5 py-2 text-xs font-semibold text-royal focus:border-gold focus:outline-none"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                            {updatingCode === rec.reference_code && (
                              <Loader2 className="h-4 w-4 animate-spin text-bronze" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-2xl border border-gold/25 bg-white p-10 text-center text-sm text-royal/70">
                    Aucune demande corporate ou navette pour le moment.
                  </div>
                ) : (
                  inquiries.map((inq, idx) => (
                    <div
                      key={inq.id ?? `${inq.customer_phone}-${idx}`}
                      className="rounded-2xl border border-gold/25 bg-white p-5 shadow-sm sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif text-2xl font-semibold text-royal">
                          {inq.customer_name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-royal/75">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-bronze" />
                            {inq.customer_phone}
                          </span>
                          {inq.customer_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-bronze" />
                              {inq.customer_email}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 rounded-xl bg-ivory-soft/70 p-4 text-sm leading-relaxed text-royal/85">
                        {inq.message}
                      </p>
                    </div>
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
