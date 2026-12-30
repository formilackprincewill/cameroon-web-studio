"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Diamond,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";
import type { RecordStatus } from "@/lib/validation";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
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

const STATUS_ACTIONS: Array<{
  status: RecordStatus;
  label: string;
  style: string;
}> = [
  {
    status: "confirmed",
    label: "Confirmer",
    style:
      "border-emerald-400/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25",
  },
  {
    status: "in_progress",
    label: "En préparation",
    style:
      "border-amber-400/35 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25",
  },
  {
    status: "ready",
    label: "Table Prête",
    style:
      "border-sky-400/35 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#D4AF37]/40 bg-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/30",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style:
      "border-red-400/35 bg-red-500/15 text-red-300 hover:bg-red-500/25",
  },
];

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = (
    Array.isArray(obj.records)
      ? obj.records
      : Array.isArray(obj.bookings)
        ? obj.bookings
        : Array.isArray(obj.orders)
          ? obj.orders
          : []
  ) as AdminRecord[];
  const inquiries = (
    Array.isArray(obj.inquiries) ? obj.inquiries : []
  ) as AdminInquiry[];
  return { records, inquiries };
}

function getStatusBadge(status: string): { label: string; className: string } {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmée",
        className: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
      };
    case "in_progress":
      return {
        label: "En préparation",
        className: "bg-amber-500/20 text-amber-300 border-amber-400/30",
      };
    case "ready":
      return {
        label: "Table Prête",
        className: "bg-sky-500/20 text-sky-300 border-sky-400/30",
      };
    case "completed":
      return {
        label: "Terminée",
        className: "bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/40",
      };
    case "cancelled":
      return {
        label: "Annulée",
        className: "bg-red-500/20 text-red-300 border-red-400/30",
      };
    default:
      return {
        label: "En attente",
        className: "bg-white/10 text-[#E2E8F0] border-white/15",
      };
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(staffPin: string) {
    setLoading(true);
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
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(staffPin);
    } catch {
      setError("Impossible de joindre le serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(referenceCode: string, status: RecordStatus) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status,
        }),
      });
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(payload.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode ? { ...rec, status } : rec
        ),
      }));
      setToast(`Statut de ${referenceCode} mis à jour.`);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  const metrics = useMemo(() => {
    const totalBookings = dashboard.records.length;
    const pendingCount = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const confirmedCount = dashboard.records.filter(
      (r) =>
        r.status === "confirmed" ||
        r.status === "in_progress" ||
        r.status === "ready"
    ).length;
    const projectedRevenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

    return {
      totalBookings,
      pendingCount,
      confirmedCount,
      projectedRevenue,
      inquiriesCount: dashboard.inquiries.length,
    };
  }, [dashboard]);

  if (!authenticatedPin) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-[#080B14] px-4 py-12">
        <div className="crystal-glow-sapphire pointer-events-none absolute top-10 left-1/4 h-96 w-96 rounded-full blur-3xl" />
        <div className="crystal-surface relative z-10 w-full max-w-md rounded-3xl p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour au site {BUSINESS_NAME}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10">
              <Diamond className="h-6 w-6 text-[#D4AF37]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">
                Portail Staff VIP
              </h1>
              <p className="text-xs text-[#94A3B8]">
                {BUSINESS_NAME} · Carrefour Bastos
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                Code PIN Direction / Accueil
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-3.5 left-4 h-4 w-4 text-[#64748B]" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez votre code PIN"
                  className="w-full rounded-xl border border-white/15 bg-[#080B14] py-3 pr-4 pl-11 font-mono text-sm tracking-widest text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                />
              </div>
              <p className="mt-2 text-xs text-[#64748B]">
                PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-bold text-[#D4AF37] underline-offset-2 hover:underline"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8CA64] to-[#C89F2B] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#080B14] transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Connexion...
                </>
              ) : (
                "Accéder au Tableau de Bord"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B14] pb-20">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080B14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10">
              <Crown className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                {BUSINESS_NAME} — Console Staff
              </h1>
              <p className="text-xs text-[#94A3B8]">
                Gestion en direct des Tables VIP & Soirées Privées
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition hover:text-white"
            >
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/50 bg-[#2563EB]/20 px-4 py-2 text-xs font-semibold text-[#93C5FD] transition hover:bg-[#2563EB]/30"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="crystal-surface rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Réservations Tables</span>
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-white">
              {metrics.totalBookings}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {metrics.pendingCount} en attente · {metrics.confirmedCount} actives
            </p>
          </div>

          <div className="crystal-surface rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="font-display mt-2 text-2xl font-bold text-[#D4AF37]">
              {formatXaf(metrics.projectedRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Hors réservations annulées
            </p>
          </div>

          <div className="crystal-surface rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>En Attente Action</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-white">
              {metrics.pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">À confirmer par l&apos;accueil</p>
          </div>

          <div className="crystal-surface rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Demandes Privées</span>
              <Inbox className="h-4 w-4 text-[#60A5FA]" />
            </div>
            <p className="font-display mt-2 text-3xl font-bold text-white">
              {metrics.inquiriesCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Anniversaires & afterworks
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-3 text-xs font-medium text-emerald-200">
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-2xl border border-red-400/35 bg-red-500/15 px-4 py-3 text-xs text-red-200">
            {error}
          </div>
        )}

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === "bookings"
                  ? "bg-[#D4AF37] text-[#080B14]"
                  : "border border-white/15 bg-white/5 text-[#CBD5E1]"
              }`}
            >
              Réservations VIP ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                activeTab === "inquiries"
                  ? "bg-[#2563EB] text-white"
                  : "border border-white/15 bg-white/5 text-[#CBD5E1]"
              }`}
            >
              Demandes Privées ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute top-2.5 left-3.5 h-4 w-4 text-[#64748B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, nom..."
                  className="rounded-full border border-white/15 bg-[#0E1324] py-2 pr-4 pl-10 text-xs text-white placeholder-[#64748B] outline-none focus:border-[#D4AF37]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-white/15 bg-[#0E1324] px-4 py-2 text-xs text-white outline-none focus:border-[#D4AF37]"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="in_progress">En préparation</option>
                <option value="ready">Table Prête</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="crystal-surface rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
                Aucune réservation ne correspond à votre recherche.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const badge = getStatusBadge(rec.status);
                const isUpdating = updatingCode === rec.reference_code;
                return (
                  <div
                    key={rec.reference_code}
                    className="crystal-surface rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#D4AF37]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <h3 className="font-display mt-2 text-lg font-bold text-white">
                          {rec.customer_name || "Client Crystal Lounge"}
                        </h3>
                        {rec.summary && (
                          <p className="mt-1 text-sm text-[#CBD5E1]">
                            {rec.summary}
                          </p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#94A3B8]">
                          {rec.customer_phone && (
                            <span className="inline-flex items-center gap-1.5">
                              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {rec.customer_phone}
                            </span>
                          )}
                          {rec.scheduled_date && (
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-[#60A5FA]" />
                              {rec.scheduled_date} · {rec.scheduled_time || ""}
                            </span>
                          )}
                          {typeof rec.total_xaf === "number" &&
                            rec.total_xaf > 0 && (
                              <span className="font-semibold text-[#D4AF37]">
                                {formatXaf(rec.total_xaf)}
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {STATUS_ACTIONS.map((action) => (
                          <button
                            key={action.status}
                            type="button"
                            disabled={isUpdating || rec.status === action.status}
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                action.status
                              )
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${action.style}`}
                          >
                            {isUpdating ? "..." : action.label}
                          </button>
                        ))}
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
              <div className="crystal-surface rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
                Aucune demande privée enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || `${inq.customer_name}-${idx}`}
                  className="crystal-surface rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">
                      {inq.customer_name || "Prospect Soirée Privée"}
                    </h3>
                    {inq.customer_phone && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
                        <Phone className="h-3 w-3" />
                        {inq.customer_phone}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {inq.message}
                  </p>
                  {inq.customer_email && (
                    <p className="mt-2 text-xs text-[#94A3B8]">
                      E-mail : {inq.customer_email}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
