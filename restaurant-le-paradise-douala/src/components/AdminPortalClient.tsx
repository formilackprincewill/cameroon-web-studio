"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface StudioRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: "pending" | "confirmed" | "completed" | "cancelled" | string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface InquiryRecord {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: StudioRecord[];
  inquiries?: InquiryRecord[];
  stats?: {
    total_records?: number;
    pending_count?: number;
    confirmed_count?: number;
    total_revenue_xaf?: number;
  };
}

const STATUS_LABELS: Record<string, { label: string; style: string }> = {
  pending: {
    label: "En attente",
    style: "bg-amber-100 text-amber-800 border-amber-200",
  },
  confirmed: {
    label: "Confirmée",
    style: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  completed: {
    label: "Honorée",
    style: "bg-[#102A24] text-[#DFBA67] border-[#102A24]",
  },
  cancelled: {
    label: "Annulée",
    style: "bg-red-100 text-red-700 border-red-200",
  },
};

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Code PIN refusé.");
        return;
      }

      const raw = json.data;
      const normalized: DashboardPayload = Array.isArray(raw)
        ? { records: raw as StudioRecord[], inquiries: [] }
        : (raw as DashboardPayload) || { records: [], inquiries: [] };

      setDashboard(normalized);
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Erreur réseau lors de la connexion au portail staff.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    void fetchDashboard(pin.trim());
  }

  async function handleUpdateStatus(
    referenceCode: string,
    newStatus: "pending" | "confirmed" | "completed" | "cancelled"
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de modifier le statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: (prev.records || []).map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: newStatus }
              : rec
          ),
        };
      });
      setToast(
        `Réservation ${referenceCode} mise à jour : ${STATUS_LABELS[newStatus]?.label || newStatus}.`
      );
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = dashboard?.records || [];
  const inquiries = dashboard?.inquiries || [];
  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter((r) => r.status === statusFilter);

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;
  const totalEstimatedXaf = records.reduce(
    (sum, r) => sum + (typeof r.total_xaf === "number" ? r.total_xaf : 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1F1D]">
      {/* Top Bar */}
      <header className="border-b border-[#C89B3C]/25 bg-[#102A24] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B3C]/70 font-editorial text-lg font-semibold text-[#C89B3C]">
              LP
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold">
                {BUSINESS_NAME}
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#DFBA67]">
                Portail Staff &amp; Direction · Bonapriso
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {authenticatedPin && (
              <button
                type="button"
                onClick={() => void fetchDashboard(authenticatedPin)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/20 px-3.5 py-2 text-xs font-medium text-[#FAF7F2] hover:border-[#C89B3C] hover:text-[#DFBA67]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C89B3C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24] hover:bg-[#DFBA67]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au Site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#102A24]/15 bg-white p-8 shadow-xl">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#102A24] text-[#C89B3C]">
                <Lock className="h-6 w-6" />
              </div>
              <h1 className="mt-4 font-editorial text-2xl font-semibold text-[#102A24]">
                Accès Équipe Le Paradise
              </h1>
              <p className="mt-2 text-sm text-[#5A6560]">
                Entrez votre code PIN staff pour gérer les réservations de
                tables, événements privés et demandes clients.
              </p>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24]">
                  Code PIN Administrateur
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-2 w-full rounded-xl border border-[#102A24]/20 bg-[#FAF7F2] px-4 py-3.5 text-center font-mono text-xl tracking-[0.35em] outline-none focus:border-[#C89B3C] focus:bg-white"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#102A24] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#183D35] disabled:opacity-60"
              >
                {loading ? "Vérification..." : "Déverrouiller le Portail"}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-[#5A6560]">
              PIN Démo :{" "}
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-mono font-semibold text-[#102A24] underline decoration-[#C89B3C]"
              >
                2370
              </button>
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#102A24]/10 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A6560]">
                  Total Réservations
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-[#102A24]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
                  En Attente
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-amber-900">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">
                  Confirmées
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-emerald-900">
                  {confirmedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C89B3C]/40 bg-[#102A24] p-5 text-[#FAF7F2] shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFBA67]">
                  Volume Estimé
                </p>
                <p className="mt-2 font-editorial text-2xl font-semibold">
                  {formatXaf(totalEstimatedXaf)}
                </p>
              </div>
            </div>

            {toast && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {toast}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Reservations Table */}
            <section className="rounded-3xl border border-[#102A24]/12 bg-white p-6 shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-[#102A24]/10 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#C89B3C]" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#102A24]">
                    Réservations &amp; Événements
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "all", label: "Toutes" },
                    { id: "pending", label: "En attente" },
                    { id: "confirmed", label: "Confirmées" },
                    { id: "completed", label: "Honorées" },
                    { id: "cancelled", label: "Annulées" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        statusFilter === tab.id
                          ? "bg-[#102A24] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#5A6560] hover:text-[#102A24]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredRecords.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5A6560]">
                  Aucune réservation dans cette catégorie.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#102A24]/10">
                  {filteredRecords.map((rec) => {
                    const badge =
                      STATUS_LABELS[rec.status] ?? STATUS_LABELS.pending;
                    return (
                      <div
                        key={rec.reference_code}
                        className="flex flex-col justify-between gap-4 py-5 lg:flex-row lg:items-center"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-bold text-[#102A24]">
                              {rec.reference_code}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.style}`}
                            >
                              {badge.label}
                            </span>
                            {rec.record_kind && (
                              <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#5A6560]">
                                {rec.record_kind === "event"
                                  ? "Événement Privé"
                                  : "Table"}
                              </span>
                            )}
                          </div>

                          <p className="text-sm font-semibold text-[#1A1F1D]">
                            {rec.customer_name} ·{" "}
                            <span className="font-normal text-[#5A6560]">
                              {rec.customer_phone}
                            </span>
                          </p>

                          {rec.summary && (
                            <p className="text-sm text-[#5A6560]">
                              {rec.summary}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A6560]">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
                              {rec.scheduled_date || "—"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                              {rec.scheduled_time || "—"}
                            </span>
                            {typeof rec.total_xaf === "number" &&
                              rec.total_xaf > 0 && (
                                <span className="font-semibold text-[#102A24]">
                                  {formatXaf(rec.total_xaf)}
                                </span>
                              )}
                          </div>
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
                              disabled={
                                updatingCode === rec.reference_code ||
                                rec.status === st
                              }
                              onClick={() =>
                                void handleUpdateStatus(rec.reference_code, st)
                              }
                              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                                rec.status === st
                                  ? "border-[#102A24] bg-[#102A24] text-[#DFBA67]"
                                  : "border-[#102A24]/15 bg-[#FAF7F2] text-[#102A24] hover:border-[#C89B3C]"
                              } disabled:opacity-50`}
                            >
                              {STATUS_LABELS[st].label}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Inquiries Section */}
            <section className="rounded-3xl border border-[#102A24]/12 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 border-b border-[#102A24]/10 pb-4">
                <MessageSquare className="h-5 w-5 text-[#C89B3C]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#102A24]">
                  Demandes Privatisations &amp; Traiteur ({inquiries.length})
                </h2>
              </div>

              {inquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#5A6560]">
                  Aucune demande de privatisation enregistrée pour le moment.
                </p>
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {inquiries.map((inq, idx) => (
                    <div
                      key={inq.id || idx}
                      className="rounded-2xl border border-[#102A24]/10 bg-[#FAF7F2]/60 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-[#102A24]">
                          <Users className="h-4 w-4 text-[#C89B3C]" />
                          {inq.customer_name}
                        </p>
                        <span className="text-xs text-[#5A6560]">
                          {inq.customer_phone}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#1A1F1D]">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
