"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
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
import { BUSINESS_NAME, DEMO_ADMIN_PIN, formatXaf } from "@/lib/catalog";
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
  status?: string;
  created_at?: string;
}

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const STATUS_LABELS: Record<string, { label: string; cls: string }> = {
  pending: {
    label: "En attente",
    cls: "border-amber-400/35 bg-amber-500/15 text-amber-200",
  },
  confirmed: {
    label: "Confirmée",
    cls: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
  },
  in_progress: {
    label: "En préparation",
    cls: "border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5E2A8]",
  },
  ready: {
    label: "Table Prête",
    cls: "border-sky-400/40 bg-sky-500/15 text-sky-200",
  },
  completed: {
    label: "Terminée",
    cls: "border-white/20 bg-white/10 text-[#F8F5EE]/80",
  },
  cancelled: {
    label: "Annulée",
    cls: "border-red-400/35 bg-red-500/15 text-red-200",
  },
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
      "border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25",
  },
  {
    status: "in_progress",
    label: "En préparation",
    style:
      "border-amber-400/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25",
  },
  {
    status: "ready",
    label: "Table Prête",
    style: "border-sky-400/35 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#D4AF37]/40 bg-[#D4AF37]/20 text-[#F5E2A8] hover:bg-[#D4AF37]/30",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-400/35 bg-red-500/15 text-red-200 hover:bg-red-500/25",
  },
];

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = Array.isArray(obj.records)
    ? (obj.records as AdminRecord[])
    : Array.isArray(obj.bookings)
      ? (obj.bookings as AdminRecord[])
      : [];
  const inquiries = Array.isArray(obj.inquiries)
    ? (obj.inquiries as AdminInquiry[])
    : [];
  return { records, inquiries };
}

