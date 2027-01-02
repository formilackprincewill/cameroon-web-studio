"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Eye,
  Lock,
  LogOut,
  RefreshCw,
  CalendarCheck,
  MessageSquareText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Phone,
  Search,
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
  status: string;
  customer_name: string;
  customer_phone: string;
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
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  message: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  inquiries?: AdminInquiry[];
  stats?: {
    total_records?: number;
    pending_records?: number;
    total_inquiries?: number;
    revenue_xaf?: number;
  };
}

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "in_progress", label: "En atelier / Examen" },
  { value: "ready", label: "Prêt au retrait" },
  { value: "completed", label: "Livré / Clôturé" },
  { value: "cancelled", label: "Annulé" },
];

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouveau" },
  { value: "in_progress", label: "En étude" },
  { value: "resolved", label: "Traité / Devis envoyé" },
  { value: "archived", label: "Archivé" },
];

const STATUS_BADGES: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  new: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-blue-50 text-blue-800 border-blue-200",
  in_progress: "bg-indigo-50 text-indigo-800 border-indigo-200",
  ready: "bg-emerald-50 text-emerald-800 border-emerald-200",
  completed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  resolved: "bg-emerald-100 text-emerald-900 border-emerald-300",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
  archived: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function AdminDashboardClient() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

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
        setError(json.error || "Code PIN invalide ou erreur d'accès.");
        return;
      }

      const payload = (json.data ?? {}) as DashboardPayload;
      setRecords(Array.isArray(payload.records) ? payload.records : []);
      setInquiries(Array.isArray(payload.inquiries) ? payload.inquiries : []);
      setActivePin(pinToUse);
    } catch {
      setError("Impossible de contacter le serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!pin.trim()) {
      setError("Veuillez saisir le code PIN du centre.");
      return;
    }
    void fetchDashboard(pin.trim());
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    id: string,
    nextStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setError(null);
    setToast(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: nextStatus,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Échec de la mise à jour du statut.");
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
      setTimeout(() => setToast(null), 2500);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRecords = records.filter((r) => {
    if (!normalizedQuery) return true;
    return [
      r.reference_code,
      r.customer_name,
      r.customer_phone,
      r.summary,
      r.status,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(normalizedQuery));
  });

  const filteredInquiries = inquiries.filter((inq) => {
    if (!normalizedQuery) return true;
    return [inq.customer_name, inq.customer_phone, inq.message, inq.status]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(normalizedQuery));
  });

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const totalEstimatedXaf = records
    .filter((r) => r.status !== "cancelled")
    .reduce((acc, r) => acc + (Number(r.total_xaf) || 0), 0);

  if (!activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12 optical-grid-bg">
        <div className="w-full max-w-md rounded-3xl border border-[#1E1B4B]/12 bg-white p-8 shadow-xl shadow-[#1E1B4B]/5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1B4B]/70 hover:text-[#2563EB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Retour au site</span>
            </Link>
            <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[11px] font-semibold text-[#92400E]">
              Portail Sécurisé
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E1B4B] text-white">
              <Eye className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-[#1E1B4B]">
                Espace Équipe SOS Vision
              </h1>
              <p className="text-xs text-[#1E1B4B]/65">
                Gestion des rendez-vous &amp; devis optiques
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold text-[#1E1B4B]"
              >
                Code PIN Personnel
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1E1B4B]/45" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Saisir le code PIN"
                  className="w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] py-3 pr-4 pl-10 text-sm tracking-widest text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#312E81] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Vérification...</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Accéder au Tableau de Bord</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-[#2563EB]/15 bg-[#2563EB]/[0.04] p-3.5 text-center text-xs text-[#1E1B4B]/70">
            Code PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => setPin(DEMO_ADMIN_PIN)}
              className="font-mono font-bold text-[#2563EB] underline underline-offset-2"
            >
              {DEMO_ADMIN_PIN}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E1B4B]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E1B4B]/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] text-white">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold text-[#1E1B4B]">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-[#1E1B4B]/60">
                Portail Personnel · Bonamoussadi, Douala
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#1E1B4B]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E1B4B] hover:bg-[#F8FAFC]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Site Public</span>
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2563EB]/25 bg-[#2563EB]/5 px-3.5 py-2 text-xs font-semibold text-[#2563EB] hover:bg-[#2563EB]/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Actualiser</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setPin("");
                setRecords([]);
                setInquiries([]);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B4B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#312E81]"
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
          <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1B4B]/55">
              Rendez-vous &amp; Dossiers
            </p>
            <p className="mt-2 text-3xl font-bold text-[#1E1B4B]">
              {records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              En attente de confirmation
            </p>
            <p className="mt-2 text-3xl font-bold text-[#D97706]">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Demandes Devis &amp; Assurances
            </p>
            <p className="mt-2 text-3xl font-bold text-[#2563EB]">
              {inquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E1B4B]/55">
              Volume Indicatif Actif
            </p>
            <p className="mt-2 text-2xl font-bold text-[#1E1B4B]">
              {formatXaf(totalEstimatedXaf)}
            </p>
          </div>
        </div>

        {/* Notifications */}
        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{toast}</span>
          </div>
        )}
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-900">
            <AlertCircle className="h-4 w-4 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Controls */}
        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-[#1E1B4B]/10 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "records"
                  ? "bg-[#1E1B4B] text-white"
                  : "text-[#1E1B4B]/70 hover:text-[#1E1B4B]"
              }`}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Rendez-vous ({records.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-[#1E1B4B] text-white"
                  : "text-[#1E1B4B]/70 hover:text-[#1E1B4B]"
              }`}
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>Ordonnances &amp; Devis ({inquiries.length})</span>
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1E1B4B]/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par nom, code, téléphone..."
              className="w-full rounded-xl border border-[#1E1B4B]/15 bg-white py-2.5 pr-4 pl-10 text-xs text-[#1E1B4B] focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
            />
          </div>
        </div>

        {/* List View */}
        <div className="mt-6 space-y-3">
          {activeTab === "records" ? (
            filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-10 text-center text-sm text-[#1E1B4B]/60">
                Aucun rendez-vous trouvé pour le moment.
              </div>
            ) : (
              filteredRecords.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1E1B4B]/10 bg-white p-5 shadow-xs lg:flex-row lg:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-bold text-[#2563EB]">
                        {item.reference_code || "Sans code"}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGES[item.status] ||
                          "bg-slate-100 text-slate-800 border-slate-200"
                        }`}
                      >
                        {RECORD_STATUS_OPTIONS.find(
                          (o) => o.value === item.status
                        )?.label || item.status}
                      </span>
                      {typeof item.total_xaf === "number" && (
                        <span className="text-xs font-bold text-[#1E1B4B]">
                          {formatXaf(item.total_xaf)}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#1E1B4B]">
                      {item.customer_name}{" "}
                      <span className="font-normal text-[#1E1B4B]/60">
                        · {item.summary || "Rendez-vous optique"}
                      </span>
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#1E1B4B]/65">
                      <a
                        href={`tel:${item.customer_phone}`}
                        className="inline-flex items-center gap-1 hover:text-[#2563EB]"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{item.customer_phone}</span>
                      </a>
                      {item.scheduled_date && (
                        <span>
                          Créneau : {item.scheduled_date}{" "}
                          {item.scheduled_time ? `à ${item.scheduled_time}` : ""}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`status-${item.id}`}
                      className="sr-only"
                    >
                      Statut du rendez-vous
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        void handleStatusChange(
                          "record",
                          item.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#1E1B4B] focus:border-[#2563EB] focus:outline-none disabled:opacity-60"
                    >
                      {RECORD_STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
            )
          ) : filteredInquiries.length === 0 ? (
            <div className="rounded-2xl border border-[#1E1B4B]/10 bg-white p-10 text-center text-sm text-[#1E1B4B]/60">
              Aucune demande d&apos;ordonnance ou de devis trouvée.
            </div>
          ) : (
            filteredInquiries.map((inq) => {
              const currentStatus = inq.status || "new";
              return (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1E1B4B]/10 bg-white p-5 shadow-xs lg:flex-row lg:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-semibold text-[#1E1B4B]">
                        {inq.customer_name}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGES[currentStatus] ||
                          "bg-slate-100 text-slate-800 border-slate-200"
                        }`}
                      >
                        {INQUIRY_STATUS_OPTIONS.find(
                          (o) => o.value === currentStatus
                        )?.label || currentStatus}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#1E1B4B]/80">
                      {inq.message}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#1E1B4B]/60">
                      <a
                        href={`tel:${inq.customer_phone}`}
                        className="inline-flex items-center gap-1 hover:text-[#2563EB]"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{inq.customer_phone}</span>
                      </a>
                      {inq.customer_email && <span>{inq.customer_email}</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`inq-status-${inq.id}`}
                      className="sr-only"
                    >
                      Statut de la demande
                    </label>
                    <select
                      id={`inq-status-${inq.id}`}
                      value={currentStatus}
                      disabled={updatingId === inq.id}
                      onChange={(e) =>
                        void handleStatusChange(
                          "inquiry",
                          inq.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#1E1B4B] focus:border-[#2563EB] focus:outline-none disabled:opacity-60"
                    >
                      {INQUIRY_STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
