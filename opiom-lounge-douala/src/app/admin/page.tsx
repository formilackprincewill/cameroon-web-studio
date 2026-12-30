"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  LogOut,
  Users,
  MessageSquare,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";
import {
  RECORD_STATUSES,
  STATUS_LABELS_FR,
  type RecordStatus,
} from "@/lib/validation";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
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
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_count?: number;
    confirmed_count?: number;
    total_revenue_xaf?: number;
  };
}

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Code PIN incorrect.");
        return;
      }

      const raw = json.data ?? {};
      const records: AdminRecord[] = Array.isArray(raw.records)
        ? raw.records
        : Array.isArray(raw.bookings)
          ? raw.bookings
          : Array.isArray(raw)
            ? raw
            : [];
      const inquiries: AdminInquiry[] = Array.isArray(raw.inquiries)
        ? raw.inquiries
        : [];

      setDashboard({
        records,
        inquiries,
        stats: raw.stats,
      });
      setAuthenticatedPin(targetPin);
    } catch {
      setErrorMsg("Erreur réseau lors de la connexion au portail staff.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    void loadDashboard(pin);
  }

  async function handleStatusChange(
    referenceCode: string,
    newStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);
    setToastMsg(null);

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
        setErrorMsg(json.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: (prev.records ?? []).map((r) =>
            r.reference_code === referenceCode ? { ...r, status: newStatus } : r
          ),
        };
      });
      setToastMsg(
        `Statut de ${referenceCode} mis à jour : ${STATUS_LABELS_FR[newStatus]}.`
      );
      setTimeout(() => setToastMsg(null), 3500);
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];

  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter((r) => r.status === statusFilter);

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter(
    (r) =>
      r.status === "confirmed" ||
      r.status === "in_progress" ||
      r.status === "ready"
  ).length;
  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

  return (
    <div className="min-h-screen bg-[#09090D] text-[#FAF9F6]">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#09090D]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAB308]/50 bg-[#9F1239]/30">
              <ShieldCheck className="h-5 w-5 text-[#EAB308]" />
            </div>
            <div>
              <p className="font-display text-base font-extrabold tracking-[0.12em] text-[#FAF9F6]">
                OPIOM STAFF PORTAL
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#EAB308]">
                {BUSINESS_NAME}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FAF9F6] hover:border-[#EAB308]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au Site
            </Link>
            {authenticatedPin && (
              <button
                type="button"
                onClick={() => {
                  setAuthenticatedPin(null);
                  setDashboard(null);
                  setPin("");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9F1239]/60 bg-[#9F1239]/20 px-4 py-2 text-xs font-semibold text-[#FAF9F6] hover:bg-[#9F1239]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/10 bg-[#12121A] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EAB308]/40 bg-[#EAB308]/10 text-[#EAB308]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-5 text-center text-2xl font-bold text-[#FAF9F6]">
              Accès Équipe &amp; Direction
            </h1>
            <p className="mt-2 text-center text-sm text-[#FAF9F6]/65">
              Saisissez le code PIN du lounge pour gérer les carrés VIP,
              réservations et demandes d&apos;événements.
            </p>

            {errorMsg && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#9F1239] bg-[#9F1239]/20 p-3.5 text-sm text-[#FAF9F6]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fb7185]" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6]/70">
                  Code PIN Staff
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3.5 text-center font-mono text-xl tracking-[0.4em] text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAB308] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#09090D] hover:bg-[#facc15] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Ouvrir le Tableau de Bord
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#09090D]/70 p-3.5 text-center text-xs text-[#FAF9F6]/60">
              PIN Démo Staff :{" "}
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-mono font-bold text-[#EAB308] underline"
              >
                2370
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Header & Refresh */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#FAF9F6] sm:text-3xl">
                  Tableau de Bord Opérationnel
                </h1>
                <p className="mt-1 text-sm text-[#FAF9F6]/65">
                  Carrefour Ancien JC · Gestion des réservations VIP &amp;
                  demandes privées en temps réel.
                </p>
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={() => void loadDashboard(authenticatedPin)}
                className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/40 bg-[#EAB308]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#EAB308] hover:bg-[#EAB308] hover:text-[#09090D] transition-colors"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#9F1239] bg-[#9F1239]/20 p-4 text-sm text-[#FAF9F6]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fb7185]" />
                <span>{errorMsg}</span>
              </div>
            )}

            {toastMsg && (
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#EAB308]/50 bg-[#EAB308]/15 p-4 text-sm text-[#FAF9F6]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>{toastMsg}</span>
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#12121A] p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
                  Total Réservations
                </p>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#FAF9F6]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#12121A] p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
                  En Attente
                </p>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#EAB308]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#12121A] p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
                  Confirmées / Actives
                </p>
                <p className="font-display mt-2 text-3xl font-extrabold text-emerald-400">
                  {confirmedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#12121A] p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
                  Revenu Estimé
                </p>
                <p className="font-display mt-2 text-2xl font-extrabold text-[#EAB308]">
                  {formatXaf(totalRevenue)}
                </p>
              </div>
            </div>

            {/* Bookings Table */}
            <section className="rounded-3xl border border-white/10 bg-[#12121A] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-2.5">
                  <Users className="h-5 w-5 text-[#EAB308]" />
                  <h2 className="font-display text-lg font-bold text-[#FAF9F6]">
                    Réservations Carrés VIP &amp; Tables ({filteredRecords.length})
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setStatusFilter("all")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      statusFilter === "all"
                        ? "bg-[#EAB308] text-[#09090D]"
                        : "border border-white/15 text-[#FAF9F6]/70"
                    }`}
                  >
                    Toutes
                  </button>
                  {RECORD_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        statusFilter === st
                          ? "bg-[#EAB308] text-[#09090D]"
                          : "border border-white/15 text-[#FAF9F6]/70"
                      }`}
                    >
                      {STATUS_LABELS_FR[st]}
                    </button>
                  ))}
                </div>
              </div>

              {filteredRecords.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#FAF9F6]/50">
                  Aucune réservation dans cette catégorie.
                </p>
              ) : (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.14em] text-[#FAF9F6]/50">
                        <th className="pb-3 pr-4">Code</th>
                        <th className="pb-3 pr-4">Client</th>
                        <th className="pb-3 pr-4">Date &amp; Heure</th>
                        <th className="pb-3 pr-4">Détails</th>
                        <th className="pb-3 pr-4">Montant</th>
                        <th className="pb-3">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {filteredRecords.map((rec) => (
                        <tr key={rec.reference_code} className="align-top">
                          <td className="py-4 pr-4 font-mono text-xs font-bold text-[#EAB308]">
                            {rec.reference_code}
                          </td>
                          <td className="py-4 pr-4">
                            <p className="font-semibold text-[#FAF9F6]">
                              {rec.customer_name || "—"}
                            </p>
                            <p className="text-xs text-[#FAF9F6]/55">
                              {rec.customer_phone || ""}
                            </p>
                          </td>
                          <td className="py-4 pr-4 text-xs text-[#FAF9F6]/80">
                            <p>{rec.scheduled_date || "—"}</p>
                            <p className="text-[#FAF9F6]/50">
                              {rec.scheduled_time || ""}
                            </p>
                          </td>
                          <td className="py-4 pr-4 max-w-xs text-xs text-[#FAF9F6]/80">
                            {rec.summary || "—"}
                          </td>
                          <td className="py-4 pr-4 font-semibold text-[#FAF9F6]">
                            {typeof rec.total_xaf === "number"
                              ? formatXaf(rec.total_xaf)
                              : "—"}
                          </td>
                          <td className="py-4">
                            <select
                              disabled={updatingCode === rec.reference_code}
                              value={rec.status}
                              onChange={(e) =>
                                void handleStatusChange(
                                  rec.reference_code,
                                  e.target.value as RecordStatus
                                )
                              }
                              className="rounded-xl border border-white/15 bg-[#09090D] px-3 py-2 text-xs font-semibold text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none disabled:opacity-50"
                            >
                              {RECORD_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {STATUS_LABELS_FR[st]}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Inquiries Section */}
            <section className="rounded-3xl border border-white/10 bg-[#12121A] p-6">
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-5">
                <MessageSquare className="h-5 w-5 text-[#EAB308]" />
                <h2 className="font-display text-lg font-bold text-[#FAF9F6]">
                  Demandes Événements &amp; Privatisations ({inquiries.length})
                </h2>
              </div>

              {inquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#FAF9F6]/50">
                  Aucune demande événementielle enregistrée pour le moment.
                </p>
              ) : (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {inquiries.map((inq, index) => (
                    <div
                      key={inq.id ?? index}
                      className="rounded-2xl border border-white/10 bg-[#09090D]/70 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-[#FAF9F6]">
                          {inq.customer_name || "Client"}
                        </p>
                        <span className="text-xs font-mono text-[#EAB308]">
                          {inq.customer_phone || ""}
                        </span>
                      </div>
                      {inq.customer_email && (
                        <p className="mt-0.5 text-xs text-[#FAF9F6]/50">
                          {inq.customer_email}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/80">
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
