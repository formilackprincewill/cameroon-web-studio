"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  RefreshCw,
  LogOut,
  Calendar,
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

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
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_count?: number;
    confirmed_count?: number;
    total_revenue_xaf?: number;
    inquiries_count?: number;
  };
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "in_progress", label: "En cours" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  confirmed: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  in_progress: "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#EBCF70]",
  completed: "border-sky-400/40 bg-sky-400/10 text-sky-300",
  cancelled: "border-red-400/40 bg-red-400/10 text-red-300",
};

export function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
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
        setError(payload.error || "Code PIN incorrect.");
        return;
      }

      const raw = payload.data;
      const normalized: DashboardPayload =
        raw && typeof raw === "object" ? (raw as DashboardPayload) : {};
      setDashboard(normalized);
      setAuthenticatedPin(targetPin);
    } catch {
      setError("Impossible de joindre le serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    await loadDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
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
              ? { ...rec, status: nextStatus }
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

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];

  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter((r) => r.status === statusFilter);

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;
  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0A0E] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#D4AF37]/30 bg-[#131118] p-8 shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B6AEA0] hover:text-[#FAF8F5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#EBCF70]">
              <ShieldCheck className="h-3 w-3" />
              Staff
            </span>
          </div>

          <div className="text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 font-editorial text-2xl font-semibold text-[#D4AF37]">
              7
            </span>
            <h1 className="mt-4 font-editorial text-2xl font-semibold text-[#FAF8F5]">
              {BUSINESS_NAME}
            </h1>
            <p className="mt-1.5 text-xs text-[#B6AEA0]">
              Portail de gestion des tables, carrés VIP et demandes privées.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B6AEA0]">
                <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
                Code PIN Équipe
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                placeholder="Saisissez votre code PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#FAF8F5] placeholder:tracking-normal placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
              />
              <p className="mt-2 text-center text-[11px] text-[#B6AEA0]/75">
                Code PIN de démonstration :{" "}
                <span className="font-mono font-semibold text-[#EBCF70]">
                  2370
                </span>
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-xs text-red-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#D97706] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0A0E] transition-all hover:brightness-110 disabled:opacity-60"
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A0E] text-[#FAF8F5]">
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/20 bg-[#0B0A0E]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 font-editorial text-lg font-semibold text-[#D4AF37]">
              7
            </span>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-[#FAF8F5]">
                Administration · The Seven
              </h1>
              <p className="text-[11px] text-[#B6AEA0]">
                Bonamoussadi, Douala · Portail Staff en Temps Réel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#B6AEA0] hover:text-[#FAF8F5]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold text-[#EBCF70] hover:bg-[#D4AF37]/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-200 hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Quitter
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#131118] p-5">
            <p className="text-xs uppercase tracking-wider text-[#B6AEA0]">
              Total Réservations
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#FAF8F5]">
              {records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-400/25 bg-[#131118] p-5">
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              En Attente
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-amber-300">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-400/25 bg-[#131118] p-5">
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Confirmées
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-emerald-300">
              {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#131118] p-5">
            <p className="text-xs uppercase tracking-wider text-[#D4AF37]">
              Volume Estimé (Actif)
            </p>
            <p className="mt-2 font-editorial text-2xl font-bold text-[#EBCF70]">
              {formatXaf(totalRevenue)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "bookings"
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#D97706] text-[#0B0A0E]"
                  : "border border-white/15 text-[#B6AEA0] hover:text-[#FAF8F5]"
              }`}
            >
              Réservations &amp; Carrés VIP ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === "inquiries"
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#D97706] text-[#0B0A0E]"
                  : "border border-white/15 text-[#B6AEA0] hover:text-[#FAF8F5]"
              }`}
            >
              Demandes Événements ({inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: "all", label: "Tous" },
                { key: "pending", label: "En attente" },
                { key: "confirmed", label: "Confirmées" },
                { key: "in_progress", label: "En cours" },
                { key: "completed", label: "Terminées" },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setStatusFilter(f.key)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusFilter === f.key
                      ? "bg-white/15 text-[#FAF8F5]"
                      : "text-[#B6AEA0] hover:bg-white/5"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bookings List */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#131118] p-10 text-center text-sm text-[#B6AEA0]">
                Aucune réservation dans cette catégorie pour le moment.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl border border-[#D4AF37]/20 bg-[#131118] p-5 transition-colors hover:border-[#D4AF37]/40"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-base font-bold text-[#EBCF70]">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            STATUS_BADGE[rec.status] ??
                            "border-white/20 bg-white/10 text-white"
                          }`}
                        >
                          {STATUS_OPTIONS.find((s) => s.value === rec.status)
                            ?.label ?? rec.status}
                        </span>
                        {rec.record_kind && (
                          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#B6AEA0]">
                            {rec.record_kind}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-[#FAF8F5]">
                        {rec.summary || "Réservation Table / Lounge"}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#B6AEA0]">
                        <span>
                          Client :{" "}
                          <strong className="text-[#FAF8F5]">
                            {rec.customer_name || "—"}
                          </strong>
                        </span>
                        {rec.customer_phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3 w-3 text-[#D4AF37]" />
                            {rec.customer_phone}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-[#D4AF37]" />
                          {rec.scheduled_date || "—"} ·{" "}
                          {rec.scheduled_time || "—"}
                        </span>
                        {typeof rec.total_xaf === "number" && (
                          <span className="font-semibold text-[#EBCF70]">
                            {formatXaf(rec.total_xaf)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {STATUS_OPTIONS.map((opt) => {
                        const isCurrent = rec.status === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={
                              isCurrent || updatingCode === rec.reference_code
                            }
                            onClick={() =>
                              void handleStatusChange(
                                rec.reference_code,
                                opt.value
                              )
                            }
                            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all ${
                              isCurrent
                                ? "bg-[#D4AF37] text-[#0B0A0E]"
                                : "border border-white/15 bg-[#0B0A0E] text-[#B6AEA0] hover:border-[#D4AF37]/50 hover:text-[#FAF8F5]"
                            } disabled:opacity-50`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#131118] p-10 text-center text-sm text-[#B6AEA0]">
                Aucune demande d&apos;événement privé pour le moment.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#D4AF37]/20 bg-[#131118] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="h-4 w-4 text-[#D4AF37]" />
                      <span className="font-semibold text-[#FAF8F5]">
                        {inq.customer_name || "Client"}
                      </span>
                      {inq.customer_phone && (
                        <span className="text-xs text-[#EBCF70]">
                          {inq.customer_phone}
                        </span>
                      )}
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-[#B6AEA0]">
                        {new Date(inq.created_at).toLocaleString("fr-FR")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/85">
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
