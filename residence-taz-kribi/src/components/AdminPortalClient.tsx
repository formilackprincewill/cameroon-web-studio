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
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  Waves,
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
  in_progress: "Séjour en cours",
  ready: "Chambre prête",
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
    status: "ready",
    label: "Prête",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "in_progress",
    label: "En cours",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#0B4F6C]/30 bg-[#0B4F6C] text-[#FAF8F4] hover:bg-[#07384D]",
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
      return "bg-[#0B4F6C] text-[#FAF8F4]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#F4E4C1] text-[#8C5B12]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [tab, setTab] = useState<"bookings" | "inquiries">("bookings");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Code PIN refusé.");
        return;
      }
      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setErrorMsg("Erreur réseau lors de la connexion au portail.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    nextStatus: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);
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
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((r) =>
            r.reference_code === referenceCode
              ? { ...r, status: nextStatus }
              : r
          ),
        };
      });
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = search.trim().toLowerCase();
    return dashboard.records.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.reference_code.toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.customer_phone || "").toLowerCase().includes(q) ||
        (r.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, search, statusFilter]);

  const stats = useMemo(() => {
    const records = dashboard?.records || [];
    const pending = records.filter((r) => r.status === "pending").length;
    const confirmed = records.filter(
      (r) =>
        r.status === "confirmed" ||
        r.status === "ready" ||
        r.status === "in_progress"
    ).length;
    const revenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return {
      total: records.length,
      pending,
      confirmed,
      revenue,
    };
  }, [dashboard]);

  if (!dashboard || !activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#0B4F6C]/15 bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B4F6C] text-[#F4D28E]">
              <Waves className="h-5 w-5" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B4F6C] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#D49A3A]">
            Portail Réception & Direction
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-semibold text-[#111827]">
            {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-sm text-[#111827]/70">
            Saisissez le code PIN du personnel pour gérer les réservations et
            demandes clients de Mpalla, Kribi.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
              >
                Code PIN Staff
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B4F6C]/60" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl border border-[#0B4F6C]/25 bg-[#FAF8F4] py-3.5 pl-11 pr-4 text-base tracking-[0.35em] text-[#111827] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.trim().length < 4}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#07384D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Connexion…</span>
                </>
              ) : (
                <span>Accéder au tableau de bord</span>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#FAF8F4] px-4 py-3 text-xs text-[#111827]/70">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D49A3A]" />
              PIN de démonstration :{" "}
              <strong className="font-semibold text-[#0B4F6C]">2370</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setPin("2370");
                fetchDashboard("2370");
              }}
              className="font-semibold text-[#0B4F6C] hover:underline"
            >
              Utiliser
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#111827]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#0B4F6C]/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B4F6C] text-[#F4D28E]">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-[#111827]">
                {BUSINESS_NAME} — Administration
              </h1>
              <p className="text-xs text-[#0B4F6C]">
                Réception Mpalla, Kribi · Synchronisé Supabase
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B4F6C]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0B4F6C] hover:bg-[#0B4F6C]/5"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Actualiser</span>
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#0B4F6C]/20 px-4 py-2 text-xs font-medium text-[#111827]/75 hover:text-[#0B4F6C]"
            >
              Voir le site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#0B4F6C]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#111827]/60">
              <span>Total Réservations</span>
              <CalendarDays className="h-4 w-4 text-[#0B4F6C]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#111827]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#111827]/60">
              <span>En attente</span>
              <Clock className="h-4 w-4 text-[#D49A3A]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#8C5B12]">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#111827]/60">
              <span>Confirmées / Actives</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-emerald-800">
              {stats.confirmed}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#111827]/60">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-[#0B4F6C]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#0B4F6C]">
              {formatXaf(stats.revenue)}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {errorMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#0B4F6C]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                tab === "bookings"
                  ? "bg-[#0B4F6C] text-[#FAF8F4]"
                  : "text-[#111827]/70 hover:text-[#0B4F6C]"
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              <span>Réservations ({dashboard.records.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                tab === "inquiries"
                  ? "bg-[#0B4F6C] text-[#FAF8F4]"
                  : "text-[#111827]/70 hover:text-[#0B4F6C]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Demandes & Événements ({dashboard.inquiries.length})</span>
            </button>
          </div>

          {tab === "bookings" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B4F6C]/55" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher code, client..."
                  className="rounded-full border border-[#0B4F6C]/20 bg-white py-2 pl-9 pr-4 text-xs text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#0B4F6C]/20 bg-white px-4 py-2 text-xs font-medium text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmées</option>
                <option value="ready">Chambre prête</option>
                <option value="in_progress">En cours</option>
                <option value="completed">Terminées</option>
                <option value="cancelled">Annulées</option>
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {tab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#0B4F6C]/12 bg-white p-12 text-center text-sm text-[#111827]/60">
                Aucune réservation ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-editorial text-lg font-semibold text-[#0B4F6C]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${statusBadgeClass(rec.status)}`}
                        >
                          {STATUS_LABELS[rec.status] || rec.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#111827]">
                        {rec.customer_name || "Client"}
                        {rec.customer_phone && (
                          <span className="ml-2 inline-flex items-center gap-1 font-normal text-[#111827]/65">
                            <Phone className="h-3 w-3" />
                            {rec.customer_phone}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-xs text-[#111827]/75">
                        {rec.summary || "Séjour Résidence Hôtelière TAZ"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-editorial text-xl font-semibold text-[#111827]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </p>
                      <p className="mt-0.5 text-xs text-[#111827]/60">
                        Arrivée : {rec.scheduled_date || "—"}
                        {rec.scheduled_time ? ` · ${rec.scheduled_time}` : ""}
                      </p>
                    </div>
                  </div>

                  {/* Quick Status Actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0B4F6C]/10 pt-3.5">
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#111827]/50">
                      Statut :
                    </span>
                    {STATUS_ACTIONS.map((action) => {
                      const isCurrent = rec.status === action.status;
                      return (
                        <button
                          key={action.status}
                          type="button"
                          disabled={
                            isCurrent || updatingCode === rec.reference_code
                          }
                          onClick={() =>
                            handleStatusUpdate(
                              rec.reference_code,
                              action.status
                            )
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                        >
                          {updatingCode === rec.reference_code
                            ? "…"
                            : action.label}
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
              <div className="rounded-3xl border border-[#0B4F6C]/12 bg-white p-12 text-center text-sm text-[#111827]/60">
                Aucune demande événementielle ou d&apos;excursion reçue pour le
                moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#0B4F6C]/12 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#111827]">
                      {inq.customer_name || "Prospect"}
                    </p>
                    <p className="text-xs font-medium text-[#0B4F6C]">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#111827]/80">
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
