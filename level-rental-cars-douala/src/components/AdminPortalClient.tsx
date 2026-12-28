"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf, getStatusMeta } from "@/lib/fleet";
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
      "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20",
  },
  {
    status: "in_progress",
    label: "Chauffeur Assigné",
    style:
      "border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#E8C96D] hover:bg-[#D4AF37]/20",
  },
  {
    status: "ready",
    label: "Véhicule Prêt",
    style: "border-sky-400/40 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#E5E7EB]/25 bg-[#E5E7EB]/10 text-[#E5E7EB] hover:bg-[#E5E7EB]/20",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-500/35 bg-red-500/10 text-red-300 hover:bg-red-500/20",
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

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });

  const [tab, setTab] = useState<"records" | "inquiries">("records");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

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
        setErrorMsg(payload.error || "Accès refusé. Vérifiez le code PIN.");
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setActivePin(pinToUse);
    } catch {
      setErrorMsg("Erreur de connexion au serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(referenceCode: string, status: RecordStatus) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setFeedback(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible de mettre à jour le statut."
        );
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode ? { ...rec, status } : rec
        ),
      }));
      setFeedback(
        `Dossier ${referenceCode} mis à jour : ${getStatusMeta(status).label}.`
      );
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour du statut.");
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
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q)
      );
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  const metrics = useMemo(() => {
    const totalBookings = dashboard.records.length;
    const pendingCount = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const activeRevenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return {
      totalBookings,
      pendingCount,
      activeRevenue,
      inquiriesCount: dashboard.inquiries.length,
    };
  }, [dashboard]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A0D14] px-4 py-12">
        <div className="obsidian-panel w-full max-w-md rounded-sm p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#E5E7EB]/60 transition hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour au site {BUSINESS_NAME}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#151B28]">
              <Lock className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                Portail Staff &amp; Dispatch
              </p>
              <h1 className="font-editorial text-2xl font-semibold text-[#E5E7EB]">
                {BUSINESS_NAME}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#E5E7EB]/65">
            Accès réservé à l&apos;équipe de Carrefour Maçon, Bonamoussadi pour la gestion
            des réservations, l&apos;assignation des chauffeurs et les demandes corporate.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
              >
                Code PIN Staff
              </label>
              <input
                id="staff-pin"
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="rounded-sm border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !pin.trim()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0D14] transition hover:bg-[#E8C96D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Accéder au Dispatch
                </>
              )}
            </button>
          </form>

          <p className="mt-5 border-t border-[#E5E7EB]/10 pt-4 text-center text-[11px] text-[#E5E7EB]/45">
            Accès démonstration : PIN <span className="font-mono text-[#E8C96D]">2370</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0D14] text-[#E5E7EB]">
      <header className="border-b border-[#E5E7EB]/10 bg-[#0D111A]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#151B28]">
              <Car className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                Console Dispatch · Bonamoussadi
              </p>
              <h1 className="font-editorial text-xl font-semibold text-[#E5E7EB]">
                {BUSINESS_NAME} — Administration
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="rounded-sm border border-[#E5E7EB]/15 px-3 py-2 text-xs text-[#E5E7EB]/75 hover:border-[#D4AF37]/50 hover:text-[#E8C96D]"
            >
              Voir le site
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/40 bg-[#151B28] px-3.5 py-2 text-xs font-medium text-[#E8C96D] hover:bg-[#D4AF37]/15"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Actualiser
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
                setDashboard({ records: [], inquiries: [] });
              }}
              className="inline-flex items-center gap-1.5 rounded-sm border border-red-500/30 px-3 py-2 text-xs text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="obsidian-panel rounded-sm p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5E7EB]/55">
                Total Réservations
              </p>
              <Calendar className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#E5E7EB]">
              {metrics.totalBookings}
            </p>
          </div>

          <div className="obsidian-panel rounded-sm p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5E7EB]/55">
                En Attente Validation
              </p>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-amber-300">
              {metrics.pendingCount}
            </p>
          </div>

          <div className="obsidian-panel rounded-sm p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5E7EB]/55">
                Volume Confirmé / Actif
              </p>
              <TrendingUp className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#D4AF37]">
              {formatXaf(metrics.activeRevenue)}
            </p>
          </div>

          <div className="obsidian-panel rounded-sm p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#E5E7EB]/55">
                Demandes Corporate / Mariages
              </p>
              <Inbox className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#E5E7EB]">
              {metrics.inquiriesCount}
            </p>
          </div>
        </div>

        {feedback && (
          <div className="mt-6 flex items-center gap-2 rounded-sm border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {feedback}
          </div>
        )}

        {errorMsg && (
          <div className="mt-6 rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
            {errorMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB]/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("records")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                tab === "records"
                  ? "bg-[#D4AF37] text-[#0A0D14]"
                  : "border border-[#E5E7EB]/15 bg-[#151B28] text-[#E5E7EB]/75 hover:border-[#D4AF37]/50"
              }`}
            >
              Réservations &amp; Flotte ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                tab === "inquiries"
                  ? "bg-[#D4AF37] text-[#0A0D14]"
                  : "border border-[#E5E7EB]/15 bg-[#151B28] text-[#E5E7EB]/75 hover:border-[#D4AF37]/50"
              }`}
            >
              Demandes Entreprises &amp; Mariages ({dashboard.inquiries.length})
            </button>
          </div>

          {tab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Code, client, véhicule..."
                  className="rounded-sm border border-[#E5E7EB]/15 bg-[#0D111A] py-2 pl-8 pr-3 text-xs text-[#E5E7EB] placeholder:text-[#E5E7EB]/40 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm border border-[#E5E7EB]/15 bg-[#0D111A] px-3 py-2 text-xs text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="in_progress">Chauffeur Assigné</option>
                <option value="ready">Véhicule Prêt</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          )}
        </div>

        {/* Tab Content */}
        {tab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="obsidian-panel rounded-sm p-10 text-center text-sm text-[#E5E7EB]/60">
                Aucune réservation ne correspond à vos critères actuels.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const meta = getStatusMeta(rec.status);
                const isUpdating = updatingCode === rec.reference_code;
                return (
                  <div
                    key={rec.reference_code}
                    className="obsidian-panel rounded-sm p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-base font-bold text-[#D4AF37]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-medium text-[#E5E7EB]">
                          {rec.customer_name || "Client"} ·{" "}
                          <span className="text-[#E5E7EB]/70">
                            {rec.customer_phone || "Téléphone non renseigné"}
                          </span>
                          {rec.customer_email && (
                            <span className="text-[#E5E7EB]/50">
                              {" "}
                              · {rec.customer_email}
                            </span>
                          )}
                        </p>

                        {rec.summary && (
                          <p className="mt-1.5 text-xs text-[#E5E7EB]/75">
                            {rec.summary}
                          </p>
                        )}
                      </div>

                      <div className="text-right">
                        <p className="font-editorial text-2xl font-semibold text-[#D4AF37]">
                          {typeof rec.total_xaf === "number"
                            ? formatXaf(rec.total_xaf)
                            : "—"}
                        </p>
                        <p className="mt-0.5 text-xs text-[#E5E7EB]/55">
                          {rec.scheduled_date || "Date N/A"}{" "}
                          {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB]/10 pt-4">
                      <span className="mr-1 text-[11px] uppercase tracking-[0.14em] text-[#E5E7EB]/45">
                        Action :
                      </span>
                      {STATUS_ACTIONS.map((act) => (
                        <button
                          key={act.status}
                          type="button"
                          disabled={isUpdating || rec.status === act.status}
                          onClick={() =>
                            void handleUpdateStatus(rec.reference_code, act.status)
                          }
                          className={`rounded-sm border px-3 py-1.5 text-[11px] font-semibold transition disabled:opacity-40 ${act.style}`}
                        >
                          {act.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="obsidian-panel rounded-sm p-10 text-center text-sm text-[#E5E7EB]/60">
                Aucune demande corporate ou mariage enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, index) => (
                <div
                  key={inq.id || `${inq.customer_phone}-${index}`}
                  className="obsidian-panel rounded-sm p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#E5E7EB]">
                      {inq.customer_name || "Prospect"}
                    </p>
                    <span className="text-xs text-[#D4AF37]">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#E5E7EB]/80">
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
