"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/hotel";

interface AdminRecord {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status?: string;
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
  id: string;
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

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "in_progress", label: "Séjour en cours" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouveau" },
  { value: "contacted", label: "Contacté" },
  { value: "resolved", label: "Traité" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const rawRecords = Array.isArray(obj.records)
    ? obj.records
    : Array.isArray(obj.bookings)
      ? obj.bookings
      : [];
  const rawInquiries = Array.isArray(obj.inquiries) ? obj.inquiries : [];

  return {
    records: rawRecords as AdminRecord[],
    inquiries: rawInquiries as AdminInquiry[],
  };
}

function getStatusBadgeClass(status?: string): string {
  switch ((status || "").toLowerCase()) {
    case "confirmed":
      return "border-emerald-300 bg-emerald-50 text-emerald-800";
    case "in_progress":
      return "border-amber-300 bg-amber-50 text-amber-800";
    case "completed":
    case "resolved":
      return "border-stone-300 bg-stone-100 text-stone-700";
    case "cancelled":
      return "border-red-300 bg-red-50 text-red-700";
    case "contacted":
      return "border-sky-300 bg-sky-50 text-sky-800";
    default:
      return "border-terracotta/30 bg-terracotta-soft text-terracotta-dark";
  }
}

function getStatusLabel(status?: string): string {
  const map: Record<string, string> = {
    pending: "En attente",
    confirmed: "Confirmée",
    in_progress: "Séjour en cours",
    completed: "Terminée",
    cancelled: "Annulée",
    new: "Nouveau",
    contacted: "Contacté",
    resolved: "Traité",
  };
  return map[(status || "").toLowerCase()] ?? (status || "En attente");
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    setFeedbackMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Code PIN invalide ou accès refusé."
        );
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(pinToUse);
    } catch {
      setErrorMsg(
        "Impossible de joindre le serveur. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin);
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!authenticatedPin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setErrorMsg(null);
    setFeedbackMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Échec de la mise à jour du statut."
        );
        return;
      }

      if (recordType === "record") {
        setDashboard((prev) => ({
          ...prev,
          records: prev.records.map((r) =>
            r.id === id ? { ...r, status: nextStatus } : r
          ),
        }));
      } else {
        setDashboard((prev) => ({
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status: nextStatus } : inq
          ),
        }));
      }

      setFeedbackMsg("Statut mis à jour avec succès.");
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.records;
    return dashboard.records.filter((r) =>
      [
        r.reference_code,
        r.customer_name,
        r.customer_phone,
        r.summary,
        r.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.records, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.inquiries;
    return dashboard.inquiries.filter((inq) =>
      [
        inq.customer_name,
        inq.customer_phone,
        inq.customer_email,
        inq.message,
        inq.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.inquiries, searchQuery]);

  const stats = useMemo(() => {
    const totalBookings = dashboard.records.length;
    const pendingBookings = dashboard.records.filter(
      (r) => (r.status || "pending").toLowerCase() === "pending"
    ).length;
    const totalRevenue = dashboard.records
      .filter((r) => (r.status || "").toLowerCase() !== "cancelled")
      .reduce((acc, r) => acc + Number(r.total_xaf || 0), 0);
    const totalInquiries = dashboard.inquiries.length;
    return { totalBookings, pendingBookings, totalRevenue, totalInquiries };
  }, [dashboard]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-sand px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-sand-line bg-white p-8 shadow-xl shadow-espresso/5">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-gold shadow-md">
              <Lock className="h-6 w-6" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
              Portail Personnel · Domayo
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-espresso">
              {BUSINESS_NAME}
            </h1>
            <p className="mt-2 text-sm text-ochre-muted">
              Saisissez le code PIN de la réception pour gérer les réservations
              et demandes de missions / excursions.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin_pin"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
              >
                Code PIN Personnel
              </label>
              <input
                id="admin_pin"
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-espresso outline-none focus:border-terracotta focus:bg-white"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-center text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-dark disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Accéder au Tableau de Bord
                </>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-gold/40 bg-gold-soft/70 p-3.5 text-center">
            <p className="text-xs text-espresso-soft">
              Code PIN de démonstration :{" "}
              <button
                type="button"
                onClick={() => {
                  setPin(DEMO_ADMIN_PIN);
                  void fetchDashboard(DEMO_ADMIN_PIN);
                }}
                className="font-mono font-bold text-terracotta underline hover:text-terracotta-dark"
              >
                {DEMO_ADMIN_PIN}
              </button>
            </p>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ochre-muted hover:text-espresso"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site public
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand text-espresso">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 border-b border-sand-line bg-espresso text-sand">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-terracotta/25 text-gold">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold leading-none text-sand sm:text-2xl">
                {BUSINESS_NAME} · Réception
              </h1>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-gold">
                Portail de Gestion — Domayo, Maroua
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/10 px-4 py-2 text-xs font-medium text-sand transition-colors hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-white/5 px-4 py-2 text-xs font-medium text-sand hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-white hover:bg-terracotta-dark"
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
          <div className="rounded-2xl border border-sand-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre-muted">
              Réservations Totales
            </p>
            <p className="font-display mt-2 text-4xl font-semibold text-espresso">
              {stats.totalBookings}
            </p>
          </div>
          <div className="rounded-2xl border border-sand-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre-muted">
              En Attente
            </p>
            <p className="font-display mt-2 text-4xl font-semibold text-terracotta">
              {stats.pendingBookings}
            </p>
          </div>
          <div className="rounded-2xl border border-sand-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre-muted">
              Volume Séjours (XAF)
            </p>
            <p className="font-display mt-2 text-3xl font-semibold text-espresso">
              {formatXaf(stats.totalRevenue)}
            </p>
          </div>
          <div className="rounded-2xl border border-sand-line bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre-muted">
              Demandes ONG & Excursions
            </p>
            <p className="font-display mt-2 text-4xl font-semibold text-espresso">
              {stats.totalInquiries}
            </p>
          </div>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}
        {feedbackMsg && (
          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            {feedbackMsg}
          </div>
        )}

        {/* Controls: Tabs + Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full border border-sand-line bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "records"
                  ? "bg-espresso text-gold"
                  : "text-espresso-soft hover:text-espresso"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Réservations ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-espresso text-gold"
                  : "text-espresso-soft hover:text-espresso"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Missions & Excursions ({dashboard.inquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ochre-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher code, client, téléphone..."
              className="w-full rounded-full border border-sand-line bg-white py-2.5 pl-10 pr-4 text-xs text-espresso outline-none focus:border-terracotta"
            />
          </div>
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-sand-line bg-white p-12 text-center text-sm text-ochre-muted">
                Aucune réservation ne correspond à votre recherche.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const isUpdating = updatingKey === `record:${rec.id}`;
                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl border border-sand-line bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-espresso">
                            {rec.reference_code || rec.id}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {getStatusLabel(rec.status)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-ochre-muted">
                            <Calendar className="h-3.5 w-3.5" />
                            {rec.scheduled_date || "—"}
                            {rec.scheduled_time
                              ? ` · ${rec.scheduled_time}`
                              : ""}
                          </span>
                        </div>

                        <p className="text-sm font-semibold text-espresso">
                          {rec.customer_name || "Client"} ·{" "}
                          <span className="font-normal text-ochre-muted">
                            {rec.customer_phone || "—"}
                          </span>
                        </p>

                        <p className="text-xs text-espresso-soft">
                          {rec.summary || "Réservation séjour"}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <div className="text-left lg:text-right">
                          <p className="text-[11px] text-ochre-muted">
                            Montant
                          </p>
                          <p className="font-display text-2xl font-bold text-terracotta">
                            {formatXaf(Number(rec.total_xaf || 0))}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label="Statut de la réservation"
                            value={(rec.status || "pending").toLowerCase()}
                            disabled={isUpdating}
                            onChange={(e) =>
                              void handleStatusUpdate(
                                "record",
                                rec.id,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-sand-line bg-sand/60 px-3 py-2 text-xs font-semibold text-espresso outline-none focus:border-terracotta"
                          >
                            {RECORD_STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {isUpdating && (
                            <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-3xl border border-sand-line bg-white p-12 text-center text-sm text-ochre-muted">
                Aucune demande de mission ou d&apos;excursion trouvée.
              </div>
            ) : (
              filteredInquiries.map((inq) => {
                const isUpdating = updatingKey === `inquiry:${inq.id}`;
                return (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-sand-line bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <p className="text-sm font-semibold text-espresso">
                            {inq.customer_name || "Contact"}
                          </p>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              inq.status
                            )}`}
                          >
                            {getStatusLabel(inq.status)}
                          </span>
                          <span className="text-xs text-ochre-muted">
                            {inq.customer_phone || "—"}
                            {inq.customer_email
                              ? ` · ${inq.customer_email}`
                              : ""}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-espresso-soft">
                          {inq.message || "—"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Statut de la demande"
                          value={(inq.status || "new").toLowerCase()}
                          disabled={isUpdating}
                          onChange={(e) =>
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id,
                              e.target.value
                            )
                          }
                          className="rounded-xl border border-sand-line bg-sand/60 px-3 py-2 text-xs font-semibold text-espresso outline-none focus:border-terracotta"
                        >
                          {INQUIRY_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {isUpdating && (
                          <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}
