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
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_SHORT_ADDRESS,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/clinic-data";

type RecordStatus = "pending" | "confirmed" | "completed" | "cancelled";
type InquiryStatus = "new" | "in_progress" | "resolved";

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
  subject?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
}

const RECORD_STATUS_OPTIONS: { value: RecordStatus; label: string }[] = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "completed", label: "Terminé" },
  { value: "cancelled", label: "Annulé" },
];

const INQUIRY_STATUS_OPTIONS: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "Nouveau" },
  { value: "in_progress", label: "En cours" },
  { value: "resolved", label: "Traité" },
];

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-[#C59B5F]/18 text-[#7C5A21] border-[#C59B5F]/40",
  confirmed: "bg-[#0F766E]/12 text-[#0F766E] border-[#0F766E]/30",
  completed: "bg-[#064E3B]/10 text-[#064E3B] border-[#064E3B]/25",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
  new: "bg-[#C59B5F]/18 text-[#7C5A21] border-[#C59B5F]/40",
  in_progress: "bg-[#0F766E]/12 text-[#0F766E] border-[#0F766E]/30",
  resolved: "bg-[#064E3B]/10 text-[#064E3B] border-[#064E3B]/25",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmé",
  completed: "Terminé",
  cancelled: "Annulé",
  new: "Nouveau",
  in_progress: "En cours",
  resolved: "Traité",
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
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
    setActionNotice(null);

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

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchDashboard(pin);
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    targetId: string,
    newStatus: string,
    referenceCode?: string
  ) {
    if (!authenticatedPin) return;
    const key = `${recordType}:${targetId}`;
    setUpdatingKey(key);
    setError(null);
    setActionNotice(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id: targetId,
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
        if (recordType === "record") {
          return {
            ...prev,
            records: (prev.records ?? []).map((rec) =>
              (rec.id && rec.id === targetId) ||
              rec.reference_code === referenceCode
                ? { ...rec, status: newStatus }
                : rec
            ),
          };
        }
        return {
          ...prev,
          inquiries: (prev.inquiries ?? []).map((inq) =>
            inq.id === targetId ? { ...inq, status: newStatus } : inq
          ),
        };
      });

      setActionNotice(
        `Statut mis à jour : ${STATUS_LABEL[newStatus] ?? newStatus}.`
      );
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingKey(null);
    }
  }

  function handleLogout() {
    setAuthenticatedPin(null);
    setDashboard(null);
    setPin("");
    setError(null);
    setActionNotice(null);
  }

  const records = useMemo(() => dashboard?.records ?? [], [dashboard]);
  const inquiries = useMemo(() => dashboard?.inquiries ?? [], [dashboard]);

  const stats = useMemo(() => {
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const confirmedCount = records.filter(
      (r) => r.status === "confirmed"
    ).length;
    return {
      totalRecords: records.length,
      pendingCount,
      confirmedCount,
      totalInquiries: inquiries.length,
    };
  }, [records, inquiries]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesStatus =
        statusFilter === "all" || rec.status === statusFilter;
      const matchesQuery =
        !q ||
        rec.reference_code?.toLowerCase().includes(q) ||
        rec.customer_name?.toLowerCase().includes(q) ||
        rec.customer_phone?.toLowerCase().includes(q) ||
        rec.summary?.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [records, statusFilter, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const matchesQuery =
        !q ||
        inq.customer_name?.toLowerCase().includes(q) ||
        inq.customer_phone?.toLowerCase().includes(q) ||
        inq.subject?.toLowerCase().includes(q) ||
        inq.message?.toLowerCase().includes(q);
      return matchesQuery;
    });
  }, [inquiries, searchQuery]);

  if (!authenticatedPin || !dashboard) {
    return (
      <div className="min-h-screen bg-[#F8FAF9] flex flex-col justify-between">
        <header className="border-b border-[#064E3B]/10 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#0F766E]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Retour au site public</span>
            </Link>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
              Portail Personnel
            </span>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
          <div className="w-full rounded-3xl border border-[#064E3B]/12 bg-white p-8 shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#064E3B] text-[#C59B5F] shadow-sm">
              <Lock className="h-6 w-6" />
            </div>

            <div className="mt-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                Accès Sécurisé
              </p>
              <h1 className="mt-1 font-editorial text-2xl font-semibold text-[#064E3B]">
                {BUSINESS_NAME}
              </h1>
              <p className="mt-2 text-xs text-[#0F241E]/70">
                Connectez-vous avec le code PIN du secrétariat médical pour
                gérer les rendez-vous et demandes patients.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold text-[#064E3B]"
                >
                  Code PIN Personnel
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-[#064E3B] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E] disabled:opacity-60"
              >
                {loading
                  ? "Vérification en cours..."
                  : "Accéder au tableau de bord"}
              </button>
            </form>

            <div className="mt-5 border-t border-[#064E3B]/10 pt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setPin(DEMO_ADMIN_PIN);
                  fetchDashboard(DEMO_ADMIN_PIN);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/45 bg-[#C59B5F]/12 px-4 py-1.5 text-xs font-semibold text-[#7C5A21] hover:bg-[#C59B5F]/22 transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Accès démo (PIN : {DEMO_ADMIN_PIN})</span>
              </button>
            </div>
          </div>
        </main>

        <footer className="py-5 text-center text-xs text-[#0F241E]/55">
          {BUSINESS_NAME} — {BUSINESS_SHORT_ADDRESS}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241E]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#064E3B]/12 bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#C59B5F]/40">
              <Stethoscope className="h-5 w-5 text-[#C59B5F]" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold leading-tight">
                {BUSINESS_NAME}
              </p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C59B5F]">
                Portail Secrétariat & Direction Médicale
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Actualiser</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Site public</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C59B5F] px-3.5 py-2 text-xs font-semibold text-[#064E3B] hover:bg-[#d4ad73]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#0F766E]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Total Rendez-Vous
              </span>
              <Calendar className="h-4 w-4" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#064E3B]">
              {stats.totalRecords}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C59B5F]/35 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#85622A]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                En Attente
              </span>
              <Clock className="h-4 w-4" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#85622A]">
              {stats.pendingCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#0F766E]/25 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#0F766E]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Confirmés
              </span>
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#0F766E]">
              {stats.confirmedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-[#064E3B]">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Messages & Assurances
              </span>
              <MessageSquare className="h-4 w-4" />
            </div>
            <p className="mt-3 font-editorial text-3xl font-semibold text-[#064E3B]">
              {stats.totalInquiries}
            </p>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
            {error}
          </div>
        )}
        {actionNotice && (
          <div className="mt-5 rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/10 px-4 py-3 text-sm font-medium text-[#064E3B]">
            {actionNotice}
          </div>
        )}

        {/* Controls Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === "records"
                  ? "bg-[#064E3B] text-white"
                  : "bg-[#F8FAF9] text-[#064E3B] hover:bg-[#064E3B]/10"
              }`}
            >
              Rendez-Vous ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeTab === "inquiries"
                  ? "bg-[#064E3B] text-white"
                  : "bg-[#F8FAF9] text-[#064E3B] hover:bg-[#064E3B]/10"
              }`}
            >
              Demandes & Assurances ({inquiries.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#064E3B]/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher nom, code, tél..."
                className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] py-2 pl-9 pr-3 text-xs text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            {activeTab === "records" && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrer par statut"
                className="rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#0F766E] focus:outline-none sm:text-sm"
              >
                <option value="all">Tous les statuts</option>
                {RECORD_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Data List */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-10 text-center text-sm text-[#0F241E]/65">
                Aucun rendez-vous ne correspond à vos critères de recherche.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const targetId = rec.id || rec.reference_code;
                const key = `record:${targetId}`;
                const badgeClass =
                  STATUS_BADGE[rec.status] ??
                  "bg-slate-100 text-slate-700 border-slate-200";
                return (
                  <div
                    key={targetId}
                    className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-xs transition-all hover:border-[#0F766E]/35"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#064E3B]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                          >
                            {STATUS_LABEL[rec.status] ?? rec.status}
                          </span>
                          {typeof rec.total_xaf === "number" && (
                            <span className="text-xs font-bold text-[#0F766E]">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                        </div>

                        <p className="text-base font-semibold text-[#064E3B]">
                          {rec.customer_name}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#0F241E]/70">
                          {rec.customer_phone && (
                            <a
                              href={`tel:${rec.customer_phone}`}
                              className="inline-flex items-center gap-1 hover:text-[#064E3B]"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
                              <span>{rec.customer_phone}</span>
                            </a>
                          )}
                          {rec.customer_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-[#0F766E]" />
                              <span>{rec.customer_email}</span>
                            </span>
                          )}
                          {(rec.scheduled_date || rec.scheduled_time) && (
                            <span className="inline-flex items-center gap-1 font-medium text-[#064E3B]">
                              <Calendar className="h-3.5 w-3.5 text-[#C59B5F]" />
                              <span>
                                {rec.scheduled_date || "—"}{" "}
                                {rec.scheduled_time
                                  ? `à ${rec.scheduled_time}`
                                  : ""}
                              </span>
                            </span>
                          )}
                        </div>

                        {rec.summary && (
                          <p className="pt-1 text-xs text-[#0F241E]/75">
                            {rec.summary}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 border-t border-[#064E3B]/10 pt-3 lg:border-t-0 lg:pt-0">
                        <label
                          htmlFor={`status-${targetId}`}
                          className="text-xs font-semibold text-[#0F241E]/65"
                        >
                          Statut :
                        </label>
                        <select
                          id={`status-${targetId}`}
                          value={rec.status}
                          disabled={updatingKey === key}
                          onChange={(e) =>
                            handleStatusChange(
                              "record",
                              targetId,
                              e.target.value,
                              rec.reference_code
                            )
                          }
                          className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#0F766E] focus:bg-white focus:outline-none disabled:opacity-60"
                        >
                          {RECORD_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-10 text-center text-sm text-[#0F241E]/65">
                Aucune demande ou message enregistré pour le moment.
              </div>
            ) : (
              filteredInquiries.map((inq, index) => {
                const targetId = inq.id || `inq-${index}`;
                const status = inq.status || "new";
                const key = `inquiry:${targetId}`;
                const badgeClass =
                  STATUS_BADGE[status] ??
                  "bg-slate-100 text-slate-700 border-slate-200";
                return (
                  <div
                    key={targetId}
                    className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-base font-semibold text-[#064E3B]">
                            {inq.customer_name}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}
                          >
                            {STATUS_LABEL[status] ?? status}
                          </span>
                          {inq.subject && (
                            <span className="rounded-full bg-[#064E3B]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#064E3B]">
                              {inq.subject}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#0F241E]/70">
                          {inq.customer_phone && (
                            <a
                              href={`tel:${inq.customer_phone}`}
                              className="inline-flex items-center gap-1 hover:text-[#064E3B]"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
                              <span>{inq.customer_phone}</span>
                            </a>
                          )}
                          {inq.customer_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-[#0F766E]" />
                              <span>{inq.customer_email}</span>
                            </span>
                          )}
                        </div>

                        <p className="pt-2 text-sm leading-relaxed text-[#0F241E]/85">
                          {inq.message}
                        </p>
                      </div>

                      {inq.id && (
                        <div className="flex items-center gap-2 border-t border-[#064E3B]/10 pt-3 lg:border-t-0 lg:pt-0">
                          <label
                            htmlFor={`inq-status-${inq.id}`}
                            className="text-xs font-semibold text-[#0F241E]/65"
                          >
                            Statut :
                          </label>
                          <select
                            id={`inq-status-${inq.id}`}
                            value={status}
                            disabled={updatingKey === key}
                            onChange={(e) =>
                              handleStatusChange(
                                "inquiry",
                                inq.id!,
                                e.target.value
                              )
                            }
                            className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#0F766E] focus:bg-white focus:outline-none disabled:opacity-60"
                          >
                            {INQUIRY_STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}
