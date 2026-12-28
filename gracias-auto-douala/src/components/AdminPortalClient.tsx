"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Car,
  CheckCircle2,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/fleet";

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
  stats?: Record<string, unknown>;
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "in_progress", label: "En service" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-400/15 text-amber-300",
  confirmed: "border-sky-400/40 bg-sky-400/15 text-sky-300",
  in_progress: "border-[#C69C6D]/50 bg-[#C69C6D]/20 text-[#DBB78D]",
  completed: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
  cancelled: "border-rose-400/40 bg-rose-400/15 text-rose-300",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  in_progress: "En service",
  completed: "Terminée",
  cancelled: "Annulée",
};

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );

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
        setErrorMsg(payload.error || "Code PIN incorrect.");
        return;
      }

      const raw = payload.data as DashboardPayload | null;
      setDashboard({
        records: Array.isArray(raw?.records) ? raw.records : [],
        inquiries: Array.isArray(raw?.inquiries) ? raw.inquiries : [],
        stats: raw?.stats,
      });
      setActivePin(targetPin);
    } catch {
      setErrorMsg("Erreur réseau lors de la connexion au portail agence.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pin.trim()) return;
    await loadDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: (prev.records ?? []).map((r) =>
            r.reference_code === referenceCode
              ? { ...r, status: nextStatus }
              : r
          ),
        };
      });
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPin("");
    setErrorMsg(null);
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];
  const totalRevenueXaf = records
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const activeCount = records.filter(
    (r) => r.status === "confirmed" || r.status === "in_progress"
  ).length;

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#E2E8F0]">
      <header className="border-b border-white/10 bg-[#070A10]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C69C6D]/50 bg-[#161D2B] text-[#C69C6D]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">
                {BUSINESS_NAME} — Portail Agence
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C69C6D]">
                Bonapriso · Régulation Flotte &amp; Chauffeurs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#C69C6D]/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            {activePin && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!activePin ? (
          <div className="mx-auto max-w-md">
            <form
              onSubmit={handleLogin}
              className="obsidian-card rounded-2xl p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C69C6D]/40 bg-[#0B0F17] text-[#C69C6D]">
                <KeyRound className="h-6 w-6" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-semibold text-white">
                Accès Direction &amp; Régulation
              </h1>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                Saisissez le code PIN de l&apos;agence Gracia&apos;s Auto
                Bonapriso pour gérer les réservations, affectations chauffeurs
                et demandes LLD / mariages.
              </p>

              <div className="mt-6 text-left">
                <label
                  htmlFor="admin_pin"
                  className="text-xs font-medium text-[#E2E8F0]"
                >
                  Code PIN Agence
                </label>
                <input
                  id="admin_pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-4 py-3 text-center font-mono text-lg tracking-[0.4em] text-white outline-none focus:border-[#C69C6D]"
                />
              </div>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69C6D] px-5 py-3.5 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#DBB78D] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  "Ouvrir le tableau de bord"
                )}
              </button>

              <p className="mt-4 text-[11px] text-[#64748B]">
                Code PIN de démonstration agence :{" "}
                <span className="font-mono text-[#DBB78D]">2370</span>
              </p>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Bar */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-3xl font-semibold text-white">
                  Tableau de Bord Mobilité
                </h1>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Synchronisé en direct avec la base Supabase · Business{" "}
                  <span className="font-mono text-[#DBB78D]">gracias-auto</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadDashboard(activePin)}
                disabled={loading}
                className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-[#161D2B] px-4 py-2.5 text-xs font-medium text-white hover:border-[#C69C6D]/60 sm:self-auto"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#C69C6D] ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="obsidian-card rounded-2xl p-5">
                <p className="text-xs text-[#94A3B8]">Total Réservations</p>
                <p className="mt-2 font-display text-3xl font-semibold text-white">
                  {records.length}
                </p>
              </div>
              <div className="obsidian-card rounded-2xl p-5">
                <p className="text-xs text-[#94A3B8]">En attente</p>
                <p className="mt-2 font-display text-3xl font-semibold text-amber-300">
                  {pendingCount}
                </p>
              </div>
              <div className="obsidian-card rounded-2xl p-5">
                <p className="text-xs text-[#94A3B8]">
                  Confirmées / En service
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-sky-300">
                  {activeCount}
                </p>
              </div>
              <div className="obsidian-card rounded-2xl p-5">
                <p className="text-xs text-[#94A3B8]">Volume Estimé (XAF)</p>
                <p className="mt-2 font-display text-2xl font-semibold text-[#C69C6D]">
                  {formatXaf(totalRevenueXaf)}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-white/10 pb-4">
              <button
                type="button"
                onClick={() => setActiveTab("records")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                  activeTab === "records"
                    ? "bg-[#C69C6D] text-[#0B0F17]"
                    : "border border-white/15 bg-[#161D2B] text-[#E2E8F0]"
                }`}
              >
                <Car className="h-3.5 w-3.5" />
                Réservations ({records.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                  activeTab === "inquiries"
                    ? "bg-[#C69C6D] text-[#0B0F17]"
                    : "border border-white/15 bg-[#161D2B] text-[#E2E8F0]"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Demandes Entreprises &amp; Mariages ({inquiries.length})
              </button>
            </div>

            {/* Content */}
            {activeTab === "records" ? (
              <div className="space-y-4">
                {records.length === 0 ? (
                  <div className="obsidian-card rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
                    Aucune réservation enregistrée pour le moment.
                  </div>
                ) : (
                  records.map((rec) => (
                    <div
                      key={rec.reference_code}
                      className="obsidian-card flex flex-col justify-between gap-5 rounded-2xl p-5 lg:flex-row lg:items-center"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#C69C6D]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              STATUS_BADGE[rec.status] ?? STATUS_BADGE.pending
                            }`}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {STATUS_LABEL[rec.status] ?? rec.status}
                          </span>
                          {rec.scheduled_date && (
                            <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                              <Calendar className="h-3 w-3 text-[#C69C6D]" />
                              {rec.scheduled_date}{" "}
                              {rec.scheduled_time
                                ? `à ${rec.scheduled_time}`
                                : ""}
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-semibold text-white">
                          {rec.customer_name}
                          {rec.customer_phone && (
                            <span className="ml-2 font-normal text-[#94A3B8]">
                              · {rec.customer_phone}
                            </span>
                          )}
                        </p>

                        {rec.summary && (
                          <p className="text-xs text-[#E2E8F0]/80">
                            {rec.summary}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:shrink-0">
                        <p className="font-display text-lg font-semibold text-[#C69C6D]">
                          {typeof rec.total_xaf === "number"
                            ? formatXaf(rec.total_xaf)
                            : "—"}
                        </p>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Statut pour ${rec.reference_code}`}
                            value={rec.status}
                            disabled={updatingCode === rec.reference_code}
                            onChange={(e) =>
                              void handleStatusChange(
                                rec.reference_code,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-white/15 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-white outline-none focus:border-[#C69C6D] disabled:opacity-50"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {updatingCode === rec.reference_code && (
                            <Loader2 className="h-4 w-4 animate-spin text-[#C69C6D]" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="obsidian-card rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
                    Aucune demande entreprise ou mariage reçue pour le moment.
                  </div>
                ) : (
                  inquiries.map((inq, idx) => (
                    <div
                      key={inq.id ?? `${inq.customer_name}-${idx}`}
                      className="obsidian-card rounded-2xl p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white">
                          {inq.customer_name}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#94A3B8]">
                          {inq.customer_phone && (
                            <span className="inline-flex items-center gap-1">
                              <Phone className="h-3 w-3 text-[#C69C6D]" />
                              {inq.customer_phone}
                            </span>
                          )}
                          {inq.customer_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3 w-3 text-[#C69C6D]" />
                              {inq.customer_email}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#E2E8F0]/85">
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
