"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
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
      "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "in_progress",
    label: "Préparation",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "ready",
    label: "Prêt Check-in",
    style:
      "border-[#0F6E56]/30 bg-[#0F6E56]/10 text-[#0F6E56] hover:bg-[#0F6E56]/20",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#0F172A]/20 bg-[#0F172A] text-[#FAF9F6] hover:bg-[#1E293B]",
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

function statusLabel(status: string): string {
  switch (status) {
    case "confirmed":
      return "Confirmée";
    case "in_progress":
      return "En préparation";
    case "ready":
      return "Prêt check-in";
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
      return "bg-emerald-100 text-emerald-900";
    case "in_progress":
      return "bg-sky-100 text-sky-900";
    case "ready":
      return "bg-[#0F6E56] text-white";
    case "completed":
      return "bg-[#0F172A] text-[#FAF9F6]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-amber-100 text-amber-900";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  async function fetchDashboard(pinToUse: string, isRefresh = false) {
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
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN staff invalide.");
        return;
      }

      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Impossible de contacter le serveur d'administration.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    newStatus: RecordStatus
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
          status: newStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: newStatus }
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

  const metrics = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const confirmedCount = records.filter((r) =>
      ["confirmed", "in_progress", "ready"].includes(r.status)
    ).length;
    const totalRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

    return {
      totalBookings: records.length,
      pendingCount,
      confirmedCount,
      totalRevenue,
      totalInquiries: inquiries.length,
    };
  }, [dashboard]);

  const filteredRecords = useMemo(() => {
    const list = dashboard?.records ?? [];
    const q = searchQuery.trim().toLowerCase();
    return list.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, searchQuery, statusFilter]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-12 text-[#FAF9F6]">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#FAF9F6] p-8 text-[#0F172A] shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#C59B5F]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-[#0F172A]">
                Portail Staff
              </h1>
              <p className="text-xs font-medium text-[#0F6E56]">
                {BUSINESS_NAME}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#0F172A]/70">
            Accès réservé à l&apos;équipe conciergerie & gestion locative
            (Bali, Bonapriso & Akwa).
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
              >
                Code PIN Staff
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/40" />
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez votre code PIN"
                  className="w-full rounded-xl border border-[#0F172A]/15 bg-white py-3 pl-10 pr-4 text-sm tracking-widest text-[#0F172A] focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
              <p className="mt-2 text-xs text-[#0F172A]/55">
                PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-semibold text-[#0F6E56] underline"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#1E293B] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4 text-[#C59B5F]" />
              )}
              Accéder au tableau de bord
            </button>
          </form>

          <div className="mt-6 border-t border-[#0F172A]/10 pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]/70 hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site vitrine
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#0F172A]/10 bg-[#0F172A] text-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight text-white">
                {BUSINESS_NAME} · Administration
              </h1>
              <p className="text-[11px] uppercase tracking-wider text-[#C59B5F]">
                Gestion Réservations & Demandes Corporate
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/80 hover:text-white sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-500/20 px-3.5 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sortir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
              <span>Réservations</span>
              <CalendarDays className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {metrics.totalBookings}
            </p>
            <p className="mt-1 text-xs text-[#0F6E56]">
              {metrics.pendingCount} en attente · {metrics.confirmedCount} actives
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-[#0F6E56]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#0F172A]">
              {formatXaf(metrics.totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#0F172A]/60">
              Hors dossiers annulés
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
              <span>À Confirmer</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {metrics.pendingCount}
            </p>
            <p className="mt-1 text-xs text-[#0F172A]/60">
              Traitement prioritaire
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0F172A]/60">
              <span>Demandes Corporate</span>
              <Inbox className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {metrics.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-[#0F172A]/60">
              Relocation & Diaspora
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-[#0F172A]/10 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "bookings"
                  ? "bg-[#0F172A] text-[#FAF9F6]"
                  : "text-[#0F172A]/70 hover:text-[#0F172A]"
              }`}
            >
              Réservations ({metrics.totalBookings})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#0F172A] text-[#FAF9F6]"
                  : "text-[#0F172A]/70 hover:text-[#0F172A]"
              }`}
            >
              Demandes Corporate & Diaspora ({metrics.totalInquiries})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, client..."
                  className="rounded-xl border border-[#0F172A]/15 bg-white py-2 pl-9 pr-3 text-xs text-[#0F172A] focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-[#0F172A]/15 bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#C59B5F] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="in_progress">En préparation</option>
                <option value="ready">Prêt check-in</option>
                <option value="completed">Terminée</option>
                <option value="cancelled">Annulée</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-10 text-center text-sm text-[#0F172A]/60">
                Aucune réservation ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#0F172A]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#0F172A]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${statusBadgeClass(rec.status)}`}
                        >
                          {statusLabel(rec.status)}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-[#0F172A]">
                        {rec.customer_name || "Client"}
                      </h3>
                      {rec.summary && (
                        <p className="mt-1 text-sm text-[#0F172A]/75">
                          {rec.summary}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#0F172A]/65">
                        {rec.customer_phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                            {rec.customer_phone}
                          </span>
                        )}
                        {rec.scheduled_date && (
                          <span>
                            Arrivée : <strong>{rec.scheduled_date}</strong>{" "}
                            {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-editorial text-xl font-semibold text-[#0F172A]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0F172A]/10 pt-4">
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F172A]/50">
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
                          void handleUpdateStatus(
                            rec.reference_code,
                            action.status
                          )
                        }
                        className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-45 ${action.style}`}
                      >
                        {updatingCode === rec.reference_code ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : rec.status === action.status ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : null}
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
            {(dashboard.inquiries ?? []).length === 0 ? (
              <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-10 text-center text-sm text-[#0F172A]/60">
                Aucune demande corporate ou diaspora enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#0F172A]/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#0F172A]">
                      {inq.customer_name || "Contact"}
                    </h3>
                    <span className="text-xs text-[#0F172A]/55">
                      {inq.created_at
                        ? new Date(inq.created_at).toLocaleDateString("fr-FR")
                        : ""}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs font-medium text-[#0F6E56]">
                    {inq.customer_phone && <span>{inq.customer_phone}</span>}
                    {inq.customer_email && <span>{inq.customer_email}</span>}
                  </div>
                  <p className="mt-3 whitespace-pre-line rounded-xl bg-[#FAF9F6] p-3.5 text-sm leading-relaxed text-[#0F172A]/85">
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
