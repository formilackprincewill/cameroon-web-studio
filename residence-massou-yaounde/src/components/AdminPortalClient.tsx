"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";
import type { AdminStatusValue } from "@/lib/validation";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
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
  customer_name: string;
  customer_phone?: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_records?: number;
    confirmed_records?: number;
    total_revenue_xaf?: number;
    total_inquiries?: number;
  };
}

const STATUS_OPTIONS: Array<{ value: AdminStatusValue; label: string }> = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "in_progress", label: "En cours (Check-in)" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
];

export default function AdminPortalClient() {
  const [pin, setPin] = useState<string>("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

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
        setError(payload.error || "Code PIN refusé.");
        return;
      }

      const raw = payload.data as DashboardPayload | null;
      setDashboard(raw ?? { records: [], inquiries: [] });
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Erreur de connexion au serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(
    referenceCode: string,
    newStatus: AdminStatusValue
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

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: (prev.records ?? []).map((rec) =>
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

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchDashboard(pin);
  }

  function handleLogout() {
    setAuthenticatedPin(null);
    setDashboard(null);
    setPin("");
    setError(null);
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];

  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#111315]">
      <header className="border-b border-[#C5A059]/30 bg-[#0D2E26] text-[#FAF8F3]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#C5A059]/10 text-[#C5A059]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold">
                {BUSINESS_NAME} · Espace Staff
              </h1>
              <p className="text-xs text-[#D9BB7C]">
                Gestion des réservations, check-in &amp; demandes diplomatiques
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/25 px-4 py-2 text-xs font-medium text-[#FAF8F3] hover:border-[#C5A059]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            {authenticatedPin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A059] px-4 py-2 text-xs font-semibold text-[#0D2E26] hover:bg-[#D9BB7C]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#C5A059]/35 bg-white p-8 luxury-shadow">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0D2E26] text-[#C5A059]">
              <KeyRound className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-center font-editorial text-2xl font-medium text-[#0D2E26]">
              Accès Réception &amp; Direction
            </h2>
            <p className="mt-2 text-center text-xs text-[#525860]">
              Veuillez saisir le code PIN du personnel pour accéder au tableau
              de bord en temps réel. (Code PIN de démonstration :{" "}
              <span className="font-mono font-bold text-[#0D2E26]">2370</span>)
            </p>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                  Code PIN Staff
                </label>
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-[#111315] outline-none focus:border-[#C5A059]"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2E26] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] hover:bg-[#164438] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Ouvrir le Tableau de Bord"
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-editorial text-3xl font-medium text-[#0D2E26]">
                  Tableau de Bord Opérationnel
                </h2>
                <p className="text-sm text-[#525860]">
                  Synchronisé en direct avec Supabase PostgreSQL (
                  <span className="font-mono">residence-massou</span>)
                </p>
              </div>
              <button
                type="button"
                onClick={() => fetchDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full border border-[#0D2E26]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#0D2E26] hover:border-[#C5A059]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#0D2E26]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  Total Réservations
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-[#0D2E26]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#0D2E26]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  En attente / Confirmées
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-[#0D2E26]">
                  {pendingCount} / {confirmedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#0D2E26]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  Volume Estimé
                </p>
                <p className="mt-2 font-editorial text-2xl font-semibold text-[#9A7835]">
                  {formatXaf(totalRevenue)}
                </p>
              </div>
              <div className="rounded-2xl border border-[#0D2E26]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  Demandes Diplomatiques
                </p>
                <p className="mt-2 font-editorial text-3xl font-semibold text-[#0D2E26]">
                  {inquiries.length}
                </p>
              </div>
            </div>

            <div className="flex gap-2 border-b border-[#0D2E26]/10 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab("bookings")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                  activeTab === "bookings"
                    ? "bg-[#0D2E26] text-[#FAF8F3]"
                    : "bg-white text-[#0D2E26] border border-[#0D2E26]/15"
                }`}
              >
                <Calendar className="h-3.5 w-3.5" />
                Réservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
                  activeTab === "inquiries"
                    ? "bg-[#0D2E26] text-[#FAF8F3]"
                    : "bg-white text-[#0D2E26] border border-[#0D2E26]/15"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Demandes Diplomatiques ({inquiries.length})
              </button>
            </div>

            {activeTab === "bookings" ? (
              <div className="overflow-hidden rounded-3xl border border-[#0D2E26]/10 bg-white luxury-shadow">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-[#0D2E26]/10 text-left text-sm">
                    <thead className="bg-[#F3EFE6] text-xs uppercase tracking-[0.12em] text-[#0D2E26]">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Référence</th>
                        <th className="px-5 py-3.5 font-semibold">Client</th>
                        <th className="px-5 py-3.5 font-semibold">Séjour</th>
                        <th className="px-5 py-3.5 font-semibold">Montant</th>
                        <th className="px-5 py-3.5 font-semibold">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0D2E26]/10">
                      {records.length === 0 ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-5 py-10 text-center text-sm text-[#525860]"
                          >
                            Aucune réservation enregistrée pour le moment.
                          </td>
                        </tr>
                      ) : (
                        records.map((rec) => (
                          <tr
                            key={rec.reference_code}
                            className="hover:bg-[#FAF8F3]/70"
                          >
                            <td className="whitespace-nowrap px-5 py-4 font-mono font-semibold text-[#0D2E26]">
                              {rec.reference_code}
                            </td>
                            <td className="px-5 py-4">
                              <p className="font-semibold text-[#111315]">
                                {rec.customer_name}
                              </p>
                              <p className="text-xs text-[#525860]">
                                {rec.customer_phone || "—"}
                              </p>
                            </td>
                            <td className="max-w-sm px-5 py-4">
                              <p className="text-xs font-medium text-[#111315]">
                                {rec.summary || "Séjour Résidence Massou"}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#525860]">
                                Arrivée : {rec.scheduled_date || "—"}{" "}
                                {rec.scheduled_time
                                  ? `à ${rec.scheduled_time}`
                                  : ""}
                              </p>
                            </td>
                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#0D2E26]">
                              {typeof rec.total_xaf === "number"
                                ? formatXaf(rec.total_xaf)
                                : "—"}
                            </td>
                            <td className="whitespace-nowrap px-5 py-4">
                              <select
                                value={rec.status}
                                disabled={updatingCode === rec.reference_code}
                                onChange={(e) =>
                                  handleStatusChange(
                                    rec.reference_code,
                                    e.target.value as AdminStatusValue
                                  )
                                }
                                className="rounded-lg border border-[#0D2E26]/20 bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#0D2E26] outline-none focus:border-[#C5A059]"
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-3xl border border-[#0D2E26]/10 bg-white p-10 text-center text-sm text-[#525860]">
                    Aucune demande diplomatique ou long séjour reçue pour le
                    moment.
                  </div>
                ) : (
                  inquiries.map((inq, idx) => (
                    <div
                      key={inq.id ?? idx}
                      className="rounded-2xl border border-[#0D2E26]/10 bg-white p-5 luxury-shadow"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#0D2E26]">
                            {inq.customer_name}
                          </p>
                          <p className="text-xs text-[#525860]">
                            {inq.customer_phone}
                            {inq.customer_email
                              ? ` · ${inq.customer_email}`
                              : ""}
                          </p>
                        </div>
                        {inq.created_at && (
                          <span className="text-xs text-[#525860]">
                            {new Date(inq.created_at).toLocaleDateString(
                              "fr-FR"
                            )}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#111315]">
                        {inq.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
