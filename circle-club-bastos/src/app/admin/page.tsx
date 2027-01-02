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
} from "@/lib/catalog";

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
      return "border-emerald-400/40 bg-emerald-500/15 text-emerald-300";
    case "completed":
    case "contacted":
      return "border-sky-400/40 bg-sky-500/15 text-sky-300";
    case "cancelled":
      return "border-rose-400/40 bg-rose-500/15 text-rose-300";
    default:
      return "border-[#E5A93B]/40 bg-[#E5A93B]/15 text-[#E5A93B]";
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
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinValue }),
      });
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN invalide.");
        return;
      }

      setAuthenticatedPin(pinValue);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Erreur réseau lors de la connexion au portail équipe.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin);
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setError(null);
    setToast(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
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

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: prev.records.map((rec) =>
              rec.id === id ? { ...rec, status } : rec
            ),
          };
        }
        return {
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status } : inq
          ),
        };
      });

      setToast("Statut mis à jour avec succès.");
      setTimeout(() => setToast(null), 2500);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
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

  const totalRecords = dashboard?.records.length ?? 0;
  const pendingRecords =
    dashboard?.records.filter((r) => r.status === "pending").length ?? 0;
  const confirmedRecords =
    dashboard?.records.filter((r) => r.status === "confirmed").length ?? 0;
  const totalInquiries = dashboard?.inquiries.length ?? 0;

  return (
    <div className="min-h-screen bg-[#0A0D14] text-[#F9F6F0]">
      <header className="border-b border-[#E5A93B]/15 bg-[#0A0D14]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F9F6F0]/15 px-3 py-1.5 text-xs font-medium text-[#F9F6F0]/80 transition hover:border-[#E5A93B]/50 hover:text-[#E5A93B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] sm:inline">
              {BUSINESS_NAME} · Portail Équipe
            </span>
          </div>

          {authenticatedPin && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => void fetchDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/35 bg-[#E5A93B]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E5A93B] hover:bg-[#E5A93B]/20"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F9F6F0]/15 px-3.5 py-1.5 text-xs font-medium text-[#F9F6F0]/75 hover:border-rose-400/50 hover:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!authenticatedPin || !dashboard ? (
          <div className="mx-auto max-w-md">
            <div className="velvet-card rounded-2xl p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5A93B]/35 bg-[#E5A93B]/10 text-[#E5A93B]">
                <ShieldCheck className="h-6 w-6" />
              </div>

              <h1 className="font-display mt-5 text-3xl font-semibold text-[#F9F6F0]">
                Portail Équipe Rooftop
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#F9F6F0]/65">
                Accès réservé à la direction et à la conciergerie du{" "}
                {BUSINESS_NAME} pour gérer les réservations VIP et les demandes
                de privatisation.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F9F6F0]/75">
                    <KeyRound className="h-3.5 w-3.5 text-[#E5A93B]" />
                    Code PIN Staff
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="••••"
                    className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5A93B] px-5 py-3 text-sm font-bold text-[#0A0D14] transition hover:bg-[#eeb955] disabled:opacity-60"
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

              <div className="mt-5 flex items-center justify-between border-t border-[#F9F6F0]/10 pt-4 text-xs text-[#F9F6F0]/55">
                <span>Accès démonstration</span>
                <button
                  type="button"
                  onClick={() => {
                    setPin(DEMO_ADMIN_PIN);
                    void fetchDashboard(DEMO_ADMIN_PIN);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[#E5A93B]/35 bg-[#E5A93B]/10 px-3 py-1 font-semibold text-[#E5A93B] hover:bg-[#E5A93B]/20"
                >
                  <Sparkles className="h-3 w-3" />
                  Utiliser PIN {DEMO_ADMIN_PIN}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E5A93B]">
                  Gestion en Temps Réel
                </p>
                <h1 className="font-display mt-1 text-4xl font-semibold text-[#F9F6F0]">
                  Tableau de Bord · {BUSINESS_NAME}
                </h1>
              </div>

              {toast && (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                  {toast}
                </div>
              )}
            </div>

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <p>{error}</p>
              </div>
            )}

            {/* KPI Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="velvet-card rounded-2xl p-5">
                <p className="text-xs text-[#F9F6F0]/55">Total Réservations</p>
                <p className="font-display mt-2 text-4xl font-semibold text-[#F9F6F0]">
                  {totalRecords}
                </p>
              </div>
              <div className="velvet-card rounded-2xl p-5">
                <p className="text-xs text-[#F9F6F0]/55">En attente</p>
                <p className="font-display mt-2 text-4xl font-semibold text-[#E5A93B]">
                  {pendingRecords}
                </p>
              </div>
              <div className="velvet-card rounded-2xl p-5">
                <p className="text-xs text-[#F9F6F0]/55">Confirmées</p>
                <p className="font-display mt-2 text-4xl font-semibold text-emerald-300">
                  {confirmedRecords}
                </p>
              </div>
              <div className="velvet-card rounded-2xl p-5">
                <p className="text-xs text-[#F9F6F0]/55">
                  Demandes Privatisation
                </p>
                <p className="font-display mt-2 text-4xl font-semibold text-[#F9F6F0]">
                  {totalInquiries}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 flex flex-wrap gap-2 border-b border-[#F9F6F0]/10 pb-4">
              <button
                type="button"
                onClick={() => setActiveTab("records")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "records"
                    ? "bg-[#E5A93B] text-[#0A0D14]"
                    : "border border-[#F9F6F0]/15 bg-[#151A24] text-[#F9F6F0]/80 hover:border-[#E5A93B]/45"
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                Réservations Tables &amp; VIP ({totalRecords})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeTab === "inquiries"
                    ? "bg-[#E5A93B] text-[#0A0D14]"
                    : "border border-[#F9F6F0]/15 bg-[#151A24] text-[#F9F6F0]/80 hover:border-[#E5A93B]/45"
                }`}
              >
                <Inbox className="h-3.5 w-3.5" />
                Privatisation &amp; Événements ({totalInquiries})
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === "records" ? (
              <div className="mt-6 space-y-4">
                {dashboard.records.length === 0 ? (
                  <div className="velvet-card rounded-2xl p-10 text-center text-sm text-[#F9F6F0]/60">
                    Aucune réservation enregistrée pour le moment.
                  </div>
                ) : (
                  dashboard.records.map((rec) => (
                    <div
                      key={rec.id}
                      className="velvet-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#E5A93B]">
                            {rec.reference_code || rec.id.slice(0, 8)}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status}
                          </span>
                          {typeof rec.total_xaf === "number" && (
                            <span className="text-xs font-semibold text-[#F9F6F0]/80">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                        </div>

                        <p className="text-base font-semibold text-[#F9F6F0]">
                          {rec.customer_name || "Invité"}{" "}
                          <span className="text-xs font-normal text-[#F9F6F0]/60">
                            · {rec.customer_phone || "Téléphone non fourni"}
                          </span>
                        </p>

                        {rec.summary && (
                          <p className="text-xs text-[#F9F6F0]/75">
                            {rec.summary}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#F9F6F0]/55">
                          {rec.scheduled_date && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#E5A93B]" />
                              {rec.scheduled_date}
                            </span>
                          )}
                          {rec.scheduled_time && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#E5A93B]" />
                              {rec.scheduled_time}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {RECORD_STATUSES.map((opt) => {
                          const isCurrent = rec.status === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              disabled={updatingId === rec.id || isCurrent}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  rec.id,
                                  opt.value
                                )
                              }
                              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                isCurrent
                                  ? "bg-[#E5A93B] text-[#0A0D14]"
                                  : "border border-[#F9F6F0]/15 bg-[#0A0D14] text-[#F9F6F0]/75 hover:border-[#E5A93B]/50 hover:text-[#F9F6F0]"
                              } disabled:opacity-60`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {dashboard.inquiries.length === 0 ? (
                  <div className="velvet-card rounded-2xl p-10 text-center text-sm text-[#F9F6F0]/60">
                    Aucune demande de privatisation pour le moment.
                  </div>
                ) : (
                  dashboard.inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="velvet-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-base font-semibold text-[#F9F6F0]">
                            {inq.customer_name || "Contact"}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              inq.status || "new"
                            )}`}
                          >
                            {inq.status || "new"}
                          </span>
                        </div>
                        <p className="text-xs text-[#F9F6F0]/60">
                          {inq.customer_phone}
                          {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                        </p>
                        {inq.message && (
                          <p className="text-sm leading-relaxed text-[#F9F6F0]/85">
                            {inq.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {INQUIRY_STATUSES.map((opt) => {
                          const isCurrent = (inq.status || "new") === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              disabled={updatingId === inq.id || isCurrent}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "inquiry",
                                  inq.id,
                                  opt.value
                                )
                              }
                              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                isCurrent
                                  ? "bg-[#E5A93B] text-[#0A0D14]"
                                  : "border border-[#F9F6F0]/15 bg-[#0A0D14] text-[#F9F6F0]/75 hover:border-[#E5A93B]/50 hover:text-[#F9F6F0]"
                              } disabled:opacity-60`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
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