export function AdminPortalClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">("records");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN invalide.");
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setActivePin(pinToUse);
    } catch {
      setError("Impossible de contacter le serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pinInput.trim());
  }

  async function handleStatusChange(record: AdminRecord, nextStatus: RecordStatus) {
    if (!activePin) return;
    const key = `${record.reference_code}:${nextStatus}`;
    setUpdatingKey(key);
    setFeedback(null);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: "record",
          id: record.id ?? record.reference_code,
          reference_code: record.reference_code,
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => ({
        ...prev,
        records: prev.records.map((item) =>
          item.reference_code === record.reference_code
            ? { ...item, status: nextStatus }
            : item
        ),
      }));
      setFeedback(
        `Statut de ${record.reference_code} mis à jour : ${
          STATUS_LABELS[nextStatus]?.label ?? nextStatus
        }.`
      );
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const stats = useMemo(() => {
    const total = dashboard.records.length;
    const pending = dashboard.records.filter((r) => r.status === "pending").length;
    const confirmed = dashboard.records.filter(
      (r) => r.status === "confirmed" || r.status === "ready"
    ).length;
    const revenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return {
      total,
      pending,
      confirmed,
      inquiries: dashboard.inquiries.length,
      revenue,
    };
  }, [dashboard]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      const matchStatus = statusFilter === "all" || rec.status === statusFilter;
      const matchQuery =
        !q ||
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [dashboard.records, searchQuery, statusFilter]);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-12 text-[#F8F5EE]">
        <div className="luxury-card w-full max-w-md rounded-3xl p-7 sm:p-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#F8F5EE]/65 transition hover:text-[#D4AF37]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#F5E2A8]">
              Accès Staff
            </span>
          </div>

          <div className="mt-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-3xl font-semibold text-[#F8F5EE]">
              Portail Staff {BUSINESS_NAME}
            </h1>
            <p className="mt-2 text-xs text-[#F8F5EE]/65">
              Connectez-vous avec votre code PIN pour gérer les tables VIP,
              grillades et demandes de privatisation.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                Code PIN Staff
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="luxury-input w-full rounded-xl px-4 py-3.5 text-center font-mono text-lg tracking-[0.4em]"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-400/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B45309] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Accéder au Tableau de Bord"
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0B0D12]/60 px-4 py-3 text-xs text-[#F8F5EE]/60">
            <span>Mode démonstration</span>
            <button
              type="button"
              onClick={() => {
                setPinInput(DEMO_ADMIN_PIN);
                void fetchDashboard(DEMO_ADMIN_PIN);
              }}
              className="inline-flex items-center gap-1 font-mono font-semibold text-[#D4AF37] hover:underline"
            >
              <Sparkles className="h-3 w-3" />
              Utiliser PIN {DEMO_ADMIN_PIN}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F8F5EE]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/15 bg-[#0B0D12]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 font-display text-lg font-bold text-[#D4AF37]">
              M²
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-[#F8F5EE]">
                {BUSINESS_NAME} — Console Staff
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]/80">
                Bastos · Gestion Temps Réel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-[#F8F5EE]/80 transition hover:border-[#D4AF37]/45 hover:text-[#F8F5EE]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2 text-xs font-medium text-[#F5E2A8] transition hover:bg-[#D4AF37]/20"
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
                setPinInput("");
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-200 transition hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="luxury-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#F8F5EE]/60">
              <span>Réservations VIP</span>
              <Crown className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-[#F8F5EE]">
              {stats.total}
            </p>
            <p className="mt-1 text-xs text-[#F8F5EE]/55">
              {stats.pending} en attente de confirmation
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#F8F5EE]/60">
              <span>Confirmées / Prêtes</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-300">
              {stats.confirmed}
            </p>
            <p className="mt-1 text-xs text-[#F8F5EE]/55">
              Tables prêtes à accueillir
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#F8F5EE]/60">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-[#D4AF37]" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-[#D4AF37]">
              {formatXaf(stats.revenue)}
            </p>
            <p className="mt-1 text-xs text-[#F8F5EE]/55">
              Hors réservations annulées
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-xs text-[#F8F5EE]/60">
              <span>Demandes Privatisation</span>
              <Inbox className="h-4 w-4 text-sky-300" />
            </div>
            <p className="mt-2 font-display text-3xl font-bold text-[#F8F5EE]">
              {stats.inquiries}
            </p>
            <p className="mt-1 text-xs text-[#F8F5EE]/55">
              Anniversaires &amp; Corporate
            </p>
          </div>
        </div>

        {/* Feedback / Error banners */}
        {feedback && (
          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {feedback}
          </div>
        )}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-xs text-red-200">
            {error}
          </div>
        )}

        {/* Tabs & Filters */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-full border border-[#D4AF37]/25 bg-[#141821] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                activeTab === "records"
                  ? "bg-[#D4AF37] text-[#0B0D12]"
                  : "text-[#F8F5EE]/75 hover:text-[#F8F5EE]"
              }`}
            >
              Réservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#D4AF37] text-[#0B0D12]"
                  : "text-[#F8F5EE]/75 hover:text-[#F8F5EE]"
              }`}
            >
              Privatisation &amp; Contact ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Code, nom, téléphone..."
                  className="luxury-input rounded-full py-2 pl-9 pr-4 text-xs"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="luxury-input rounded-full px-4 py-2 text-xs"
              >
                <option value="all" className="bg-[#141821]">
                  Tous les statuts
                </option>
                {Object.entries(STATUS_LABELS).map(([key, meta]) => (
                  <option key={key} value={key} className="bg-[#141821]">
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Content Lists */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="luxury-card rounded-3xl p-10 text-center text-sm text-[#F8F5EE]/60">
                Aucune réservation ne correspond à vos critères actuels.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const statusInfo =
                  STATUS_LABELS[rec.status] ?? STATUS_LABELS.pending;
                return (
                  <div
                    key={rec.id || rec.reference_code}
                    className="luxury-card rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-base font-bold text-[#D4AF37]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${statusInfo.cls}`}
                          >
                            {statusInfo.label}
                          </span>
                        </div>
                        <p className="mt-2 text-base font-semibold text-[#F8F5EE]">
                          {rec.customer_name || "Client VIP"}
                        </p>
                        {rec.summary && (
                          <p className="mt-1 text-xs text-[#F8F5EE]/75">
                            {rec.summary}
                          </p>
                        )}
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold text-[#D4AF37]">
                          {formatXaf(rec.total_xaf ?? 0)}
                        </p>
                        <div className="mt-1 flex items-center justify-end gap-3 text-xs text-[#F8F5EE]/65">
                          {rec.scheduled_date && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {rec.scheduled_date}
                            </span>
                          )}
                          {rec.scheduled_time && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {rec.scheduled_time}
                            </span>
                          )}
                        </div>
                        {rec.customer_phone && (
                          <a
                            href={`tel:${rec.customer_phone.replace(/\s+/g, "")}`}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-[#F5E2A8] hover:underline"
                          >
                            <Phone className="h-3 w-3" />
                            {rec.customer_phone}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {STATUS_ACTIONS.map((action) => {
                        const key = `${rec.reference_code}:${action.status}`;
                        const isBusy = updatingKey === key;
                        const isCurrent = rec.status === action.status;
                        return (
                          <button
                            key={action.status}
                            type="button"
                            disabled={isBusy || isCurrent}
                            onClick={() =>
                              void handleStatusChange(rec, action.status)
                            }
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition disabled:opacity-45 ${action.style}`}
                          >
                            {isBusy && (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            )}
                            {action.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="luxury-card rounded-3xl p-10 text-center text-sm text-[#F8F5EE]/60">
                Aucune demande de privatisation ou d&apos;événement pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="luxury-card rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-base font-semibold text-[#F8F5EE]">
                      {inq.customer_name || "Contact Événementiel"}
                    </p>
                    {inq.customer_phone && (
                      <a
                        href={`tel:${inq.customer_phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {inq.customer_phone}
                      </a>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/80">
                    {inq.message}
                  </p>
                  {inq.customer_email && (
                    <p className="mt-2 text-xs text-[#F8F5EE]/50">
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
