"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/hotel-data";

interface AdminRecord {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const RECORD_STATUSES = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Honorée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUSES = [
  { value: "new", label: "Nouvelle" },
  { value: "contacted", label: "Contactée" },
  { value: "resolved", label: "Traitée" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const recordsCandidate =
    obj.records ?? obj.studio_records ?? obj.bookings ?? [];
  const inquiriesCandidate =
    obj.inquiries ?? obj.business_inquiries ?? [];

  return {
    records: Array.isArray(recordsCandidate)
      ? (recordsCandidate as AdminRecord[])
      : [],
    inquiries: Array.isArray(inquiriesCandidate)
      ? (inquiriesCandidate as AdminInquiry[])
      : [],
  };
}

function getStatusBadgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
    case "resolved":
      return "border-emerald-300 bg-emerald-50 text-emerald-800";
    case "completed":
    case "contacted":
      return "border-sky-300 bg-sky-50 text-sky-800";
    case "cancelled":
      return "border-rose-300 bg-rose-50 text-rose-800";
    default:
      return "border-amber-300 bg-amber-50 text-amber-900";
  }
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinValue: string) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinValue }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error ?? "Code PIN invalide ou erreur de chargement."
        );
        return;
      }

      setAuthenticatedPin(pinValue);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Impossible de contacter le serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  function handleDemoLogin() {
    setPin(DEMO_ADMIN_PIN);
    void fetchDashboard(DEMO_ADMIN_PIN);
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setError(null);
    setToast(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(payload?.error ?? "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: prev.records.map((rec) =>
              rec.id === id ? { ...rec, status: newStatus } : rec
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
      setTimeout(() => setToast(null), 3000);
    } catch {
      setError("Erreur réseau lors de la mise à jour du statut.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setAuthenticatedPin(null);
    setDashboard(null);
    setPin("");
    setError(null);
    setToast(null);
  }

  const totalRevenueXaf =
    dashboard?.records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0) ?? 0;

  const pendingCount =
    dashboard?.records.filter((r) => r.status === "pending").length ?? 0;

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#10213A]">
      {/* Header */}
      <header className="border-b border-[#10213A]/10 bg-[#10213A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F] font-serif text-lg font-bold text-[#10213A]">
              HC
            </div>
            <div>
              <p className="font-serif text-lg font-semibold leading-tight">
                {BUSINESS_NAME}
              </p>
              <p className="text-xs text-[#DFBE8C]">
                Portail Staff &amp; Réception 24h/24
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            {authenticatedPin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#7F1D1D] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#631515]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!authenticatedPin || !dashboard ? (
          <div className="mx-auto max-w-md">
            <div className="editorial-card rounded-3xl p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10213A] text-[#C59B5F]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h1 className="mt-5 text-center font-serif text-2xl font-semibold text-[#10213A]">
                Accès Réception &amp; Direction
              </h1>
              <p className="mt-2 text-center text-sm text-[#5B6778]">
                Saisissez votre code PIN staff pour consulter les réservations
                de chambres et les demandes groupes.
              </p>

              {error && (
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="staff_pin"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    Code PIN Staff
                  </label>
                  <div className="relative mt-1.5">
                    <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]" />
                    <input
                      id="staff_pin"
                      type="password"
                      inputMode="numeric"
                      required
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      placeholder="••••"
                      className="w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] py-3 pl-10 pr-4 text-sm tracking-[0.3em] text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#10213A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193052] disabled:opacity-65"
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

              <div className="mt-6 border-t border-[#10213A]/10 pt-5 text-center">
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#C59B5F]/12 px-4 py-2 text-xs font-semibold text-[#10213A] transition hover:bg-[#C59B5F]/25"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#7F1D1D]" />
                  Utiliser le PIN démo ({DEMO_ADMIN_PIN})
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Top Controls & Alerts */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7F1D1D]">
                  Tableau de bord en direct
                </p>
                <h1 className="mt-1 font-serif text-3xl font-semibold text-[#10213A]">
                  Gestion des Réservations — Carrefour Total
                </h1>
              </div>
              <button
                type="button"
                onClick={() => void fetchDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#10213A]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#10213A] shadow-sm transition hover:border-[#C59B5F]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            </div>

            {toast && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                {toast}
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="editorial-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B6778]">
                  <span>Réservations</span>
                  <Calendar className="h-4 w-4 text-[#C59B5F]" />
                </div>
                <p className="mt-3 font-serif text-3xl font-semibold text-[#10213A]">
                  {dashboard.records.length}
                </p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B6778]">
                  <span>En attente</span>
                  <Clock className="h-4 w-4 text-[#7F1D1D]" />
                </div>
                <p className="mt-3 font-serif text-3xl font-semibold text-[#7F1D1D]">
                  {pendingCount}
                </p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B6778]">
                  <span>Demandes Groupes</span>
                  <Inbox className="h-4 w-4 text-[#C59B5F]" />
                </div>
                <p className="mt-3 font-serif text-3xl font-semibold text-[#10213A]">
                  {dashboard.inquiries.length}
                </p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#5B6778]">
                  <span>Volume Séjours</span>
                  <Users className="h-4 w-4 text-[#C59B5F]" />
                </div>
                <p className="mt-3 font-serif text-2xl font-semibold text-[#10213A]">
                  {formatXaf(totalRevenueXaf)}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-[#10213A]/12">
              <button
                type="button"
                onClick={() => setActiveTab("records")}
                className={`cursor-pointer border-b-2 px-5 py-3 text-sm font-semibold transition ${
                  activeTab === "records"
                    ? "border-[#7F1D1D] text-[#7F1D1D]"
                    : "border-transparent text-[#5B6778] hover:text-[#10213A]"
                }`}
              >
                Réservations Chambres ({dashboard.records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`cursor-pointer border-b-2 px-5 py-3 text-sm font-semibold transition ${
                  activeTab === "inquiries"
                    ? "border-[#7F1D1D] text-[#7F1D1D]"
                    : "border-transparent text-[#5B6778] hover:text-[#10213A]"
                }`}
              >
                Groupes &amp; Cérémonies ({dashboard.inquiries.length})
              </button>
            </div>

            {/* Records Table */}
            {activeTab === "records" ? (
              <div className="space-y-4">
                {dashboard.records.length === 0 ? (
                  <div className="editorial-card rounded-2xl p-10 text-center text-sm text-[#5B6778]">
                    Aucune réservation enregistrée pour le moment.
                  </div>
                ) : (
                  dashboard.records.map((rec) => (
                    <div
                      key={rec.id}
                      className="editorial-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#10213A]">
                            {rec.reference_code ?? rec.id.slice(0, 8)}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {RECORD_STATUSES.find((s) => s.value === rec.status)
                              ?.label ?? rec.status}
                          </span>
                          {typeof rec.total_xaf === "number" && (
                            <span className="text-xs font-bold text-[#7F1D1D]">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-[#10213A]">
                          {rec.customer_name ?? "Client"} ·{" "}
                          <span className="font-normal text-[#5B6778]">
                            {rec.customer_phone ?? "—"}
                          </span>
                        </p>
                        {rec.summary && (
                          <p className="text-xs text-[#4C5A6E]">
                            {rec.summary}
                          </p>
                        )}
                        <p className="text-xs text-[#7A8699]">
                          Arrivée : {rec.scheduled_date ?? "—"}
                          {rec.scheduled_time ? ` à ${rec.scheduled_time}` : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <label className="sr-only" htmlFor={`status-${rec.id}`}>
                          Statut
                        </label>
                        <select
                          id={`status-${rec.id}`}
                          value={rec.status}
                          disabled={updatingId === rec.id}
                          onChange={(e) =>
                            void handleStatusUpdate(
                              "record",
                              rec.id,
                              e.target.value
                            )
                          }
                          className="rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2 text-xs font-semibold text-[#10213A] focus:border-[#C59B5F] focus:outline-none disabled:opacity-50"
                        >
                          {RECORD_STATUSES.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {dashboard.inquiries.length === 0 ? (
                  <div className="editorial-card rounded-2xl p-10 text-center text-sm text-[#5B6778]">
                    Aucune demande de groupe ou cérémonie pour le moment.
                  </div>
                ) : (
                  dashboard.inquiries.map((inq) => {
                    const currentStatus = inq.status ?? "new";
                    return (
                      <div
                        key={inq.id}
                        className="editorial-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-sm font-semibold text-[#10213A]">
                              {inq.customer_name ?? "Contact"}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                                currentStatus
                              )}`}
                            >
                              {INQUIRY_STATUSES.find(
                                (s) => s.value === currentStatus
                              )?.label ?? currentStatus}
                            </span>
                          </div>
                          <p className="text-xs text-[#5B6778]">
                            {inq.customer_phone ?? "—"}
                            {inq.customer_email
                              ? ` · ${inq.customer_email}`
                              : ""}
                          </p>
                          {inq.message && (
                            <p className="text-sm text-[#10213A]/90">
                              {inq.message}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={currentStatus}
                            disabled={updatingId === inq.id}
                            onChange={(e) =>
                              void handleStatusUpdate(
                                "inquiry",
                                inq.id,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2 text-xs font-semibold text-[#10213A] focus:border-[#C59B5F] focus:outline-none disabled:opacity-50"
                          >
                            {INQUIRY_STATUSES.map((s) => (
                              <option key={s.value} value={s.value}>
                                {s.label}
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
          </div>
        )}
      </main>
    </div>
  );
}
