"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Flame,
  Lock,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ChefHat,
  XCircle,
  MessageSquare,
  Calendar,
  Phone,
  AlertCircle,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  summary: string;
  created_at?: string;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  bookings?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: Record<string, unknown>;
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "preparing", label: "Sur les braises" },
  { value: "ready", label: "Prête / Table prête" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
];

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-[#EAB308]/15 text-[#EAB308] border-[#EAB308]/40",
  confirmed: "bg-sky-500/15 text-sky-300 border-sky-400/40",
  preparing: "bg-[#EA580C]/20 text-[#FB923C] border-[#EA580C]/50",
  ready: "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
  completed: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
  cancelled: "bg-red-500/15 text-red-300 border-red-400/40",
};

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Accès refusé.");
        setAuthenticatedPin(null);
      } else {
        const payload: DashboardPayload = json.data || {};
        const list = Array.isArray(payload.records)
          ? payload.records
          : Array.isArray(payload.bookings)
            ? payload.bookings
            : [];
        const inq = Array.isArray(payload.inquiries) ? payload.inquiries : [];
        setRecords(list);
        setInquiries(inq);
        setAuthenticatedPin(targetPin);
      }
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    loadDashboard(pin.trim());
  }

  async function handleStatusUpdate(referenceCode: string, nextStatus: string) {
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
          status: nextStatus,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de mettre à jour le statut.");
      } else {
        setRecords((prev) =>
          prev.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
              : rec
          )
        );
      }
    } catch {
      setError("Erreur lors de la mise à jour du statut.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const activeGrillCount = records.filter(
    (r) => r.status === "confirmed" || r.status === "preparing"
  ).length;

  return (
    <div className="min-h-screen bg-[#111111] text-[#FAF9F6]">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#151311]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] to-[#9A3412] text-white">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-lg font-extrabold">
                {BUSINESS_NAME} · <span className="text-[#EAB308]">Staff</span>
              </h1>
              <p className="text-xs text-[#FAF9F6]/55">
                Portail de gestion — Bonamoussadi, Douala
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {authenticatedPin && (
              <button
                type="button"
                onClick={() => loadDashboard(authenticatedPin)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-bold text-[#FAF9F6] transition hover:border-[#EA580C]"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Actualiser
              </button>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#FAF9F6]/80 transition hover:text-[#EAB308]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authenticatedPin ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-white/15 bg-[#171513] p-8 shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EA580C]/15 text-[#EA580C]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-5 text-2xl font-extrabold text-[#FAF9F6]">
              Accès Équipe &amp; Direction
            </h2>
            <p className="mt-2 text-sm text-[#FAF9F6]/65">
              Saisissez le code PIN du restaurant pour gérer les réservations de
              tables, commandes grillades et demandes groupes.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                  Code PIN Staff
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3.5 text-center font-mono text-xl tracking-[0.4em] text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#EA580C] px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] disabled:opacity-60 ember-glow"
              >
                {loading ? "Vérification..." : "Déverrouiller le portail"}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-[#FAF9F6]/45">
              PIN démo :{" "}
              <button
                type="button"
                onClick={() => setPin("2370")}
                className="font-mono font-bold text-[#EAB308] underline-offset-2 hover:underline"
              >
                2370
              </button>
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#171513] p-5">
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/55">
                  Total Réservations / Commandes
                </span>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#FAF9F6]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#171513] p-5">
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/55">
                  En attente
                </span>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#EAB308]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#171513] p-5">
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/55">
                  Actives / En cuisson
                </span>
                <p className="font-display mt-2 text-3xl font-extrabold text-[#EA580C]">
                  {activeGrillCount}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#171513] p-5">
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/55">
                  Volume estimé
                </span>
                <p className="font-display mt-2 text-2xl font-extrabold text-emerald-400">
                  {formatXaf(totalRevenue)}
                </p>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="inline-flex rounded-xl border border-white/10 bg-[#171513] p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("records")}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    activeTab === "records"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#FAF9F6]/65 hover:text-white"
                  }`}
                >
                  Tables &amp; Commandes ({records.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("inquiries")}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    activeTab === "inquiries"
                      ? "bg-[#EA580C] text-white"
                      : "text-[#FAF9F6]/65 hover:text-white"
                  }`}
                >
                  Demandes Groupes &amp; VIP ({inquiries.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAuthenticatedPin(null);
                  setPin("");
                }}
                className="text-xs font-semibold text-[#FAF9F6]/50 hover:text-red-400"
              >
                Verrouiller la session
              </button>
            </div>

            {/* Records List */}
            {activeTab === "records" ? (
              records.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-[#171513] p-12 text-center text-sm text-[#FAF9F6]/60">
                  Aucune réservation ou commande enregistrée pour le moment.
                </div>
              ) : (
                <div className="space-y-4">
                  {records.map((rec) => (
                    <div
                      key={rec.reference_code}
                      className="rounded-3xl border border-white/10 bg-[#171513] p-5 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-sm font-extrabold text-[#EAB308]">
                              {rec.reference_code}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                                STATUS_BADGE[rec.status] || STATUS_BADGE.pending
                              }`}
                            >
                              {STATUS_OPTIONS.find((s) => s.value === rec.status)
                                ?.label || rec.status}
                            </span>
                            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#FAF9F6]/80">
                              {rec.record_kind === "reservation"
                                ? "Table"
                                : "À Emporter"}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#FAF9F6]">
                            {rec.customer_name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#FAF9F6]/65">
                            <span className="inline-flex items-center gap-1">
                              <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                              {rec.customer_phone}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#EA580C]" />
                              {rec.scheduled_date} à {rec.scheduled_time}
                            </span>
                            {rec.total_xaf > 0 && (
                              <span className="font-bold text-[#EAB308]">
                                {formatXaf(rec.total_xaf)}
                              </span>
                            )}
                          </div>
                          <p className="pt-1 text-sm text-[#FAF9F6]/85">
                            {rec.summary}
                          </p>
                        </div>

                        {/* Quick Status Control */}
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={rec.status}
                            disabled={updatingCode === rec.reference_code}
                            onChange={(e) =>
                              handleStatusUpdate(
                                rec.reference_code,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-xs font-bold text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none disabled:opacity-50"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            title="Confirmer"
                            disabled={updatingCode === rec.reference_code}
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                "confirmed"
                              )
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300 transition hover:bg-sky-500 hover:text-white"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            title="Sur les braises"
                            disabled={updatingCode === rec.reference_code}
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                "preparing"
                              )
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/40 bg-[#EA580C]/15 text-[#EA580C] transition hover:bg-[#EA580C] hover:text-white"
                          >
                            <ChefHat className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            title="Terminée"
                            disabled={updatingCode === rec.reference_code}
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                "completed"
                              )
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 transition hover:bg-emerald-500 hover:text-white"
                          >
                            <Clock className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            title="Annuler"
                            disabled={updatingCode === rec.reference_code}
                            onClick={() =>
                              handleStatusUpdate(
                                rec.reference_code,
                                "cancelled"
                              )
                            }
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-400/30 bg-red-500/10 text-red-300 transition hover:bg-red-500 hover:text-white"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : inquiries.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#171513] p-12 text-center text-sm text-[#FAF9F6]/60">
                Aucune demande groupe ou privatisation pour le moment.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {inquiries.map((inq, idx) => (
                  <div
                    key={inq.id || idx}
                    className="rounded-3xl border border-white/10 bg-[#171513] p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#FAF9F6]">
                          {inq.customer_name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#EAB308]">
                          {inq.customer_phone}
                          {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                        </p>
                      </div>
                      <MessageSquare className="h-5 w-5 text-[#EA580C]" />
                    </div>
                    <p className="mt-4 rounded-2xl bg-[#111111] p-4 text-sm leading-relaxed text-[#FAF9F6]/85">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
