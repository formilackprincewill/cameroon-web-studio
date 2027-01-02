"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_FULL_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/catalog";

interface AdminRecord {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status: string;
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

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Validée" },
  { value: "in_progress", label: "En préparation" },
  { value: "ready", label: "Prête au comptoir" },
  { value: "completed", label: "Retirée" },
  { value: "cancelled", label: "Annulée" },
];

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "replied", label: "Répondue" },
  { value: "resolved", label: "Résolue" },
];

function extractDashboard(raw: unknown): DashboardPayload {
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

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">(
    "records"
  );
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setError(null);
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
      setDashboard(extractDashboard(payload.data));
    } catch {
      setError("Erreur de connexion au portail officine.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setError(null);
    setToast(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Impossible de mettre à jour le statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: prev.records.map((r) =>
              r.id === id ? { ...r, status } : r
            ),
          };
        }
        return {
          ...prev,
          inquiries: prev.inquiries.map((inq) =>
            inq.id === id ? { ...inq, status } : inq
          ),
        };
      });
      setToast("Statut mis à jour avec succès.");
      setTimeout(() => setToast(null), 2600);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  if (!authenticatedPin || !dashboard) {
    return (
      <div className="min-h-screen bg-[#F8FAF9] flex flex-col justify-center items-center px-4 py-12 editorial-grid-bg">
        <div className="w-full max-w-md rounded-3xl bg-white border border-[#064E3B]/15 shadow-xl shadow-[#064E3B]/8 p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#064E3B] text-white flex items-center justify-center shadow-sm ring-2 ring-[#C59B5F]/40">
              <Lock className="w-6 h-6 text-[#C59B5F]" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#C59B5F] pt-1">
              Accès Réservé Équipe
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#064E3B]">
              Portail Officine
            </h1>
            <p className="text-xs sm:text-sm text-[#4B6159]">
              {BUSINESS_FULL_NAME}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
              >
                Code PIN Officine
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="Saisissez votre code PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-4 py-3.5 text-center text-lg tracking-[0.35em] font-bold text-[#064E3B] focus:outline-none focus:border-[#059669]"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-700 font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#064E3B] text-white font-semibold text-sm hover:bg-[#059669] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {loading ? "Vérification..." : "Ouvrir le tableau de bord"}
            </button>
          </form>

          <div className="rounded-2xl bg-[#F8FAF9] border border-[#064E3B]/10 p-4 flex items-center justify-between gap-2 text-xs text-[#4B6159]">
            <span>Code PIN de démonstration :</span>
            <button
              type="button"
              onClick={() => {
                setPin(DEMO_ADMIN_PIN);
                fetchDashboard(DEMO_ADMIN_PIN);
              }}
              className="font-bold text-[#059669] hover:text-[#064E3B] underline underline-offset-4 cursor-pointer"
            >
              Utiliser {DEMO_ADMIN_PIN}
            </button>
          </div>

          <div className="text-center pt-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B6159] hover:text-[#064E3B]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour au site de l&apos;officine
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingCount = dashboard.records.filter(
    (r) => r.status === "pending" || r.status === "in_progress"
  ).length;
  const readyCount = dashboard.records.filter(
    (r) => r.status === "ready"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241D]">
      <header className="bg-[#064E3B] text-white border-b border-[#C59B5F]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#C59B5F]/40 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#C59B5F]" />
            </div>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-semibold">
                Portail Officine — {BUSINESS_FULL_NAME}
              </h1>
              <p className="text-xs text-[#D9EFE6]">
                Quartier Poumpoumré · Gestion des ordonnances & disponibilités
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#059669] hover:bg-[#10B981] text-xs font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-rose-600 text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {toast && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-[#064E3B] font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#059669]" />
            {toast}
          </div>
        )}

        {error && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700 font-medium">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-5">
            <p className="text-xs uppercase tracking-wider text-[#4B6159] font-semibold">
              Commandes & Ordonnances
            </p>
            <p className="font-display text-3xl font-bold text-[#064E3B] mt-2">
              {dashboard.records.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-5">
            <p className="text-xs uppercase tracking-wider text-[#4B6159] font-semibold">
              En attente / Préparation
            </p>
            <p className="font-display text-3xl font-bold text-amber-600 mt-2">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-5">
            <p className="text-xs uppercase tracking-wider text-[#4B6159] font-semibold">
              Prêtes au comptoir
            </p>
            <p className="font-display text-3xl font-bold text-[#059669] mt-2">
              {readyCount}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-5">
            <p className="text-xs uppercase tracking-wider text-[#4B6159] font-semibold">
              Demandes Disponibilité
            </p>
            <p className="font-display text-3xl font-bold text-[#064E3B] mt-2">
              {dashboard.inquiries.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("records")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "records"
                ? "bg-[#064E3B] text-white"
                : "bg-white border border-[#064E3B]/15 text-[#4B6159] hover:text-[#064E3B]"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Ordonnances & Commandes ({dashboard.records.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "inquiries"
                ? "bg-[#064E3B] text-white"
                : "bg-white border border-[#064E3B]/15 text-[#4B6159] hover:text-[#064E3B]"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Disponibilité & Mutuelles ({dashboard.inquiries.length})
          </button>
        </div>

        {/* Records List */}
        {activeTab === "records" ? (
          <div className="space-y-4">
            {dashboard.records.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-10 text-center text-sm text-[#4B6159]">
                Aucune commande ou ordonnance enregistrée pour le moment.
              </div>
            ) : (
              dashboard.records.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl bg-white border border-[#064E3B]/12 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-sm text-[#064E3B] bg-[#F8FAF9] border border-[#064E3B]/15 px-3 py-1 rounded-lg">
                        {rec.reference_code || rec.id.slice(0, 8)}
                      </span>
                      <span className="text-sm font-semibold text-[#0F241D]">
                        {rec.customer_name || "Client"}
                      </span>
                      {rec.customer_phone && (
                        <a
                          href={`tel:${rec.customer_phone}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#059669] hover:underline"
                        >
                          <Phone className="w-3 h-3" />
                          {rec.customer_phone}
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-[#2C463D] font-medium">
                      {rec.summary || "Commande officinale"}
                    </p>
                    <p className="text-xs text-[#4B6159]">
                      Retrait : {rec.scheduled_date || "—"}{" "}
                      {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""} ·
                      Montant :{" "}
                      <strong className="text-[#064E3B]">
                        {typeof rec.total_xaf === "number"
                          ? formatXaf(rec.total_xaf)
                          : "—"}
                      </strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <label
                      htmlFor={`status-${rec.id}`}
                      className="text-xs font-semibold text-[#4B6159]"
                    >
                      Statut :
                    </label>
                    <select
                      id={`status-${rec.id}`}
                      value={rec.status}
                      disabled={updatingId === rec.id}
                      onChange={(e) =>
                        handleStatusChange("record", rec.id, e.target.value)
                      }
                      className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#064E3B] focus:outline-none focus:border-[#059669]"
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
          <div className="space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#064E3B]/12 p-10 text-center text-sm text-[#4B6159]">
                Aucune demande de disponibilité ou mutuelle pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl bg-white border border-[#064E3B]/12 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-sm font-bold text-[#064E3B]">
                        {inq.customer_name || "Patient"}
                      </span>
                      {inq.customer_phone && (
                        <a
                          href={`tel:${inq.customer_phone}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#059669] hover:underline"
                        >
                          <Phone className="w-3 h-3" />
                          {inq.customer_phone}
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-[#2C463D] leading-relaxed">
                      {inq.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <label
                      htmlFor={`inq-status-${inq.id}`}
                      className="text-xs font-semibold text-[#4B6159]"
                    >
                      Statut :
                    </label>
                    <select
                      id={`inq-status-${inq.id}`}
                      value={inq.status || "new"}
                      disabled={updatingId === inq.id}
                      onChange={(e) =>
                        handleStatusChange("inquiry", inq.id, e.target.value)
                      }
                      className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#064E3B] focus:outline-none focus:border-[#059669]"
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
