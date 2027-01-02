"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Inbox,
  KeyRound,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  STATUS_LABELS,
  formatXaf,
} from "@/lib/catalog";

interface AdminRecord {
  id: string;
  reference_code?: string;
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
  id: string;
  status?: string;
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

function statusBadgeStyle(status?: string): string {
  switch (status) {
    case "confirmed":
    case "resolved":
      return "border-emerald-500/40 bg-emerald-500/15 text-emerald-300";
    case "completed":
    case "contacted":
      return "border-sky-500/40 bg-sky-500/15 text-sky-300";
    case "cancelled":
      return "border-red-500/40 bg-red-500/15 text-red-300";
    default:
      return "border-[#EAB308]/45 bg-[#EAB308]/15 text-[#EAB308]";
  }
}

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );

  async function loadDashboard(targetPin: string, isRefresh = false) {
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
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN incorrect.");
        if (!isRefresh) setAuthenticatedPin(null);
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleLoginSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    loadDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    recordType: "record" | "inquiry",
    id: string,
    status: string,
    referenceCode?: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          reference_code: referenceCode,
          status,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      await loadDashboard(authenticatedPin, true);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  if (!authenticatedPin) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#131712] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#D97706]/25 bg-[#1F241D] p-8 shadow-2xl shadow-black/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D97706]/40 bg-[#D97706]/15 text-[#EAB308]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold leading-none text-[#FAF7F2]">
                  {BUSINESS_NAME}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#EAB308]">
                  Portail Équipe
                </p>
              </div>
            </div>
            <ShieldCheck className="h-5 w-5 text-[#EAB308]/70" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#FAF7F2]/75">
            Connectez-vous avec votre code PIN staff pour gérer les réservations
            de tables, commandes de grillades et demandes de privatisation.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                Code PIN Équipe
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FAF7F2]/40" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez le code PIN"
                  className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] py-3.5 pl-10 pr-4 font-mono text-base tracking-[0.25em] text-[#FAF7F2] placeholder:font-sans placeholder:tracking-normal placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-950/35 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || pin.trim().length < 4}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-[#131712] transition-all hover:brightness-110 disabled:opacity-55"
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

          <div className="mt-5 flex items-center justify-between border-t border-[#FAF7F2]/10 pt-4 text-xs text-[#FAF7F2]/55">
            <span>PIN Démo : {DEMO_ADMIN_PIN}</span>
            <button
              type="button"
              onClick={() => {
                setPin(DEMO_ADMIN_PIN);
                loadDashboard(DEMO_ADMIN_PIN);
              }}
              className="font-semibold text-[#EAB308] hover:underline"
            >
              Connexion démo
            </button>
          </div>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#FAF7F2]/65 transition-colors hover:text-[#FAF7F2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour au site Le Koumbou
          </Link>
        </div>
      </main>
    );
  }

  const pendingCount = dashboard.records.filter(
    (r) => r.status === "pending"
  ).length;
  const confirmedCount = dashboard.records.filter(
    (r) => r.status === "confirmed"
  ).length;

  return (
    <main className="min-h-screen bg-[#131712] pb-16">
      <header className="sticky top-0 z-30 border-b border-[#FAF7F2]/10 bg-[#131712]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D97706]/40 bg-[#D97706]/15 text-[#EAB308]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold leading-none text-[#FAF7F2]">
                {BUSINESS_NAME} — Administration
              </h1>
              <p className="mt-0.5 text-xs text-[#FAF7F2]/60">
                Gestion des réservations, grillades &amp; demandes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadDashboard(authenticatedPin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 bg-[#1F241D] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:border-[#EAB308]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 bg-[#1F241D] px-4 py-2 text-xs font-medium text-[#FAF7F2] hover:border-[#D97706]"
            >
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-950/30 px-4 py-2 text-xs font-medium text-red-200 hover:bg-red-950/50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-950/35 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#FAF7F2]/60">
              <span>Total Réservations</span>
              <UtensilsCrossed className="h-4 w-4 text-[#EAB308]" />
            </div>
            <p className="font-display mt-2 text-4xl font-semibold text-[#FAF7F2]">
              {dashboard.records.length}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#FAF7F2]/60">
              <span>En Attente</span>
              <Clock className="h-4 w-4 text-[#EAB308]" />
            </div>
            <p className="font-display mt-2 text-4xl font-semibold text-[#EAB308]">
              {pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#FAF7F2]/60">
              <span>Confirmées</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="font-display mt-2 text-4xl font-semibold text-emerald-400">
              {confirmedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#FAF7F2]/60">
              <span>Demandes Événements</span>
              <Inbox className="h-4 w-4 text-[#D97706]" />
            </div>
            <p className="font-display mt-2 text-4xl font-semibold text-[#FAF7F2]">
              {dashboard.inquiries.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex items-center gap-3 border-b border-[#FAF7F2]/10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("records")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "records"
                ? "bg-[#EAB308] text-[#131712]"
                : "border border-[#FAF7F2]/15 bg-[#1F241D] text-[#FAF7F2]/75 hover:text-[#FAF7F2]"
            }`}
          >
            Réservations &amp; Commandes ({dashboard.records.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
              activeTab === "inquiries"
                ? "bg-[#EAB308] text-[#131712]"
                : "border border-[#FAF7F2]/15 bg-[#1F241D] text-[#FAF7F2]/75 hover:text-[#FAF7F2]"
            }`}
          >
            Privatisations &amp; Traiteur ({dashboard.inquiries.length})
          </button>
        </div>

        {/* Records List */}
        {activeTab === "records" && (
          <div className="mt-6 space-y-4">
            {dashboard.records.length === 0 ? (
              <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-10 text-center text-sm text-[#FAF7F2]/60">
                Aucune réservation enregistrée pour le moment.
              </div>
            ) : (
              dashboard.records.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#EAB308]">
                          {rec.reference_code || rec.id.slice(0, 8)}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${statusBadgeStyle(
                            rec.status
                          )}`}
                        >
                          {STATUS_LABELS[rec.status] || rec.status}
                        </span>
                        {rec.scheduled_date && (
                          <span className="text-xs text-[#FAF7F2]/65">
                            {rec.scheduled_date} · {rec.scheduled_time || ""}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-[#FAF7F2]">
                        {rec.customer_name || "Client"}{" "}
                        {rec.customer_phone && (
                          <span className="font-normal text-[#FAF7F2]/65">
                            · {rec.customer_phone}
                          </span>
                        )}
                      </h3>
                      {rec.summary && (
                        <p className="mt-1 text-sm text-[#FAF7F2]/80">
                          {rec.summary}
                        </p>
                      )}
                      {typeof rec.total_xaf === "number" &&
                        rec.total_xaf > 0 && (
                          <p className="mt-1.5 text-sm font-semibold text-[#EAB308]">
                            {formatXaf(rec.total_xaf)}
                          </p>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(
                        [
                          "pending",
                          "confirmed",
                          "completed",
                          "cancelled",
                        ] as const
                      ).map((st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={updatingId === rec.id || rec.status === st}
                          onClick={() =>
                            handleUpdateStatus(
                              "record",
                              rec.id,
                              st,
                              rec.reference_code
                            )
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-45 ${
                            rec.status === st
                              ? "border-[#EAB308] bg-[#EAB308]/20 text-[#EAB308]"
                              : "border-[#FAF7F2]/15 bg-[#131712] text-[#FAF7F2]/80 hover:border-[#D97706]"
                          }`}
                        >
                          {STATUS_LABELS[st]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Inquiries List */}
        {activeTab === "inquiries" && (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-10 text-center text-sm text-[#FAF7F2]/60">
                Aucune demande de privatisation ou traiteur pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#FAF7F2]/10 bg-[#1F241D] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${statusBadgeStyle(
                            inq.status || "new"
                          )}`}
                        >
                          {STATUS_LABELS[inq.status || "new"] ||
                            inq.status ||
                            "Nouvelle"}
                        </span>
                        <h3 className="text-base font-semibold text-[#FAF7F2]">
                          {inq.customer_name || "Prospect"}
                        </h3>
                        {inq.customer_phone && (
                          <span className="text-xs text-[#FAF7F2]/65">
                            · {inq.customer_phone}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/80">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(["new", "contacted", "resolved"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={updatingId === inq.id || inq.status === st}
                          onClick={() =>
                            handleUpdateStatus("inquiry", inq.id, st)
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-45 ${
                            inq.status === st
                              ? "border-[#EAB308] bg-[#EAB308]/20 text-[#EAB308]"
                              : "border-[#FAF7F2]/15 bg-[#131712] text-[#FAF7F2]/80 hover:border-[#D97706]"
                          }`}
                        >
                          {STATUS_LABELS[st]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
