"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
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

const STATUS_ACTIONS: Array<{
  status: RecordStatus;
  label: string;
  style: string;
}> = [
  {
    status: "confirmed",
    label: "Confirmer",
    style:
      "border-[#0D9488]/30 bg-[#E6F6F4] text-[#0D9488] hover:bg-[#d1efeb]",
  },
  {
    status: "in_progress",
    label: "En séjour",
    style: "border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100",
  },
  {
    status: "completed",
    label: "Terminer",
    style:
      "border-[#0E294B]/30 bg-[#0E294B] text-[#FAF7F2] hover:bg-[#081A31]",
  },
  {
    status: "cancelled",
    label: "Annuler",
    style: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
  },
];

const STATUS_LABELS: Record<string, { label: string; badge: string }> = {
  pending: {
    label: "En attente",
    badge: "bg-[#F7E8D4] text-[#B3812D]",
  },
  confirmed: {
    label: "Confirmée",
    badge: "bg-[#E6F6F4] text-[#0D9488]",
  },
  in_progress: {
    label: "En séjour",
    badge: "bg-sky-100 text-sky-900",
  },
  ready: {
    label: "Chambre prête",
    badge: "bg-emerald-100 text-emerald-900",
  },
  completed: {
    label: "Terminée",
    badge: "bg-[#0E294B] text-[#FAF7F2]",
  },
  cancelled: {
    label: "Annulée",
    badge: "bg-red-100 text-red-800",
  },
};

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
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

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
        setError(payload.error || "Accès refusé. Vérifiez votre code PIN.");
        return;
      }
      setAuthenticatedPin(pinValue);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Erreur réseau lors de la connexion au portail staff.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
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
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Échec de la mise à jour du statut.");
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
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const stats = useMemo(() => {
    const records = dashboard.records;
    const total = records.length;
    const pending = records.filter((r) => r.status === "pending").length;
    const confirmed = records.filter(
      (r) => r.status === "confirmed" || r.status === "in_progress"
    ).length;
    const revenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

    return { total, pending, confirmed, revenue };
  }, [dashboard.records]);

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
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
  }, [dashboard.records, search, statusFilter]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#081A31] px-4 py-12 text-[#FAF7F2]">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0E294B] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF7F2]/75 hover:text-[#D4A045]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#081A31] text-[#D4A045]">
              <Waves className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D9488]">
              Portail Réception &amp; Direction
            </p>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold text-white">
              {BUSINESS_NAME}
            </h1>
            <p className="mt-2 text-sm text-[#FAF7F2]/75">
              Connectez-vous avec votre code PIN personnel pour gérer les
              réservations de chambres et les demandes d&apos;événements.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff_pin"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A045]"
              >
                <Lock className="h-3.5 w-3.5" />
                Code PIN Réception
              </label>
              <input
                id="staff_pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="Saisissez le code PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-white/15 bg-[#081A31] px-4 py-3.5 text-center text-lg font-semibold tracking-[0.3em] text-white placeholder:tracking-normal placeholder:text-white/35 outline-none focus:border-[#D4A045]"
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.trim().length < 4}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A045] px-6 py-3.5 text-sm font-semibold text-[#081A31] transition-colors hover:bg-[#e4b359] disabled:opacity-60"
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

          <p className="mt-5 text-center text-xs text-[#FAF7F2]/55">
            PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => setPin("2370")}
              className="font-semibold text-[#D4A045] underline-offset-2 hover:underline"
            >
              2370
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0E294B]">
      <header className="border-b border-[#0E294B]/10 bg-[#0E294B] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#081A31] text-[#D4A045]">
              <Waves className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-white">
                {BUSINESS_NAME} · Réception
              </h1>
              <p className="text-xs text-[#FAF7F2]/70">
                Gestion des réservations &amp; demandes événements
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setDashboard({ records: [], inquiries: [] });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A045] px-4 py-2 text-xs font-semibold text-[#081A31] hover:bg-[#e4b359]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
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
          <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0E294B]/60">
              <span>Total réservations</span>
              <CalendarCheck className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#0E294B]">
              {stats.total}
            </p>
          </div>
          <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0E294B]/60">
              <span>En attente</span>
              <Clock className="h-4 w-4 text-[#D4A045]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#B3812D]">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0E294B]/60">
              <span>Confirmées / En séjour</span>
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#0D9488]">
              {stats.confirmed}
            </p>
          </div>
          <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#0E294B]/60">
              <span>Volume estimé</span>
              <TrendingUp className="h-4 w-4 text-[#0E294B]" />
            </div>
            <p className="font-editorial mt-2 text-2xl font-bold text-[#0E294B]">
              {formatXaf(stats.revenue)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#0E294B]/15 bg-[#F2EBE0] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                activeTab === "bookings"
                  ? "bg-[#0E294B] text-[#FAF7F2]"
                  : "text-[#0E294B]/75 hover:text-[#0E294B]"
              }`}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Réservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                activeTab === "inquiries"
                  ? "bg-[#0E294B] text-[#FAF7F2]"
                  : "text-[#0E294B]/75 hover:text-[#0E294B]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Demandes Événements ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E294B]/45" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Code, nom, téléphone..."
                  className="rounded-full border border-[#0E294B]/15 bg-white py-2 pl-10 pr-4 text-xs text-[#0E294B] outline-none focus:border-[#0D9488]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#0E294B]/15 bg-white px-4 py-2 text-xs font-medium text-[#0E294B] outline-none focus:border-[#0D9488]"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmées</option>
                <option value="in_progress">En séjour</option>
                <option value="completed">Terminées</option>
                <option value="cancelled">Annulées</option>
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-10 text-center text-sm text-[#0E294B]/65">
                Aucune réservation ne correspond à ce filtre.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const meta =
                  STATUS_LABELS[rec.status] ?? STATUS_LABELS.pending;
                const cleanPhone = (rec.customer_phone || "").replace(
                  /[^\d]/g,
                  ""
                );
                return (
                  <div
                    key={rec.reference_code}
                    className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-editorial text-lg font-bold text-[#0E294B]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${meta.badge}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-[#0E294B]">
                          {rec.customer_name || "Client"} ·{" "}
                          <span className="font-normal text-[#0E294B]/75">
                            {rec.customer_phone || "—"}
                          </span>
                        </p>
                        {rec.summary && (
                          <p className="mt-1 text-sm text-[#0E294B]/75">
                            {rec.summary}
                          </p>
                        )}
                        {rec.scheduled_date && (
                          <p className="mt-1 text-xs text-[#0E294B]/55">
                            Arrivée : {rec.scheduled_date}
                            {rec.scheduled_time ? ` à ${rec.scheduled_time}` : ""}
                          </p>
                        )}
                      </div>

                      <div className="text-right">
                        <p className="font-editorial text-xl font-bold text-[#0E294B]">
                          {typeof rec.total_xaf === "number"
                            ? formatXaf(rec.total_xaf)
                            : "—"}
                        </p>
                        {cleanPhone && (
                          <a
                            href={`https://wa.me/${cleanPhone}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp client
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#0E294B]/10 pt-4">
                      <span className="mr-2 text-xs font-medium text-[#0E294B]/55">
                        Changer le statut :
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
                            handleUpdateStatus(
                              rec.reference_code,
                              action.status
                            )
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${action.style}`}
                        >
                          {updatingCode === rec.reference_code
                            ? "..."
                            : action.label}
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
              <div className="rounded-3xl border border-[#0E294B]/10 bg-white p-10 text-center text-sm text-[#0E294B]/65">
                Aucune demande d&apos;événement reçue pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? idx}
                  className="rounded-3xl border border-[#0E294B]/10 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#0E294B]">
                        {inq.customer_name || "Contact"}
                      </p>
                      <p className="text-xs text-[#0E294B]/70">
                        {inq.customer_phone || "—"}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-[#0E294B]/50">
                        {new Date(inq.created_at).toLocaleDateString("fr-FR")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 rounded-2xl bg-[#FAF7F2] p-4 text-sm text-[#0E294B]/85">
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
