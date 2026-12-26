"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShoppingBag,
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

const STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  in_progress: "En préparation",
  ready: "Prête",
  completed: "Terminée",
  cancelled: "Annulée",
};

const STATUS_ACTIONS: Array<{
  status: RecordStatus;
  label: string;
  style: string;
}> = [
  {
    status: "confirmed",
    label: "Confirmer",
    style:
      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Préparation",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Prête",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#2C1A12]/30 bg-[#2C1A12] text-[#FDFBF7] hover:bg-[#4E3428]",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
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

function statusBadgeClass(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900";
    case "in_progress":
      return "bg-amber-100 text-amber-900";
    case "ready":
      return "bg-sky-100 text-sky-900";
    case "completed":
      return "bg-[#2C1A12] text-[#FDFBF7]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#F6EFE6] text-[#9A6A22]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Code PIN invalide.");
        return;
      }
      setDashboard(normalizeDashboard(json.data));
      setActivePin(pinToUse);
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    nextStatus: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de mettre à jour le statut.");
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
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q)
      );
    });
  }, [dashboard, searchQuery, statusFilter]);

  const kpis = useMemo(() => {
    const records = dashboard?.records ?? [];
    const activeRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const pendingCount = records.filter((r) => r.status === "pending").length;
    return {
      totalRecords: records.length,
      pendingCount,
      activeRevenue,
      inquiriesCount: dashboard?.inquiries.length ?? 0,
    };
  }, [dashboard]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFBF7] px-4 py-12 text-[#2C1A12]">
        <div className="w-full max-w-md rounded-3xl border border-[#D4A359]/35 bg-[#FDFBF7] p-8 shadow-xl shadow-[#2C1A12]/8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E3428] hover:text-[#B83B5E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="rounded-full bg-[#2C1A12] px-3 py-1 font-editorial text-xs font-semibold tracking-wider text-[#D4A359]">
              LGM ADMIN
            </span>
          </div>

          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2C1A12] text-[#D4A359]">
            <Lock className="h-5 w-5" />
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold text-[#2C1A12]">
            Portail Équipe — {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#4E3428]">
            Accès réservé aux responsables des salons Akwa, Bonapriso et
            Bonamoussadi pour gérer les commandes, réservations et demandes
            traiteur.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                Code PIN Équipe
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full rounded-xl border border-[#2C1A12]/20 bg-[#F6EFE6]/50 px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B83B5E] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#942A48] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification…
                </>
              ) : (
                "Ouvrir le Tableau de Bord"
              )}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#D4A359]/30 bg-[#F6EFE6]/70 px-4 py-3 text-xs text-[#4E3428]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
              PIN de démonstration :
            </span>
            <button
              type="button"
              onClick={() => {
                setPin("2370");
                void fetchDashboard("2370");
              }}
              className="rounded-full bg-[#2C1A12] px-3 py-1 font-mono font-semibold text-[#FDFBF7] hover:bg-[#B83B5E]"
            >
              2370
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1A12]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#2C1A12]/10 bg-[#2C1A12] text-[#FDFBF7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A359]/60 bg-[#FDFBF7]/10">
              <span className="font-editorial text-sm font-semibold text-[#D4A359]">
                LGM
              </span>
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold leading-none">
                Gestion des Salons — Le Glacier Moderne
              </h1>
              <p className="mt-0.5 text-[11px] text-[#D4A359]">
                Akwa · Bonapriso · Bonamoussadi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden rounded-full border border-[#FDFBF7]/20 px-3.5 py-1.5 text-xs font-medium text-[#FDFBF7] hover:bg-[#FDFBF7]/10 sm:inline-flex"
            >
              Voir le Site
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A359]/50 bg-[#FDFBF7]/10 px-3.5 py-1.5 text-xs font-semibold text-[#FDFBF7] hover:bg-[#D4A359]/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#B83B5E] px-3.5 py-1.5 text-xs font-semibold text-[#FDFBF7] hover:bg-[#942A48]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Quitter
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/70 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4E3428]">
              <span>Commandes & Tables</span>
              <ShoppingBag className="h-4 w-4 text-[#B83B5E]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#2C1A12]">
              {kpis.totalRecords}
            </p>
          </div>

          <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/70 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4E3428]">
              <span>En Attente</span>
              <Clock className="h-4 w-4 text-[#D4A359]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#2C1A12]">
              {kpis.pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/70 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4E3428]">
              <span>Volume Actif</span>
              <TrendingUp className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#2C1A12]">
              {formatXaf(kpis.activeRevenue)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/70 p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#4E3428]">
              <span>Demandes Événements</span>
              <Inbox className="h-4 w-4 text-[#B83B5E]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#2C1A12]">
              {kpis.inquiriesCount}
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Tab Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#2C1A12]/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "records"
                  ? "bg-[#2C1A12] text-[#FDFBF7]"
                  : "border border-[#2C1A12]/15 bg-[#FDFBF7] text-[#2C1A12] hover:bg-[#F6EFE6]"
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              Commandes & Tables ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#2C1A12] text-[#FDFBF7]"
                  : "border border-[#2C1A12]/15 bg-[#FDFBF7] text-[#2C1A12] hover:bg-[#F6EFE6]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Traiteur & Événements ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#4E3428]/60" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, client, salon…"
                  className="rounded-full border border-[#2C1A12]/15 bg-[#FDFBF7] py-2 pl-8 pr-4 text-xs text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2 text-xs text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="in_progress">En préparation</option>
                <option value="ready">Prête</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          )}
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/50 p-10 text-center text-sm text-[#4E3428]">
                Aucune commande ou réservation ne correspond à votre filtre.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#2C1A12]/12 bg-[#FDFBF7] p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#2C1A12]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {STATUS_LABELS[rec.status] ?? rec.status}
                        </span>
                        <span className="rounded-full bg-[#F6EFE6] px-2.5 py-0.5 text-[11px] font-medium text-[#4E3428]">
                          {rec.record_kind === "reservation"
                            ? "Table"
                            : "Commande"}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#2C1A12]">
                        {rec.customer_name || "Client"} ·{" "}
                        <span className="font-normal text-[#4E3428]">
                          {rec.customer_phone || "—"}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-[#4E3428]">
                        {rec.summary || "—"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-semibold text-[#2C1A12]">
                        {rec.scheduled_date || "—"}{" "}
                        {rec.scheduled_time ? `· ${rec.scheduled_time}` : ""}
                      </p>
                      {rec.total_xaf && rec.total_xaf > 0 ? (
                        <p className="mt-1 text-sm font-bold text-[#B83B5E]">
                          {formatXaf(rec.total_xaf)}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-[#4E3428]">Sur place</p>
                      )}
                    </div>
                  </div>

                  {/* Quick Status Actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#2C1A12]/8 pt-3.5">
                    <span className="mr-1 text-[11px] font-semibold text-[#4E3428]">
                      Statut :
                    </span>
                    {STATUS_ACTIONS.map((action) => (
                      <button
                        key={action.status}
                        type="button"
                        disabled={
                          updatingCode === rec.reference_code ||
                          rec.status === action.status
                        }
                        onClick={() =>
                          void handleStatusUpdate(
                            rec.reference_code,
                            action.status
                          )
                        }
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors disabled:opacity-45 ${action.style}`}
                      >
                        {rec.status === action.status && (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/50 p-10 text-center text-sm text-[#4E3428]">
                Aucune demande événementielle enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? idx}
                  className="rounded-2xl border border-[#2C1A12]/12 bg-[#FDFBF7] p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#2C1A12]">
                      {inq.customer_name || "Client"} ·{" "}
                      <span className="font-normal text-[#4E3428]">
                        {inq.customer_phone || "—"}
                      </span>
                    </p>
                    {inq.customer_email && (
                      <span className="text-xs text-[#4E3428]">
                        {inq.customer_email}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E3428]">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
