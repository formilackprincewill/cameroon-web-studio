"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  Search,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_SHORT_NAME,
  formatXaf,
  getStatusLabelFr,
} from "@/lib/clinic-data";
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
    label: "En soin",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "ready",
    label: "Prêt / Suivi",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Terminer",
    style: "border-[#0C2340] bg-[#0C2340] text-white hover:bg-[#13335C]",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-200 bg-red-50 text-red-700 hover:bg-red-100",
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
        : Array.isArray(obj.appointments)
          ? obj.appointments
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
      return "bg-[#0C2340] text-white";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#FBF6EE] text-[#8C6429]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Code PIN invalide.");
        return;
      }
      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(data.data));
    } catch {
      setError("Impossible de joindre le serveur clinique.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    status: RecordStatus
  ) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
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
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setToast(data.error || "Erreur lors de la mise à jour du statut.");
        return;
      }
      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((r) =>
            r.reference_code === referenceCode ? { ...r, status } : r
          ),
        };
      });
      setToast(
        `Dossier ${referenceCode} mis à jour : ${getStatusLabelFr(status)}.`
      );
    } catch {
      setToast("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPin("");
    setToast(null);
    setError(null);
  }

  const stats = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    const pending = records.filter((r) => r.status === "pending").length;
    const confirmed = records.filter(
      (r) =>
        r.status === "confirmed" ||
        r.status === "in_progress" ||
        r.status === "ready"
    ).length;
    const revenueXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return {
      total: records.length,
      pending,
      confirmed,
      revenueXaf,
      inquiriesCount: inquiries.length,
    };
  }, [dashboard]);

  const filteredRecords = useMemo(() => {
    const records = dashboard?.records ?? [];
    return records.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        r.reference_code.toLowerCase().includes(q) ||
        (r.customer_name || "").toLowerCase().includes(q) ||
        (r.customer_phone || "").toLowerCase().includes(q) ||
        (r.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, statusFilter, searchQuery]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0C2340] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white p-8 text-[#0C2340] shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0C2340] text-[#0D9488]">
              <Stethoscope className="h-6 w-6" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] transition hover:text-[#0C2340]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>

          <h1 className="mt-6 font-editorial text-2xl font-semibold text-[#0C2340]">
            Portail Staff Clinique
          </h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            {BUSINESS_NAME} · Bastos, Yaoundé
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-pin"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
              >
                Code PIN Praticien / Secrétariat
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  required
                  placeholder="Entrez le code PIN"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFBFD] py-3 pl-10 pr-4 font-mono text-base tracking-widest text-[#0C2340] focus:border-[#0D9488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                />
              </div>
              <p className="mt-2 text-xs text-[#64748B]">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-semibold text-[#0D9488] underline"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C2340] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#13335C] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Accéder au tableau de bord"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0C2340]">
      {/* Header */}
      <header className="border-b border-[#E4EAF1] bg-[#0C2340] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#0D9488] ring-1 ring-[#C59B5F]/40">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-white">
                {BUSINESS_SHORT_NAME} · Espace Staff
              </h1>
              <p className="text-xs text-white/70">
                Gestion des rendez-vous patients & demandes diplomatiques
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C59B5F] px-4 py-2 text-xs font-semibold text-[#0C2340] transition hover:bg-[#D4AE74]"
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
          <div className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span>Total Rendez-vous</span>
              <Calendar className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-semibold text-[#0C2340]">
              {stats.total}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              {stats.pending} en attente de validation
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span>Dossiers Actifs</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-semibold text-[#0C2340]">
              {stats.confirmed}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Confirmés, en soin ou prêts
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span>Honoraires Indicatifs</span>
              <TrendingUp className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="mt-2 font-editorial text-2xl font-semibold text-[#0C2340]">
              {formatXaf(stats.revenueXaf)}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Hors dossiers annulés
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <span>Assurances & Urgences</span>
              <Inbox className="h-4 w-4 text-[#0C2340]" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-semibold text-[#0C2340]">
              {stats.inquiriesCount}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Messages secrétariat reçus
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#0D9488]/30 bg-[#F0FDFA] px-4 py-3 text-sm font-medium text-[#0C2340]">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-xs font-semibold text-[#0D9488]"
            >
              Fermer
            </button>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#E4EAF1] bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeTab === "appointments"
                  ? "bg-[#0C2340] text-white"
                  : "text-[#475569] hover:text-[#0C2340]"
              }`}
            >
              Rendez-vous ({stats.total})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0C2340] text-white"
                  : "text-[#475569] hover:text-[#0C2340]"
              }`}
            >
              Demandes & Conventions ({stats.inquiriesCount})
            </button>
          </div>

          {activeTab === "appointments" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, patient, soin..."
                  className="rounded-full border border-[#CBD5E1] bg-white py-2 pl-9 pr-4 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmés</option>
                <option value="in_progress">En soin</option>
                <option value="ready">Prêt / Suivi</option>
                <option value="completed">Terminés</option>
                <option value="cancelled">Annulés</option>
              </select>
            </div>
          )}
        </div>

        {/* Appointments List */}
        {activeTab === "appointments" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#E4EAF1] bg-white p-10 text-center text-sm text-[#64748B]">
                Aucun rendez-vous ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((record) => (
                <div
                  key={record.reference_code}
                  className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-bold text-[#0C2340]">
                          {record.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-xs font-semibold ${statusBadgeClass(
                            record.status
                          )}`}
                        >
                          {getStatusLabelFr(record.status)}
                        </span>
                        {record.record_kind === "emergency" && (
                          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                            Urgence
                          </span>
                        )}
                      </div>

                      <p className="mt-2 font-semibold text-[#0C2340]">
                        {record.customer_name || "Patient"}{" "}
                        {record.customer_phone && (
                          <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-[#475569]">
                            <Phone className="h-3 w-3" />
                            {record.customer_phone}
                          </span>
                        )}
                      </p>
                      {record.summary && (
                        <p className="mt-1 text-sm text-[#475569]">
                          {record.summary}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
                        {(record.scheduled_date || record.scheduled_time) && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                            {record.scheduled_date || "—"}{" "}
                            {record.scheduled_time
                              ? `à ${record.scheduled_time}`
                              : ""}
                          </span>
                        )}
                        {typeof record.total_xaf === "number" && (
                          <span className="font-semibold text-[#0C2340]">
                            {formatXaf(record.total_xaf)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {STATUS_ACTIONS.map((action) => (
                        <button
                          key={action.status}
                          type="button"
                          disabled={
                            updatingCode === record.reference_code ||
                            record.status === action.status
                          }
                          onClick={() =>
                            handleStatusUpdate(
                              record.reference_code,
                              action.status
                            )
                          }
                          className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${action.style}`}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#E4EAF1] bg-white p-10 text-center text-sm text-[#64748B]">
                Aucune demande reçue pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#E4EAF1] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-[#0C2340]">
                      {inq.customer_name || "Contact"}
                    </p>
                    <span className="text-xs text-[#64748B]">
                      {inq.customer_phone}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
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
