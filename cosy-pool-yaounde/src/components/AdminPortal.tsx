"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Waves,
} from "lucide-react";
import {
  BUSINESS_NAME,
  buildWhatsAppLink,
  formatXaf,
} from "@/lib/catalog";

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
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const ALLOWED_STATUSES = [
  { value: "pending", label: "En attente", badge: "bg-amber-50 text-amber-900 border-amber-200" },
  { value: "confirmed", label: "Confirmée", badge: "bg-emerald-50 text-emerald-900 border-emerald-200" },
  { value: "completed", label: "Terminée", badge: "bg-slate-100 text-slate-700 border-slate-200" },
  { value: "cancelled", label: "Annulée", badge: "bg-rose-50 text-rose-800 border-rose-200" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const records = (
    Array.isArray(obj.records)
      ? obj.records
      : Array.isArray(obj.bookings)
        ? obj.bookings
        : []
  ) as AdminRecord[];
  const inquiries = (
    Array.isArray(obj.inquiries) ? obj.inquiries : []
  ) as AdminInquiry[];
  return { records, inquiries };
}

export default function AdminPortal() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [tab, setTab] = useState<"bookings" | "inquiries">("bookings");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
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
      setActivePin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setToast(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          reference_code: referenceCode,
          status: nextStatus,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setToast(payload.error || "Échec de la mise à jour du statut.");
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
      setToast("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const filteredRecords = useMemo(() => {
    if (!dashboard) return [];
    const q = searchTerm.trim().toLowerCase();
    return dashboard.records.filter((rec) => {
      if (statusFilter !== "all" && rec.status !== statusFilter) return false;
      if (!q) return true;
      return (
        rec.reference_code.toLowerCase().includes(q) ||
        (rec.customer_name || "").toLowerCase().includes(q) ||
        (rec.customer_phone || "").toLowerCase().includes(q) ||
        (rec.summary || "").toLowerCase().includes(q)
      );
    });
  }, [dashboard, statusFilter, searchTerm]);

  const stats = useMemo(() => {
    const records = dashboard?.records ?? [];
    const inquiries = dashboard?.inquiries ?? [];
    return {
      total: records.length,
      pending: records.filter((r) => r.status === "pending").length,
      confirmed: records.filter((r) => r.status === "confirmed").length,
      inquiries: inquiries.length,
    };
  }, [dashboard]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-12 text-[#FAF9F6]">
        <div className="w-full max-w-md rounded-3xl border border-[#FAF9F6]/12 bg-[#1E293B]/80 p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFA76D] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E4D5C] text-[#DFA76D]">
              <Waves className="h-4 w-4" />
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFA76D]">
            Portail Équipe
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#FAF9F6]">
            {BUSINESS_NAME}
          </h1>
          <p className="mt-2 text-sm text-[#FAF9F6]/70">
            Saisissez votre code PIN pour gérer les réservations piscine, tables
            et demandes de privatisation.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchDashboard(pinInput);
            }}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#FAF9F6]/70">
                <Lock className="h-3.5 w-3.5 text-[#DFA76D]" />
                Code PIN Équipe
              </label>
              <input
                type="password"
                inputMode="numeric"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A] px-4 py-3.5 text-center font-mono text-lg tracking-[0.4em] text-[#FAF9F6] focus:border-[#C88A4B] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-950/60 px-4 py-3 text-xs text-rose-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C88A4B] px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:bg-[#DFA76D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Accéder au tableau de bord"
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#FAF9F6]/45">
            Accès démo : <span className="font-mono text-[#DFA76D]">2370</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-[#0E4D5C]/12 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E4D5C] text-[#DFA76D]">
              <Waves className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-editorial text-2xl font-semibold leading-none text-[#0F172A]">
                Cosy Pool · Portail Équipe
              </h1>
              <p className="mt-0.5 text-xs text-[#0E4D5C]">
                Bastos, Yaoundé · Gestion en direct
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E4D5C]/20 px-3.5 py-2 text-xs font-medium text-[#0E4D5C] transition hover:bg-[#0E4D5C]/5"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="hidden rounded-full border border-[#0E4D5C]/20 px-3.5 py-2 text-xs font-medium text-[#0F172A]/75 hover:bg-[#0E4D5C]/5 sm:inline-flex"
            >
              Voir le site
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-[#1E293B]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Quitter
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Réservations", value: stats.total, accent: "text-[#0E4D5C]" },
            { label: "En attente", value: stats.pending, accent: "text-amber-700" },
            { label: "Confirmées", value: stats.confirmed, accent: "text-emerald-700" },
            { label: "Demandes Privatisation", value: stats.inquiries, accent: "text-[#C88A4B]" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#0E4D5C]/10 bg-white p-5 shadow-xs"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-[#0F172A]/55">
                {kpi.label}
              </p>
              <p className={`font-editorial mt-2 text-4xl font-bold ${kpi.accent}`}>
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {toast && (
          <div className="mt-5 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            {toast}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full border border-[#0E4D5C]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                tab === "bookings"
                  ? "bg-[#0E4D5C] text-[#FAF9F6]"
                  : "text-[#0F172A]/70 hover:text-[#0E4D5C]"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              Réservations ({stats.total})
            </button>
            <button
              type="button"
              onClick={() => setTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                tab === "inquiries"
                  ? "bg-[#0E4D5C] text-[#FAF9F6]"
                  : "text-[#0F172A]/70 hover:text-[#0E4D5C]"
              }`}
            >
              <Inbox className="h-3.5 w-3.5" />
              Privatisations ({stats.inquiries})
            </button>
          </div>

          {tab === "bookings" && (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0F172A]/45" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Code, client, téléphone..."
                  className="rounded-full border border-[#0E4D5C]/20 bg-white py-2 pl-9 pr-4 text-xs text-[#0F172A] focus:border-[#0E4D5C] focus:outline-none"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-full border border-[#0E4D5C]/20 bg-white px-4 py-2 text-xs font-medium text-[#0F172A] focus:border-[#0E4D5C] focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                {ALLOWED_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {tab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-3xl border border-[#0E4D5C]/10 bg-white p-12 text-center text-sm text-[#0F172A]/60">
                Aucune réservation ne correspond à vos critères.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const statusInfo =
                  ALLOWED_STATUSES.find((s) => s.value === rec.status) ??
                  ALLOWED_STATUSES[0];
                const isUpdating = updatingCode === rec.reference_code;
                return (
                  <div
                    key={rec.reference_code}
                    className="rounded-2xl border border-[#0E4D5C]/12 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-[#0E4D5C]">
                            {rec.reference_code}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusInfo.badge}`}
                          >
                            {statusInfo.label}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold text-[#0F172A]">
                          {rec.customer_name || "Client"} ·{" "}
                          <span className="font-normal text-[#0F172A]/70">
                            {rec.customer_phone || "—"}
                          </span>
                        </h3>
                        <p className="mt-1 text-sm text-[#0F172A]/75">
                          {rec.summary || "Réservation piscine & table"}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="flex items-center justify-end gap-1.5 text-xs font-medium text-[#0F172A]/70">
                          <Clock className="h-3.5 w-3.5 text-[#C88A4B]" />
                          {rec.scheduled_date || "—"}{" "}
                          {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                        </p>
                        {typeof rec.total_xaf === "number" && (
                          <p className="mt-1 text-base font-bold text-[#0E4D5C]">
                            {formatXaf(rec.total_xaf)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0E4D5C]/8 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {ALLOWED_STATUSES.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={isUpdating || rec.status === opt.value}
                            onClick={() =>
                              handleStatusChange(rec.reference_code, opt.value)
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                              rec.status === opt.value
                                ? "border-[#0E4D5C] bg-[#0E4D5C] text-[#FAF9F6]"
                                : "border-[#0E4D5C]/20 bg-[#FAF9F6] text-[#0F172A]/80 hover:border-[#0E4D5C]"
                            } disabled:opacity-60`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {rec.customer_phone && (
                        <a
                          href={buildWhatsAppLink(
                            `Bonjour ${rec.customer_name || ""}, nous revenons vers vous concernant votre réservation ${rec.reference_code} chez ${BUSINESS_NAME}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E4D5C] hover:underline"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {dashboard.inquiries.length === 0 ? (
              <div className="rounded-3xl border border-[#0E4D5C]/10 bg-white p-12 text-center text-sm text-[#0F172A]/60">
                Aucune demande de privatisation enregistrée pour le moment.
              </div>
            ) : (
              dashboard.inquiries.map((inq, idx) => (
                <div
                  key={inq.id || idx}
                  className="rounded-2xl border border-[#0E4D5C]/12 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {inq.customer_name || "Contact"}
                      </h3>
                      <p className="text-xs text-[#0F172A]/65">
                        {inq.customer_phone || "—"}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                    </div>
                    {inq.created_at && (
                      <span className="text-xs text-[#0F172A]/50">
                        {new Date(inq.created_at).toLocaleDateString("fr-FR")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 rounded-xl bg-[#FAF9F6] p-4 text-sm leading-relaxed text-[#0F172A]/85">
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
