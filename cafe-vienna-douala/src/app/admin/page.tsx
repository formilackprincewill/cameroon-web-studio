"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Coffee,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  XCircle,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/menu";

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
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-[#C68B3C]/15 text-[#8A5A17] border-[#C68B3C]/35",
  confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  completed: "bg-[#2B1B14]/10 text-[#2B1B14] border-[#2B1B14]/20",
  cancelled: "bg-[#7C2434]/10 text-[#7C2434] border-[#7C2434]/25",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  completed: "Terminée",
  cancelled: "Annulée",
};

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);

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
        setError(json.error || "Code PIN incorrect.");
        return;
      }

      const payload = (json.data ?? {}) as DashboardPayload;
      setDashboard({
        records: Array.isArray(payload.records) ? payload.records : [],
        inquiries: Array.isArray(payload.inquiries) ? payload.inquiries : [],
      });
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    referenceCode: string,
    newStatus: "pending" | "confirmed" | "completed" | "cancelled"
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de mettre à jour le statut.");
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
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = useMemo(() => dashboard?.records ?? [], [dashboard]);
  const inquiries = useMemo(() => dashboard?.inquiries ?? [], [dashboard]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        rec.customer_name.toLowerCase().includes(q) ||
        (rec.summary ?? "").toLowerCase().includes(q) ||
        (rec.customer_phone ?? "").toLowerCase().includes(q)
      );
    });
  }, [records, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const pending = records.filter((r) => r.status === "pending").length;
    const confirmed = records.filter((r) => r.status === "confirmed").length;
    const revenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    return {
      total: records.length,
      pending,
      confirmed,
      revenue,
      inquiriesCount: inquiries.length,
    };
  }, [records, inquiries]);

  if (!authenticatedPin || !dashboard) {
    return (
      <div className="min-h-screen bg-[#2B1B14] text-[#FDFBF7] flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-[#FDFBF7] text-[#2B1B14] p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#735B4E] hover:text-[#2B1B14]"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au site
            </Link>
            <div className="w-10 h-10 rounded-full bg-[#2B1B14] text-[#C68B3C] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
          </div>

          <p className="text-xs uppercase tracking-[0.22em] text-[#7C2434] font-semibold">
            Portail Équipe
          </p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#2B1B14]">
            {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-sm text-[#4A3329]/80">
            Saisissez le code PIN de l&apos;équipe pour gérer les réservations,
            les commandes boulangerie et les demandes traiteur.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#4A3329] mb-1.5">
                Code PIN Équipe
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#735B4E] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl border border-[#2B1B14]/20 bg-white pl-11 pr-4 py-3 text-base tracking-[0.3em] focus:outline-none focus:border-[#C68B3C]"
                />
              </div>
              <p className="mt-2 text-xs text-[#735B4E]">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-mono font-semibold text-[#7C2434] underline cursor-pointer"
                >
                  2370
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl bg-[#7C2434]/10 border border-[#7C2434]/25 px-4 py-3 text-sm text-[#7C2434]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#2B1B14] hover:bg-[#7C2434] disabled:opacity-60 text-[#FDFBF7] text-sm font-semibold transition-colors cursor-pointer"
            >
              {loading ? "Connexion..." : "Accéder au tableau de bord"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2B1B14]">
      {/* Admin Header */}
      <header className="bg-[#2B1B14] text-[#FDFBF7] border-b border-[#C68B3C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#C68B3C]/20 text-[#E4B46A] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="font-editorial text-xl font-semibold leading-none">
                {BUSINESS_NAME}
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#E4B46A] mt-0.5">
                Tableau de Bord Équipe
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setDashboard(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7C2434] hover:bg-[#5E1825] text-xs font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 rounded-2xl bg-[#7C2434]/10 border border-[#7C2434]/25 px-4 py-3 text-sm text-[#7C2434]">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="rounded-2xl bg-white border border-[#2B1B14]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-[#735B4E]">
              Total Dossiers
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#2B1B14]">
              {stats.total}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#C68B3C]/35 p-5">
            <div className="text-xs uppercase tracking-wider text-[#8A5A17]">
              En attente
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#8A5A17]">
              {stats.pending}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-emerald-200 p-5">
            <div className="text-xs uppercase tracking-wider text-emerald-700">
              Confirmées
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-emerald-800">
              {stats.confirmed}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#2B1B14]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-[#735B4E]">
              Volume Estimé
            </div>
            <div className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#7C2434]">
              {formatXaf(stats.revenue)}
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1 rounded-2xl bg-white border border-[#2B1B14]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-[#735B4E]">
              Demandes Traiteur
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#2B1B14]">
              {stats.inquiriesCount}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex rounded-full bg-[#F5EFE6] p-1 border border-[#2B1B14]/10">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "records"
                  ? "bg-[#2B1B14] text-[#FDFBF7]"
                  : "text-[#4A3329]"
              }`}
            >
              Réservations & Commandes ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeTab === "inquiries"
                  ? "bg-[#2B1B14] text-[#FDFBF7]"
                  : "text-[#4A3329]"
              }`}
            >
              Demandes Traiteur & Gâteaux ({inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#735B4E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, client..."
                  className="rounded-full border border-[#2B1B14]/15 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#C68B3C]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#2B1B14]/15 bg-white px-4 py-2 text-sm focus:outline-none focus:border-[#C68B3C]"
              >
                <option value="all">Tous les statuts</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#2B1B14]/10 p-10 text-center text-sm text-[#735B4E]">
                Aucune réservation ou commande ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((rec) => (
                <div
                  key={rec.reference_code}
                  className="rounded-2xl bg-white border border-[#2B1B14]/10 p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono font-bold text-sm text-[#2B1B14] bg-[#F5EFE6] px-3 py-1 rounded-lg">
                          {rec.reference_code}
                        </span>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            STATUS_BADGE[rec.status] ?? STATUS_BADGE.pending
                          }`}
                        >
                          {STATUS_LABEL[rec.status] ?? rec.status}
                        </span>
                        {rec.record_kind && (
                          <span className="text-xs uppercase tracking-wider text-[#735B4E]">
                            {rec.record_kind === "takeaway"
                              ? "À emporter"
                              : "Table / Réservation"}
                          </span>
                        )}
                      </div>

                      <div className="font-semibold text-base text-[#2B1B14]">
                        {rec.customer_name}
                        {rec.customer_phone && (
                          <span className="font-normal text-sm text-[#735B4E] ml-2">
                            · {rec.customer_phone}
                          </span>
                        )}
                      </div>

                      {rec.summary && (
                        <p className="text-sm text-[#4A3329]">{rec.summary}</p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#735B4E] pt-1">
                        {(rec.scheduled_date || rec.scheduled_time) && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#C68B3C]" />
                            {rec.scheduled_date}{" "}
                            {rec.scheduled_time
                              ? `à ${rec.scheduled_time}`
                              : ""}
                          </span>
                        )}
                        {typeof rec.total_xaf === "number" &&
                          rec.total_xaf > 0 && (
                            <span className="font-semibold text-[#7C2434]">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={
                          updatingCode === rec.reference_code ||
                          rec.status === "confirmed"
                        }
                        onClick={() =>
                          handleStatusUpdate(rec.reference_code, "confirmed")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 disabled:opacity-45 text-emerald-800 border border-emerald-200 text-xs font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmer
                      </button>
                      <button
                        type="button"
                        disabled={
                          updatingCode === rec.reference_code ||
                          rec.status === "completed"
                        }
                        onClick={() =>
                          handleStatusUpdate(rec.reference_code, "completed")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2B1B14] hover:bg-[#4A3329] disabled:opacity-45 text-[#FDFBF7] text-xs font-semibold cursor-pointer"
                      >
                        Terminée
                      </button>
                      <button
                        type="button"
                        disabled={
                          updatingCode === rec.reference_code ||
                          rec.status === "cancelled"
                        }
                        onClick={() =>
                          handleStatusUpdate(rec.reference_code, "cancelled")
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#7C2434]/10 hover:bg-[#7C2434]/20 disabled:opacity-45 text-[#7C2434] text-xs font-semibold cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#2B1B14]/10 p-10 text-center text-sm text-[#735B4E]">
                Aucune demande traiteur ou gâteau sur mesure pour le moment.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? `${inq.customer_name}-${idx}`}
                  className="rounded-2xl bg-white border border-[#2B1B14]/10 p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#2B1B14]/8">
                    <div className="font-semibold text-base text-[#2B1B14] flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#7C2434]" />
                      {inq.customer_name}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#735B4E]">
                      {inq.customer_phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-[#C68B3C]" />
                          {inq.customer_phone}
                        </span>
                      )}
                      {inq.customer_email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-[#C68B3C]" />
                          {inq.customer_email}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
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
