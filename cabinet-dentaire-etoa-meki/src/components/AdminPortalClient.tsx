"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  BUSINESS_NAME,
  STATUS_META,
  formatXaf,
} from "@/lib/catalog";

interface AdminRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string | null;
}

interface AdminInquiry {
  id?: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string | null;
}

interface DashboardData {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "in_progress", label: "En consultation" },
  { value: "completed", label: "Terminé" },
  { value: "cancelled", label: "Annulé" },
] as const;

function normalizeDashboard(raw: unknown): DashboardData {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = Array.isArray(obj.records)
    ? (obj.records as AdminRecord[])
    : Array.isArray(obj.bookings)
      ? (obj.bookings as AdminRecord[])
      : [];
  const inquiries = Array.isArray(obj.inquiries)
    ? (obj.inquiries as AdminInquiry[])
    : [];
  return { records, inquiries };
}

export default function AdminPortalClient() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Code PIN incorrect.");
        return;
      }
      setAuthenticatedPin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Erreur réseau lors de la connexion au portail.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fetchDashboard(pin);
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!authenticatedPin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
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
        setError(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: prev.records.map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
              : rec
          ),
        };
      });
      setToast(`Statut de ${referenceCode} mis à jour.`);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  function handleLogout() {
    setAuthenticatedPin(null);
    setDashboard(null);
    setPin("");
    setError(null);
    setToast(null);
  }

  if (!authenticatedPin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-xl shadow-slate-200/60">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2D4A] text-teal-300">
              <Stethoscope className="h-5 w-5" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0F2D4A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>

          <h1 className="font-editorial mt-5 text-2xl font-semibold text-[#0F2D4A]">
            Portail Personnel du Cabinet
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {BUSINESS_NAME} · Gestion des rendez-vous patients et messages
            d&apos;urgence.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin_pin"
                className="block text-xs font-semibold text-[#0F2D4A]"
              >
                Code PIN Praticien / Secrétariat
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin_pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Entrez le code PIN"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-3 pr-4 pl-10 text-sm tracking-widest text-[#0F2D4A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Code PIN de démonstration :{" "}
                <span className="font-mono font-semibold text-[#0D9488]">
                  2370
                </span>
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2D4A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#163D63] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-teal-300" />
                  Accéder au tableau de bord
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredRecords =
    statusFilter === "all"
      ? dashboard.records
      : dashboard.records.filter((r) => r.status === statusFilter);

  const pendingCount = dashboard.records.filter(
    (r) => r.status === "pending"
  ).length;
  const confirmedCount = dashboard.records.filter(
    (r) => r.status === "confirmed" || r.status === "in_progress"
  ).length;
  const completedCount = dashboard.records.filter(
    (r) => r.status === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top admin header */}
      <header className="border-b border-[#E2E8F0] bg-[#0F2D4A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-teal-300">
                Portail Personnel · Gestion Clinique
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/20 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/30"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* KPI cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Rendez-vous
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0F2D4A]">
              {dashboard.records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
              En attente
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0F2D4A]">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Confirmés / En cours
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0F2D4A]">
              {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demandes &amp; Messages
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0F2D4A]">
              {dashboard.inquiries.length}
              <span className="ml-2 text-xs font-normal text-slate-400">
                ({completedCount} soins terminés)
              </span>
            </p>
          </div>
        </div>

        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-semibold text-[#0F2D4A]">
            <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
            {toast}
          </div>
        )}
        {error && (
          <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        {/* View switcher */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "records"
                  ? "bg-[#0F2D4A] text-white"
                  : "text-slate-600 hover:text-[#0F2D4A]"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Rendez-vous ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0F2D4A] text-white"
                  : "text-slate-600 hover:text-[#0F2D4A]"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Messages &amp; Urgences ({dashboard.inquiries.length})
            </button>
          </div>

          {activeTab === "records" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filtrer par statut"
              className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2D4A]"
            >
              <option value="all">Tous les statuts</option>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Records table */}
        {activeTab === "records" ? (
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
            {filteredRecords.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Aucun rendez-vous trouvé pour ce filtre.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Référence</th>
                      <th className="px-5 py-3.5">Patient</th>
                      <th className="px-5 py-3.5">Soin &amp; Créneau</th>
                      <th className="px-5 py-3.5">Tarif indicatif</th>
                      <th className="px-5 py-3.5">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredRecords.map((rec) => {
                      const meta = STATUS_META[rec.status];
                      return (
                        <tr
                          key={rec.reference_code}
                          className="hover:bg-slate-50/70"
                        >
                          <td className="px-5 py-4 align-top">
                            <span className="font-mono text-xs font-bold text-[#0F2D4A]">
                              {rec.reference_code}
                            </span>
                            {rec.record_kind === "emergency" && (
                              <span className="mt-1 block w-fit rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
                                Urgence
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-semibold text-[#0F2D4A]">
                              {rec.customer_name}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                              <Phone className="h-3 w-3" />
                              {rec.customer_phone}
                            </p>
                            {rec.customer_email && (
                              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                <Mail className="h-3 w-3" />
                                {rec.customer_email}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-medium text-[#0F2D4A]">
                              {rec.summary || "Consultation dentaire"}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                              <Calendar className="h-3.5 w-3.5 text-[#0D9488]" />
                              {rec.scheduled_date || "Date à définir"}{" "}
                              {rec.scheduled_time
                                ? `à ${rec.scheduled_time}`
                                : ""}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top font-semibold text-[#0D9488]">
                            {typeof rec.total_xaf === "number"
                              ? formatXaf(rec.total_xaf)
                              : "—"}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <div className="flex flex-col gap-1.5">
                              {meta && (
                                <span
                                  className={`w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                                >
                                  {meta.label}
                                </span>
                              )}
                              <select
                                value={rec.status}
                                disabled={updatingCode === rec.reference_code}
                                onChange={(e) =>
                                  handleStatusChange(
                                    rec.reference_code,
                                    e.target.value
                                  )
                                }
                                aria-label={`Modifier statut pour ${rec.reference_code}`}
                                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F2D4A] focus:border-[#0D9488] focus:outline-none disabled:opacity-50"
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {dashboard.inquiries.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-slate-500">
                Aucun message patient reçu pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, index) => (
                <div
                  key={inq.id || `${inq.customer_phone}-${index}`}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#0F2D4A]">
                        {inq.customer_name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    {inq.created_at && (
                      <span className="text-[11px] text-slate-400">
                        {new Date(inq.created_at).toLocaleDateString("fr-FR")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700">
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
