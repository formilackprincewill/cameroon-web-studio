"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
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
    label: "En cabine",
    style: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100",
  },
  {
    status: "completed",
    label: "Terminer",
    style: "border-[#233D38] bg-[#233D38] text-[#FAF8F5] hover:bg-[#182C28]",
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
    case "ready":
      return "bg-amber-100 text-amber-900";
    case "completed":
      return "bg-[#233D38] text-[#FAF8F5]";
    case "cancelled":
      return "bg-red-100 text-red-800";
    default:
      return "bg-[#C99A86]/25 text-[#1F1C1A]";
  }
}

function statusLabelFr(status: string): string {
  switch (status) {
    case "confirmed":
      return "Confirmé";
    case "in_progress":
      return "En cabine";
    case "ready":
      return "Prêt";
    case "completed":
      return "Terminé";
    case "cancelled":
      return "Annulé";
    default:
      return "En attente";
  }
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
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN invalide.");
        return;
      }
      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Impossible de joindre le serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin);
  }

  async function handleStatusUpdate(
    referenceCode: string,
    status: RecordStatus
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
          status,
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
          rec.reference_code === referenceCode ? { ...rec, status } : rec
        ),
      }));
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.records;
    return dashboard.records.filter(
      (rec) =>
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
    );
  }, [dashboard.records, searchQuery]);

  const totalRevenue = useMemo(
    () =>
      dashboard.records
        .filter((r) => r.status !== "cancelled")
        .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0),
    [dashboard.records]
  );

  const pendingCount = useMemo(
    () => dashboard.records.filter((r) => r.status === "pending").length,
    [dashboard.records]
  );

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 py-12">
        <div className="w-full max-w-md rounded-[2rem] border border-[#1F1C1A]/10 bg-white p-8 shadow-lg shadow-[#233D38]/6">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B625C] hover:text-[#233D38]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#233D38]/8 px-3 py-1 text-[11px] font-medium text-[#233D38]">
              <Sparkles className="h-3 w-3 text-[#C99A86]" />
              Bonapriso
            </span>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#233D38] text-[#C99A86]">
            <Lock className="h-5 w-5" />
          </div>

          <h1 className="font-editorial mt-5 text-3xl font-medium text-[#1F1C1A]">
            Espace Équipe {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-sm text-[#6B625C]">
            Connectez-vous avec votre code PIN praticienne pour gérer les
            rendez-vous et les demandes VIP.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-[#6B625C]">
                Code PIN Équipe
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5] px-4 py-3.5 text-center text-lg tracking-[0.4em] text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
              />
              <p className="mt-2 text-center text-xs text-[#6B625C]">
                Code démo : <span className="font-semibold text-[#233D38]">2370</span>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-center text-xs text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#233D38] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#182C28] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Accéder au Tableau de Bord"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <header className="border-b border-[#1F1C1A]/10 bg-[#233D38] text-[#FAF8F5]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A86]/40 bg-[#FAF8F5]/10">
              <Sparkles className="h-4 w-4 text-[#C99A86]" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-medium tracking-wide">
                {BUSINESS_NAME} · Portail Équipe
              </h1>
              <p className="text-xs text-[#FAF8F5]/70">
                Rue Tokoto, Bonapriso, Douala
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F5]/20 px-4 py-2 text-xs font-medium hover:bg-[#FAF8F5]/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#FAF8F5]/20 px-4 py-2 text-xs font-medium hover:bg-[#FAF8F5]/10"
            >
              Voir le site
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C99A86] px-4 py-2 text-xs font-medium text-[#1F1C1A] hover:bg-[#d7ae9c]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Quitter
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#6B625C]">
              <span>Rendez-vous enregistrés</span>
              <Calendar className="h-4 w-4 text-[#C99A86]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#1F1C1A]">
              {dashboard.records.length}
            </p>
            <p className="mt-1 text-xs text-[#6B625C]">
              {pendingCount} en attente de confirmation
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#6B625C]">
              <span>Demandes Mariée &amp; VIP</span>
              <Inbox className="h-4 w-4 text-[#C99A86]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#1F1C1A]">
              {dashboard.inquiries.length}
            </p>
            <p className="mt-1 text-xs text-[#6B625C]">
              Boîte conciergerie Bonapriso
            </p>
          </div>

          <div className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#6B625C]">
              <span>Volume prévisionnel actif</span>
              <TrendingUp className="h-4 w-4 text-[#C99A86]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-semibold text-[#233D38]">
              {formatXaf(totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#6B625C]">
              Hors rendez-vous annulés
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
            {error}
          </div>
        )}

        {/* Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full border border-[#1F1C1A]/12 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                activeTab === "records"
                  ? "bg-[#233D38] text-[#FAF8F5]"
                  : "text-[#6B625C] hover:text-[#1F1C1A]"
              }`}
            >
              Rendez-vous ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#233D38] text-[#FAF8F5]"
                  : "text-[#6B625C] hover:text-[#1F1C1A]"
              }`}
            >
              Demandes VIP ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B625C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par code, nom ou soin..."
                className="w-full rounded-full border border-[#1F1C1A]/15 bg-white py-2.5 pl-10 pr-4 text-xs text-[#1F1C1A] outline-none focus:border-[#233D38]"
              />
            </div>
          )}
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="mt-5 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-10 text-center text-sm text-[#6B625C]">
                Aucun rendez-vous trouvé.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#233D38]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {statusLabelFr(rec.status)}
                        </span>
                        <span className="text-xs text-[#6B625C]">
                          {rec.scheduled_date || "—"} à{" "}
                          {rec.scheduled_time || "—"}
                        </span>
                      </div>
                      <p className="font-editorial text-2xl font-medium text-[#1F1C1A]">
                        {rec.customer_name || "Client(e)"}{" "}
                        <span className="font-sans-clean text-xs font-normal text-[#6B625C]">
                          · {rec.customer_phone || "—"}
                        </span>
                      </p>
                      <p className="text-sm text-[#6B625C]">
                        {rec.summary || "Soin BOON Med Spa"}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:items-end">
                      <p className="font-editorial text-2xl font-semibold text-[#233D38]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </p>
                      <div className="flex flex-wrap gap-2">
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
                            className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors disabled:opacity-40 ${action.style}`}
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-10 text-center text-sm text-[#6B625C]">
                Aucune demande conciergerie pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#1F1C1A]/10 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-editorial text-2xl font-medium text-[#1F1C1A]">
                      {inq.customer_name || "Client(e)"}
                    </p>
                    <p className="text-xs font-medium text-[#233D38]">
                      {inq.customer_phone || "—"}
                      {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B625C]">
                    {inq.message || "—"}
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
