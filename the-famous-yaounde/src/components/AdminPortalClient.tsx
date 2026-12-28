"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  Wine,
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
      "border-emerald-400/40 bg-emerald-950/50 text-emerald-200 hover:bg-emerald-900/70",
  },
  {
    status: "in_progress",
    label: "En préparation",
    style:
      "border-amber-400/40 bg-amber-950/50 text-amber-200 hover:bg-amber-900/70",
  },
  {
    status: "ready",
    label: "Table prête",
    style: "border-sky-400/40 bg-sky-950/50 text-sky-200 hover:bg-sky-900/70",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#D4AF37]/50 bg-[#D4AF37] text-[#0E0C0B] hover:bg-[#E6C96E]",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-400/35 bg-red-950/50 text-red-200 hover:bg-red-900/70",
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

function statusLabel(status: string): string {
  switch (status) {
    case "confirmed":
      return "Confirmée";
    case "in_progress":
      return "En préparation";
    case "ready":
      return "Table prête";
    case "completed":
      return "Terminée";
    case "cancelled":
      return "Annulée";
    default:
      return "En attente";
  }
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case "confirmed":
      return "border border-emerald-400/40 bg-emerald-950/60 text-emerald-200";
    case "in_progress":
      return "border border-amber-400/40 bg-amber-950/60 text-amber-200";
    case "ready":
      return "border border-sky-400/40 bg-sky-950/60 text-sky-200";
    case "completed":
      return "border border-[#D4AF37]/50 bg-[#D4AF37]/20 text-[#E6C96E]";
    case "cancelled":
      return "border border-red-400/40 bg-red-950/60 text-red-200";
    default:
      return "border border-[#7A1E2E] bg-[#7A1E2E]/40 text-[#FAF7F2]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function fetchDashboard(targetPin: string, isRefresh = false) {
    setError(null);
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        data?: unknown;
      };

      if (!res.ok || !json.ok) {
        setError(json.error || "Code PIN invalide ou accès refusé.");
        return;
      }

      setDashboard(normalizeDashboard(json.data));
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Erreur réseau lors de la connexion au portail équipe.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    void fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: newStatus,
        }),
      });

      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de mettre à jour le statut.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((rec) =>
          rec.reference_code === referenceCode
            ? { ...rec, status: newStatus }
            : rec
        ),
      }));

      setToast(
        `Réservation ${referenceCode} mise à jour → ${statusLabel(newStatus)}.`
      );
    } catch {
      setError("Erreur réseau lors de la mise à jour du statut.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = dashboard.records.length;
    const pending = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const active = dashboard.records.filter((r) =>
      ["confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const estimatedRevenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

    return {
      total,
      pending,
      active,
      estimatedRevenue,
      inquiriesCount: dashboard.inquiries.length,
    };
  }, [dashboard]);

  if (!authenticatedPin) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0E0C0B] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#1A1514] to-[#110E0D] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF7F2]/65 hover:text-[#D4AF37]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#7A1E2E]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6C96E]">
              <Wine className="h-3 w-3" />
              Bastos
            </span>
          </div>

          <div className="mt-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#7A1E2E]/30 text-[#D4AF37]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-editorial mt-5 text-3xl font-semibold text-[#FAF7F2]">
              Portail Équipe
            </h1>
            <p className="mt-2 text-sm text-[#FAF7F2]/65">
              {BUSINESS_NAME} — Gestion des tables, terrasses VIP et demandes de
              privatisation.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
              >
                Code PIN Maître d&apos;Hôtel
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#D4AF37]/30 bg-[#0E0C0B] px-4 py-3.5 text-center text-lg tracking-[0.4em] text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
              />
              <p className="mt-2 text-center text-xs text-[#FAF7F2]/50">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-semibold text-[#D4AF37] underline underline-offset-4 hover:text-[#E6C96E]"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-center text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.trim().length < 4}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0C0B] transition-all hover:bg-[#E6C96E] disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Accéder au Tableau de Bord
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0E0C0B] pb-20 text-[#FAF7F2]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#0E0C0B]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/25 px-3.5 py-1.5 text-xs text-[#FAF7F2]/80 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                {BUSINESS_NAME} — Console Équipe
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                Bastos, Yaoundé · Temps Réel Supabase
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 px-4 py-2 text-xs font-medium text-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setToast(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-950/30 px-4 py-2 text-xs font-medium text-red-200 hover:bg-red-950/60"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Total Réservations
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#FAF7F2]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              En Attente / Actives
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#FAF7F2]">
              {stats.pending}{" "}
              <span className="text-base font-sans text-[#FAF7F2]/50">
                / {stats.active} actives
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-5">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              <TrendingUp className="h-3.5 w-3.5" />
              Volume Estimé
            </p>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#E6C96E]">
              {formatXaf(stats.estimatedRevenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-5">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              <Inbox className="h-3.5 w-3.5" />
              Privatisations &amp; Galas
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#FAF7F2]">
              {stats.inquiriesCount}
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-950/40 px-5 py-3.5 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            {toast}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-2xl border border-red-400/40 bg-red-950/40 px-5 py-3.5 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Tabs & Filters */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-5 md:flex-row md:items-center">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                activeTab === "records"
                  ? "bg-[#D4AF37] text-[#0E0C0B]"
                  : "border border-[#D4AF37]/25 bg-[#161211] text-[#FAF7F2]/75 hover:border-[#D4AF37]"
              }`}
            >
              Réservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                activeTab === "inquiries"
                  ? "bg-[#D4AF37] text-[#0E0C0B]"
                  : "border border-[#D4AF37]/25 bg-[#161211] text-[#FAF7F2]/75 hover:border-[#D4AF37]"
              }`}
            >
              Galas &amp; Privatisations ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]/70" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, nom, tél..."
                  className="rounded-full border border-[#D4AF37]/25 bg-[#161211] py-2 pl-10 pr-4 text-xs text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrer par statut"
                className="rounded-full border border-[#D4AF37]/25 bg-[#161211] px-4 py-2 text-xs text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="in_progress">En préparation</option>
                <option value="ready">Table prête</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#151110] p-12 text-center text-sm text-[#FAF7F2]/60">
                Aucune réservation ne correspond à vos filtres.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const isUpdating = updatingCode === rec.reference_code;
                const phoneClean = (rec.customer_phone || "").replace(
                  /[^\d]/g,
                  ""
                );
                return (
                  <article
                    key={rec.reference_code}
                    className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-5 transition-all hover:border-[#D4AF37]/40 sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-editorial text-lg font-semibold tracking-wide text-[#D4AF37]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${statusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {statusLabel(rec.status)}
                          </span>
                          {rec.scheduled_date && (
                            <span className="inline-flex items-center gap-1 text-xs text-[#FAF7F2]/70">
                              <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {rec.scheduled_date}
                            </span>
                          )}
                          {rec.scheduled_time && (
                            <span className="inline-flex items-center gap-1 text-xs text-[#FAF7F2]/70">
                              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {rec.scheduled_time}
                            </span>
                          )}
                        </div>

                        <p className="text-base font-semibold text-[#FAF7F2]">
                          {rec.customer_name || "Convive"}
                          {rec.customer_phone && (
                            <span className="ml-2 text-xs font-normal text-[#FAF7F2]/60">
                              · {rec.customer_phone}
                            </span>
                          )}
                        </p>

                        {rec.summary && (
                          <p className="text-sm text-[#FAF7F2]/75">
                            {rec.summary}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col items-start gap-2 lg:items-end">
                        <p className="font-editorial text-xl font-semibold text-[#E6C96E]">
                          {typeof rec.total_xaf === "number"
                            ? formatXaf(rec.total_xaf)
                            : "—"}
                        </p>
                        {phoneClean && (
                          <a
                            href={`https://wa.me/${phoneClean}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Contacter le client
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#D4AF37]/10 pt-4">
                      <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/50">
                        Action :
                      </span>
                      {STATUS_ACTIONS.map((action) => (
                        <button
                          key={action.status}
                          type="button"
                          disabled={isUpdating || rec.status === action.status}
                          onClick={() =>
                            void handleStatusUpdate(
                              rec.reference_code,
                              action.status
                            )
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40 ${action.style}`}
                        >
                          {isUpdating ? "..." : action.label}
                        </button>
                      ))}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#151110] p-12 text-center text-sm text-[#FAF7F2]/60">
                Aucune demande de privatisation ou de gala enregistrée pour le
                moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <article
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#D4AF37]/20 bg-[#161211] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                      {inq.customer_name || "Organisation"}
                    </h3>
                    <span className="text-xs text-[#D4AF37]">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/80">
                    {inq.message}
                  </p>
                  {inq.created_at && (
                    <p className="mt-3 text-xs text-[#FAF7F2]/45">
                      Reçue le{" "}
                      {new Date(inq.created_at).toLocaleString("fr-FR")}
                    </p>
                  )}
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
