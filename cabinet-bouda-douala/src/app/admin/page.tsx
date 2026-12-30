"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Stethoscope,
  XCircle,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  PRACTITIONER_NAME,
  formatXaf,
} from "@/lib/clinic-data";

type RecordStatus = "pending" | "confirmed" | "completed" | "cancelled";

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
  status?: string;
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

const STATUS_OPTIONS: { value: RecordStatus; label: string }[] = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "completed", label: "Terminé" },
  { value: "cancelled", label: "Annulé" },
];

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-[#C9A46C]/18 text-[#7C5A21] border-[#C9A46C]/40",
  confirmed: "bg-[#0D9488]/12 text-[#0F766E] border-[#0D9488]/30",
  completed: "bg-[#0B1F3A]/10 text-[#0B1F3A] border-[#0B1F3A]/20",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmé",
  completed: "Terminé",
  cancelled: "Annulé",
};

export default function AdminDashboardPage() {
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
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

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

  async function handleRecordStatusUpdate(
    rec: AdminRecord,
    newStatus: RecordStatus
  ) {
    if (!authenticatedPin) return;
    const key = rec.id ?? rec.reference_code;
    setUpdatingKey(key);
    setError(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: "record",
          id: rec.id ?? rec.reference_code,
          reference_code: rec.reference_code,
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
          records: (prev.records ?? []).map((item) =>
            item.reference_code === rec.reference_code
              ? { ...item, status: newStatus }
              : item
          ),
        };
      });
    } catch {
      setError("Erreur réseau lors de la mise à jour du statut.");
    } finally {
      setUpdatingKey(null);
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
      <div className="min-h-screen bg-[#0B1F3A] text-white flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-[#F8FAFC] text-[#0B1F3A] p-8 shadow-2xl border border-white/15">
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B1F3A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au site
            </Link>
            <div className="w-11 h-11 rounded-2xl bg-[#0B1F3A] text-[#C9A46C] flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
          </div>

          <p className="text-xs uppercase tracking-[0.22em] text-[#0D9488] font-semibold">
            Portail Praticien & Secrétariat
          </p>
          <h1 className="mt-1.5 font-editorial text-3xl font-semibold text-[#0B1F3A]">
            {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Accès réservé à l&apos;équipe du {PRACTITIONER_NAME} pour gérer les
            rendez-vous patients et les demandes d&apos;assurances.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-slate-600 mb-1.5">
                Code PIN Cabinet
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-xl border border-[#0B1F3A]/20 bg-white pl-11 pr-4 py-3 text-base tracking-[0.35em] focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin(DEMO_ADMIN_PIN)}
                  className="font-mono font-bold text-[#0D9488] underline underline-offset-2 cursor-pointer"
                >
                  {DEMO_ADMIN_PIN}
                </button>
              </p>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#0B1F3A] hover:bg-[#0D9488] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {loading ? "Vérification..." : "Ouvrir le tableau de bord"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      {/* Admin Header */}
      <header className="bg-[#0B1F3A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C9A46C] flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="font-editorial text-xl font-semibold leading-none">
                {BUSINESS_NAME}
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#C9A46C] mt-1">
                Portail Praticien · {PRACTITIONER_NAME}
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500">
              Rendez-vous
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#0B1F3A]">
              {stats.total}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#C9A46C]/40 p-5">
            <div className="text-xs uppercase tracking-wider text-[#7C5A21]">
              En attente
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#7C5A21]">
              {stats.pending}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#0D9488]/30 p-5">
            <div className="text-xs uppercase tracking-wider text-[#0F766E]">
              Confirmés
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#0D9488]">
              {stats.confirmed}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500">
              Volume Estimé
            </div>
            <div className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              {formatXaf(stats.revenue)}
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1 rounded-2xl bg-white border border-[#0B1F3A]/10 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500">
              Messages & Devis
            </div>
            <div className="mt-2 font-editorial text-3xl font-semibold text-[#0B1F3A]">
              {stats.inquiriesCount}
            </div>
          </div>
        </div>

        {/* Tabs & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="inline-flex rounded-full bg-white p-1 border border-[#0B1F3A]/10 shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "records"
                  ? "bg-[#0B1F3A] text-white"
                  : "text-slate-600 hover:text-[#0B1F3A]"
              }`}
            >
              Rendez-vous ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === "inquiries"
                  ? "bg-[#0B1F3A] text-white"
                  : "text-slate-600 hover:text-[#0B1F3A]"
              }`}
            >
              Demandes & Assurances ({inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher code, patient..."
                  className="rounded-full border border-[#0B1F3A]/15 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#0B1F3A]/15 bg-white px-4 py-2 text-sm focus:outline-none focus:border-[#0D9488]"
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

        {/* Records / Appointments Tab */}
        {activeTab === "records" ? (
          <div className="space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-10 text-center text-sm text-slate-500">
                Aucun rendez-vous ne correspond à vos critères actuels.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const rowKey = rec.id ?? rec.reference_code;
                const isUpdating = updatingKey === rowKey;
                return (
                  <div
                    key={rowKey}
                    className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-5 sm:p-6 shadow-2xs"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono font-bold text-sm text-[#0B1F3A] bg-[#F8FAFC] border border-[#0B1F3A]/10 px-3 py-1 rounded-lg">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                              STATUS_BADGE[rec.status] ?? STATUS_BADGE.pending
                            }`}
                          >
                            {STATUS_LABEL[rec.status] ?? rec.status}
                          </span>
                        </div>

                        <div className="font-semibold text-base text-[#0B1F3A]">
                          {rec.customer_name}
                          {rec.customer_phone && (
                            <span className="font-normal text-sm text-slate-500 ml-2">
                              · {rec.customer_phone}
                            </span>
                          )}
                        </div>

                        {rec.summary && (
                          <p className="text-sm text-slate-600">
                            {rec.summary}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                          {(rec.scheduled_date || rec.scheduled_time) && (
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                              {rec.scheduled_date}{" "}
                              {rec.scheduled_time
                                ? `à ${rec.scheduled_time}`
                                : ""}
                            </span>
                          )}
                          {typeof rec.total_xaf === "number" &&
                            rec.total_xaf > 0 && (
                              <span className="font-semibold text-[#0D9488]">
                                {formatXaf(rec.total_xaf)}
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isUpdating || rec.status === "pending"}
                          onClick={() =>
                            handleRecordStatusUpdate(rec, "pending")
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#C9A46C]/15 hover:bg-[#C9A46C]/25 disabled:opacity-40 text-[#7C5A21] border border-[#C9A46C]/35 text-xs font-semibold cursor-pointer"
                        >
                          <Clock className="w-3.5 h-3.5" />
                          En attente
                        </button>
                        <button
                          type="button"
                          disabled={isUpdating || rec.status === "confirmed"}
                          onClick={() =>
                            handleRecordStatusUpdate(rec, "confirmed")
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D9488]/12 hover:bg-[#0D9488]/20 disabled:opacity-40 text-[#0F766E] border border-[#0D9488]/30 text-xs font-semibold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Confirmer
                        </button>
                        <button
                          type="button"
                          disabled={isUpdating || rec.status === "completed"}
                          onClick={() =>
                            handleRecordStatusUpdate(rec, "completed")
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0B1F3A] hover:bg-[#16325B] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                        >
                          Terminé
                        </button>
                        <button
                          type="button"
                          disabled={isUpdating || rec.status === "cancelled"}
                          onClick={() =>
                            handleRecordStatusUpdate(rec, "cancelled")
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-800 border border-rose-200 text-xs font-semibold cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Annuler
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-10 text-center text-sm text-slate-500">
                Aucune demande patient ou dossier assurance pour le moment.
              </div>
            ) : (
              inquiries.map((inq, idx) => (
                <div
                  key={inq.id ?? `${inq.customer_name}-${idx}`}
                  className="rounded-2xl bg-white border border-[#0B1F3A]/10 p-5 sm:p-6 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="font-semibold text-base text-[#0B1F3A] flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#0D9488]" />
                      {inq.customer_name}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      {inq.customer_phone && (
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#C9A46C]" />
                          {inq.customer_phone}
                        </span>
                      )}
                      {inq.customer_email && (
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-[#C9A46C]" />
                          {inq.customer_email}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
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
