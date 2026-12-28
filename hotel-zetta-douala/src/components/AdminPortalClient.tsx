"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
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
import {
  BUSINESS_NAME,
  formatXaf,
  getStatusLabelFr,
} from "@/lib/catalog";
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
    style: "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100",
  },
  {
    status: "ready",
    label: "Chambre prête",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "in_progress",
    label: "Check-in",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "completed",
    label: "Check-out",
    style: "border-[#111827]/30 bg-[#111827] text-[#FAF8F4] hover:bg-[#1f2937]",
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
      return "bg-[#111827] text-[#FAF8F4]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#F3EFE6] text-[#7C5A34]";
  }
}

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Code PIN incorrect ou accès refusé."
        );
        return;
      }
      setAuthenticatedPin(targetPin);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setErrorMsg("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    nextStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToastMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          reference_code: referenceCode,
          status: nextStatus,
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
          rec.reference_code === referenceCode
            ? { ...rec, status: nextStatus }
            : rec
        ),
      }));
      setToastMsg(
        `Dossier ${referenceCode} mis à jour : ${getStatusLabelFr(nextStatus)}`
      );
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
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
    const total = dashboard.records.length;
    const pending = dashboard.records.filter(
      (r) => r.status === "pending"
    ).length;
    const confirmed = dashboard.records.filter(
      (r) =>
        r.status === "confirmed" ||
        r.status === "in_progress" ||
        r.status === "ready"
    ).length;
    const revenue = dashboard.records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
    return { total, pending, confirmed, revenue };
  }, [dashboard.records]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#111827] px-4 py-12 text-[#FAF8F4]">
        <div className="w-full max-w-md rounded-3xl border border-[#C59B5F]/30 bg-[#FAF8F4] p-8 text-[#111827] shadow-2xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7C5A34] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Retour au site</span>
            </Link>
            <ShieldCheck className="h-5 w-5 text-[#C59B5F]" />
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7C5A34]">
              {BUSINESS_NAME}
            </p>
            <h1 className="font-editorial mt-1 text-3xl font-semibold text-[#111827]">
              Portail Réception &amp; Staff
            </h1>
            <p className="mt-2 text-sm text-[#4B5563]">
              Accès réservé à la réception pour gérer les réservations de
              chambres et demandes corporate.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
              >
                Code PIN Réception
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C5A34]" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez le code PIN"
                  className="w-full rounded-xl border border-[#7C5A34]/25 bg-white py-3.5 pl-11 pr-4 text-sm tracking-widest text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                />
              </div>
              <p className="mt-2 text-xs text-[#6B7280]">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-semibold text-[#7C5A34] underline"
                >
                  2370
                </button>
              </p>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.trim().length < 4}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition-colors hover:bg-[#1f2937] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#C59B5F]" />
                  <span>Vérification...</span>
                </>
              ) : (
                <span>Ouvrir le tableau de bord</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#111827]">
      <header className="border-b border-[#C59B5F]/20 bg-[#111827] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-3 py-1.5 text-xs text-[#FAF8F4]/80 hover:border-[#C59B5F] hover:text-[#C59B5F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site public</span>
            </Link>
            <div>
              <h1 className="font-editorial text-2xl font-semibold">
                {BUSINESS_NAME} — Réception
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                Makepe, Douala · Gestion en temps réel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 px-4 py-2 text-xs font-semibold text-[#C59B5F] hover:bg-[#C59B5F] hover:text-[#111827]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Actualiser</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setToastMsg(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-4 py-2 text-xs font-medium text-[#FAF8F4]/80 hover:border-red-400 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#7C5A34]/15 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              <span>Réservations</span>
              <BedDouble className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#111827]">
              {metrics.total}
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C5A34]/15 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              <span>En attente</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#7C5A34]">
              {metrics.pending}
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C5A34]/15 bg-white p-5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
              <span>Confirmées / Actives</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-semibold text-emerald-800">
              {metrics.confirmed}
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C5A34]/15 bg-[#111827] p-5 text-[#FAF8F4]">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B5F]">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-semibold text-[#FAF8F4] sm:text-3xl">
              {formatXaf(metrics.revenue)}
            </p>
          </div>
        </div>

        {toastMsg && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-900">
            {toastMsg}
          </div>
        )}

        {errorMsg && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-medium text-red-800">
            {errorMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#7C5A34]/20 bg-[#F3EFE6] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                activeTab === "bookings"
                  ? "bg-[#111827] text-[#FAF8F4]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              <BedDouble className="h-3.5 w-3.5" />
              <span>Réservations ({dashboard.records.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                activeTab === "inquiries"
                  ? "bg-[#111827] text-[#FAF8F4]"
                  : "text-[#4B5563] hover:text-[#111827]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Demandes Corporate ({dashboard.inquiries.length})</span>
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher référence, nom..."
                  className="rounded-full border border-[#7C5A34]/20 bg-white py-2 pl-9 pr-4 text-xs text-[#111827] focus:border-[#C59B5F] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#7C5A34]/20 bg-white px-4 py-2 text-xs font-medium text-[#111827] focus:border-[#C59B5F] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmées</option>
                <option value="ready">Chambre prête</option>
                <option value="in_progress">Séjour en cours</option>
                <option value="completed">Terminées</option>
                <option value="cancelled">Annulées</option>
              </select>
            </div>
          )}
        </div>

        {/* Bookings list */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#7C5A34]/15 bg-white p-10 text-center text-sm text-[#6B7280]">
                Aucune réservation ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-3xl border border-[#7C5A34]/15 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-bold text-[#111827]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {getStatusLabelFr(rec.status)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#111827]">
                        {rec.customer_name || "Client"} ·{" "}
                        <span className="font-normal text-[#4B5563]">
                          {rec.customer_phone || "—"}
                        </span>
                      </p>
                      {rec.summary && (
                        <p className="mt-1 text-xs text-[#4B5563]">
                          {rec.summary}
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="font-editorial text-2xl font-semibold text-[#7C5A34]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        Arrivée : {rec.scheduled_date || "—"}{" "}
                        {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#7C5A34]/10 pt-4">
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                      Actions :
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
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                      >
                        {updatingCode === rec.reference_code
                          ? "..."
                          : action.label}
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
              <div className="rounded-3xl border border-[#7C5A34]/15 bg-white p-10 text-center text-sm text-[#6B7280]">
                Aucune demande corporate ou transfert enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-3xl border border-[#7C5A34]/15 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-[#111827]">
                      {inq.customer_name || "Contact"}{" "}
                      <span className="font-normal text-[#4B5563]">
                        · {inq.customer_phone || "—"}
                      </span>
                    </p>
                    {inq.customer_email && (
                      <span className="text-xs text-[#7C5A34]">
                        {inq.customer_email}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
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
