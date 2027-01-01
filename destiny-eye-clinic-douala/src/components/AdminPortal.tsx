"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Eye,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_SUBTITLE,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/clinic-data";

interface AdminRecord {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

interface AdminInquiry {
  id: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  status?: string;
  created_at?: string;
}

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "in_progress", label: "Examen / Montage" },
  { value: "completed", label: "Prêt / Terminé" },
  { value: "cancelled", label: "Annulé" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouveau" },
  { value: "contacted", label: "Contacté" },
  { value: "resolved", label: "Traité" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const rawRecords = Array.isArray(obj.records)
    ? obj.records
    : Array.isArray(obj.bookings)
      ? obj.bookings
      : [];
  const rawInquiries = Array.isArray(obj.inquiries) ? obj.inquiries : [];

  return {
    records: rawRecords as AdminRecord[],
    inquiries: rawInquiries as AdminInquiry[],
  };
}

function getBadgeStyle(status?: string): string {
  switch ((status || "").toLowerCase()) {
    case "confirmed":
      return "border-sky-200 bg-sky-50 text-sky-800";
    case "in_progress":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "completed":
    case "ready":
    case "resolved":
      return "border-emerald-200 bg-emerald-50 text-emerald-800";
    case "cancelled":
      return "border-rose-200 bg-rose-50 text-rose-800";
    case "contacted":
    case "reviewed":
      return "border-sky-200 bg-sky-50 text-sky-800";
    default:
      return "border-slate-200 bg-slate-100 text-slate-700";
  }
}

export default function AdminPortal() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string, isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Code PIN invalide.");
        if (!isRefresh) {
          setActivePin(null);
        }
        return;
      }

      setDashboard(normalizeDashboard(payload.data));
      setActivePin(pinToUse);
    } catch {
      setError("Impossible de contacter le serveur de la clinique.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setError(null);
    setToast(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Mise à jour du statut impossible.");
        return;
      }

      if (recordType === "record") {
        setDashboard((prev) => ({
          ...prev,
          records: prev.records.map((rec) =>
            rec.id === id ? { ...rec, status: newStatus } : rec
          ),
        }));
      } else {
        setDashboard((prev) => ({
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status: newStatus } : inq
          ),
        }));
      }

      setToast("Statut mis à jour dans la base de la clinique.");
      setTimeout(() => setToast(null), 2600);
    } catch {
      setError("Erreur réseau lors de la mise à jour du statut.");
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.records;
    return dashboard.records.filter((r) =>
      [r.reference_code, r.customer_name, r.customer_phone, r.summary, r.status]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.records, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.inquiries;
    return dashboard.inquiries.filter((inq) =>
      [inq.customer_name, inq.customer_phone, inq.message, inq.status]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.inquiries, searchQuery]);

  const totalPending = useMemo(
    () =>
      dashboard.records.filter(
        (r) => !r.status || r.status.toLowerCase() === "pending"
      ).length,
    [dashboard.records]
  );

  const totalRevenue = useMemo(
    () =>
      dashboard.records.reduce(
        (acc, r) =>
          r.status?.toLowerCase() === "cancelled"
            ? acc
            : acc + (typeof r.total_xaf === "number" ? r.total_xaf : 0),
        0
      ),
    [dashboard.records]
  );

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F9FAFB] px-4 py-12 optic-grid-bg">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#0C1B33]/12 bg-white shadow-xl shadow-[#0C1B33]/8">
          <div className="bg-[#0C1B33] px-6 py-7 text-center text-white">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#38BDF8] ring-1 ring-white/15">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold">
              Portail Personnel
            </h1>
            <p className="mt-1 text-xs font-medium text-slate-300">
              {BUSINESS_NAME} · {BUSINESS_SUBTITLE}
            </p>
          </div>

          <div className="p-6 sm:p-7">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold text-[#0C1B33]"
                >
                  Code PIN Personnel
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Saisir le code PIN"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0369A1] disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    Accéder au tableau de bord
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
              <button
                type="button"
                onClick={() => {
                  setPinInput(DEMO_ADMIN_PIN);
                  fetchDashboard(DEMO_ADMIN_PIN);
                }}
                className="font-semibold text-[#0284C7] hover:underline"
              >
                Connexion démo (PIN {DEMO_ADMIN_PIN})
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-slate-500 hover:text-[#0C1B33]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour au site
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#0C1B33]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#0C1B33] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8]">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold leading-tight">
                {BUSINESS_NAME} — Gestion Clinique
              </h1>
              <p className="text-xs text-slate-300">
                {BUSINESS_SUBTITLE} · Logpom, Douala
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin, true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/20 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Rendez-Vous
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0C1B33]">
              {dashboard.records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              En attente de confirmation
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#D97706]">
              {totalPending}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demandes Ordonnances / Devis
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0284C7]">
              {dashboard.inquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Volume Prévisionnel
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-[#0C1B33]">
              {formatXaf(totalRevenue)}
            </p>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}
        {toast && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4.5 w-4.5" />
            {toast}
          </div>
        )}

        {/* Controls */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === "records"
                  ? "bg-[#0C1B33] text-white"
                  : "text-slate-600 hover:text-[#0C1B33]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Rendez-vous ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === "inquiries"
                  ? "bg-[#0C1B33] text-white"
                  : "text-slate-600 hover:text-[#0C1B33]"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Ordonnances &amp; Mutuelles ({dashboard.inquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher patient, code DEC-..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:outline-none"
            />
          </div>
        </div>

        {/* Records Tab */}
        {activeTab === "records" ? (
          <div className="mt-5 space-y-3">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Aucun rendez-vous trouvé pour ce filtre.
              </div>
            ) : (
              filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-[#0C1B33]">
                        {record.reference_code || "Sans code"}
                      </span>
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                          record.status
                        )}`}
                      >
                        {record.status || "pending"}
                      </span>
                      {typeof record.total_xaf === "number" && (
                        <span className="text-xs font-bold text-[#0284C7]">
                          {formatXaf(record.total_xaf)}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-[#0C1B33]">
                      {record.customer_name || "Patient"} ·{" "}
                      <span className="font-normal text-slate-600">
                        {record.summary || "Consultation ophtalmologique"}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      {record.customer_phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                          {record.customer_phone}
                        </span>
                      )}
                      {(record.scheduled_date || record.scheduled_time) && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                          {record.scheduled_date || "—"}{" "}
                          {record.scheduled_time
                            ? `à ${record.scheduled_time}`
                            : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="sr-only" htmlFor={`status-${record.id}`}>
                      Statut du dossier
                    </label>
                    <select
                      id={`status-${record.id}`}
                      value={record.status || "pending"}
                      disabled={updatingId === record.id}
                      onChange={(e) =>
                        handleStatusUpdate("record", record.id, e.target.value)
                      }
                      className="rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2 text-xs font-semibold text-[#0C1B33] focus:border-[#0284C7] focus:outline-none disabled:opacity-50"
                    >
                      {RECORD_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          /* Inquiries Tab */
          <div className="mt-5 space-y-3">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Aucune demande d&apos;ordonnance ou mutuelle trouvée.
              </div>
            ) : (
              filteredInquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:flex-row lg:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-bold text-[#0C1B33]">
                        {inquiry.customer_name || "Contact"}
                      </span>
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                          inquiry.status
                        )}`}
                      >
                        {inquiry.status || "new"}
                      </span>
                      {inquiry.customer_phone && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                          {inquiry.customer_phone}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {inquiry.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      className="sr-only"
                      htmlFor={`inq-status-${inquiry.id}`}
                    >
                      Statut de la demande
                    </label>
                    <select
                      id={`inq-status-${inquiry.id}`}
                      value={inquiry.status || "new"}
                      disabled={updatingId === inquiry.id}
                      onChange={(e) =>
                        handleStatusUpdate(
                          "inquiry",
                          inquiry.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2 text-xs font-semibold text-[#0C1B33] focus:border-[#0284C7] focus:outline-none disabled:opacity-50"
                    >
                      {INQUIRY_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
