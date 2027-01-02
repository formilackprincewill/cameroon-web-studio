"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  Mail,
  MessageSquareText,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/catalog";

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
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "in_progress", label: "En cours" },
  { value: "completed", label: "Terminé" },
  { value: "cancelled", label: "Annulé" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouveau" },
  { value: "contacted", label: "Contacté" },
  { value: "resolved", label: "Traité" },
] as const;

function extractDashboardLists(data: unknown): {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
} {
  if (!data || typeof data !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = data as Record<string, unknown>;
  const rawRecords =
    obj.records ?? obj.bookings ?? obj.studio_records ?? obj.appointments ?? [];
  const rawInquiries =
    obj.inquiries ?? obj.business_inquiries ?? obj.messages ?? [];

  return {
    records: Array.isArray(rawRecords) ? (rawRecords as AdminRecord[]) : [],
    inquiries: Array.isArray(rawInquiries)
      ? (rawInquiries as AdminInquiry[])
      : [],
  };
}

export function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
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
        return;
      }

      const lists = extractDashboardLists(payload.data);
      setRecords(lists.records);
      setInquiries(lists.inquiries);
      setAuthenticatedPin(pinToUse);
    } catch {
      setError("Erreur de connexion au portail administratif.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin);
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setToast(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setToast(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      if (recordType === "record") {
        setRecords((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: nextStatus } : item
          )
        );
      } else {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: nextStatus } : item
          )
        );
      }

      setToast("Statut mis à jour avec succès.");
      setTimeout(() => setToast(null), 2600);
    } catch {
      setToast("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/35 bg-[#C59B5F]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2C290]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Portail Staff Médical
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-slate-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
          </div>

          <h1 className="mt-5 font-editorial text-2xl font-semibold text-white">
            {BUSINESS_NAME}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Accès réservé au secrétariat médical, au bureau des admissions et à
            la direction.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Code PIN Personnel
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Saisissez le code PIN"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 font-mono text-sm tracking-[0.25em] text-white outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/40"
                />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin(DEMO_ADMIN_PIN)}
                  className="font-mono font-semibold text-[#E2C290] underline decoration-dotted underline-offset-4 hover:text-white"
                >
                  {DEMO_ADMIN_PIN}
                </button>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#0E7490] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1289AA] disabled:opacity-60"
            >
              {loading ? "Vérification..." : "Accéder au Tableau de Bord"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;
  const totalRevenueXaf = records.reduce(
    (sum, item) => sum + (typeof item.total_xaf === "number" ? item.total_xaf : 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="border-b border-slate-200 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7490] font-editorial text-lg font-bold text-white">
              R
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight">
                Portail Staff — {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-slate-400">
                Bonamoussadi, Douala · Gestion des Rendez-Vous & Assurances
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Rendez-Vous
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#0F172A]">
              {records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              En Attente / Confirmés
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#0E7490]">
              {pendingCount} / {confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demandes Assurances
            </p>
            <p className="mt-2 font-editorial text-3xl font-bold text-[#9A7234]">
              {inquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Volume Indicatif
            </p>
            <p className="mt-2 font-editorial text-2xl font-bold text-[#0F172A]">
              {formatXaf(totalRevenueXaf)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex items-center gap-3 border-b border-slate-200 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("records")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === "records"
                ? "bg-[#0F172A] text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Rendez-Vous ({records.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === "inquiries"
                ? "bg-[#0F172A] text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            <MessageSquareText className="h-4 w-4" />
            Demandes Assurances & Patients ({inquiries.length})
          </button>
        </div>

        {/* Lists */}
        {activeTab === "records" ? (
          <div className="mt-6 space-y-4">
            {records.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                Aucun rendez-vous enregistré pour le moment.
              </div>
            ) : (
              records.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-[#ECFEFF] px-2.5 py-1 font-mono text-xs font-bold text-[#0E7490]">
                        {rec.reference_code || rec.id.slice(0, 8)}
                      </span>
                      <span className="text-sm font-bold text-[#0F172A]">
                        {rec.customer_name || "Patient"}
                      </span>
                      {typeof rec.total_xaf === "number" && (
                        <span className="text-xs font-semibold text-[#9A7234]">
                          · {formatXaf(rec.total_xaf)}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700">
                      {rec.summary || "Consultation médicale"}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      {rec.customer_phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-[#0E7490]" />
                          {rec.customer_phone}
                        </span>
                      )}
                      {rec.scheduled_date && (
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="h-3.5 w-3.5 text-[#C59B5F]" />
                          {rec.scheduled_date}{" "}
                          {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={rec.status || "pending"}
                      disabled={updatingId === rec.id}
                      onChange={(e) =>
                        void handleStatusChange("record", rec.id, e.target.value)
                      }
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#0E7490]"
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
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                Aucune demande d&apos;assurance ou de renseignement reçue.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-start"
                >
                  <div className="space-y-1.5">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {inq.customer_name || "Contact"}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {inq.message}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      {inq.customer_phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-[#0E7490]" />
                          {inq.customer_phone}
                        </span>
                      )}
                      {inq.customer_email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5 text-[#C59B5F]" />
                          {inq.customer_email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={inq.status || "new"}
                      disabled={updatingId === inq.id}
                      onChange={(e) =>
                        void handleStatusChange(
                          "inquiry",
                          inq.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#0E7490]"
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
