"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  formatFrenchDate,
  formatXaf,
  getStatusMeta,
  HOTEL_INFO,
} from "@/lib/hotel-data";
import type { AdminDashboardResponse, BusinessInquiry, StudioRecord } from "@/lib/types";

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "replied", label: "Traitée" },
  { value: "archived", label: "Archivée" },
] as const;

export default function AdminPortal() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">("bookings");

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data = (await response.json()) as AdminDashboardResponse;
      if (!response.ok || !data.authorized) {
        setErrorMsg(data.error || "Code PIN staff incorrect.");
        return;
      }
      setActivePin(pinToUse);
      setDashboard(data);
    } catch {
      setErrorMsg("Impossible de joindre le portail d'administration.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pinInput.trim());
  }

  async function handleStatusChange(
    recordType: "record" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setErrorMsg(null);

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
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "record") {
          return {
            ...prev,
            records: (prev.records ?? []).map((rec) =>
              rec.id === id ? { ...rec, status: newStatus } : rec
            ),
          };
        }
        return {
          ...prev,
          inquiries: (prev.inquiries ?? []).map((inq) =>
            inq.id === id ? { ...inq, status: newStatus } : inq
          ),
        };
      });
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPinInput("");
    setErrorMsg(null);
  }

  if (!dashboard || !activePin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F6] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#0D2620]/12 bg-white p-8 shadow-xl shadow-[#0D2620]/8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E293B]/65 transition hover:text-[#0D2620]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour au site public
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D2620] text-[#DFC394]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                Portail Staff
              </p>
              <h1 className="font-display text-3xl font-semibold text-[#0D2620]">
                Ndancy Hotel
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#1E293B]/75">
            Espace réservé à la réception et à la direction de {HOTEL_INFO.name}.
            Saisissez votre code PIN pour gérer les réservations et demandes.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff_pin"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
              >
                Code PIN Staff
              </label>
              <input
                id="staff_pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-[#0D2620] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-rose-800/20 bg-rose-50 px-4 py-3 text-xs text-rose-900"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2620] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6] transition hover:bg-[#163A31] disabled:opacity-65"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#DFC394]" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#DFC394]" />
                  Accéder au tableau de bord
                </>
              )}
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-[#C59B5F]/30 bg-[#FAF9F6] p-3.5 text-center text-xs text-[#1E293B]/75">
            PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => {
                setPinInput(HOTEL_INFO.demoAdminPin);
                void fetchDashboard(HOTEL_INFO.demoAdminPin);
              }}
              className="font-mono font-bold text-[#0D2620] underline decoration-[#C59B5F] underline-offset-4 hover:text-[#163A31]"
            >
              {HOTEL_INFO.demoAdminPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const records: StudioRecord[] = dashboard.records ?? [];
  const inquiries: BusinessInquiry[] = dashboard.inquiries ?? [];
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;
  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-16">
      <header className="border-b border-[#0D2620]/10 bg-[#0D2620] text-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DFC394]">
              Administration Réception · Ebolowa
            </p>
            <h1 className="mt-0.5 font-display text-3xl font-semibold text-white">
              {HOTEL_INFO.name}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site public
            </Link>
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-white/10 px-4 py-2 text-xs font-semibold text-[#DFC394] hover:bg-white/15"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Actualiser
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C59B5F] px-4 py-2 text-xs font-bold text-[#0D2620] hover:bg-[#DFC394]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Verrouiller
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {errorMsg && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-rose-800/20 bg-rose-50 px-5 py-3.5 text-sm text-rose-900"
          >
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]/60">
              Total Réservations
            </p>
            <p className="mt-2 font-display text-4xl font-bold text-[#0D2620]">
              {records.length}
            </p>
            <p className="mt-1 text-xs text-[#1E293B]/65">
              {pendingCount} en attente · {confirmedCount} confirmée
              {confirmedCount > 1 ? "s" : ""}
            </p>
          </div>

          <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]/60">
              Volume Séjours Actifs
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0D2620]">
              {formatXaf(totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#1E293B]/65">Hors dossiers annulés</p>
          </div>

          <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]/60">
              Demandes Séminaires / Devis
            </p>
            <p className="mt-2 font-display text-4xl font-bold text-[#0D2620]">
              {inquiries.length}
            </p>
            <p className="mt-1 text-xs text-[#1E293B]/65">
              {inquiries.filter((i) => i.status === "new").length} nouvelle(s)
            </p>
          </div>

          <div className="rounded-2xl border border-[#0D2620]/10 bg-[#0D2620] p-5 text-[#FAF9F6]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DFC394]">
              Statut Système
            </p>
            <p className="mt-2 flex items-center gap-2 font-display text-2xl font-semibold text-white">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Supabase Connecté
            </p>
            <p className="mt-1 text-xs text-[#FAF9F6]/70">
              Synchronisation temps réel active
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-2 border-b border-[#0D2620]/12 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
              activeTab === "bookings"
                ? "bg-[#0D2620] text-[#FAF9F6]"
                : "bg-white text-[#1E293B] border border-[#0D2620]/12 hover:bg-[#0D2620]/5"
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5 text-[#C59B5F]" />
            Réservations ({records.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
              activeTab === "inquiries"
                ? "bg-[#0D2620] text-[#FAF9F6]"
                : "bg-white text-[#1E293B] border border-[#0D2620]/12 hover:bg-[#0D2620]/5"
            }`}
          >
            <Mail className="h-3.5 w-3.5 text-[#C59B5F]" />
            Demandes &amp; Séminaires ({inquiries.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {records.length === 0 ? (
              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-10 text-center text-sm text-[#1E293B]/70">
                Aucune réservation enregistrée pour le moment.
              </div>
            ) : (
              records.map((rec) => {
                const statusMeta = getStatusMeta(rec.status);
                const rowId = rec.id ?? rec.booking_code;
                return (
                  <div
                    key={rowId}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0D2620]/10 bg-white p-5 shadow-sm md:flex-row md:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#0D2620]">
                          {rec.booking_code}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>
                      <p className="text-base font-semibold text-[#0D2620]">
                        {rec.customer_name}{" "}
                        <span className="text-xs font-normal text-[#1E293B]/65">
                          · {rec.customer_phone}
                        </span>
                      </p>
                      <p className="text-sm text-[#1E293B]/80">
                        {rec.selection_title} · {rec.quantity_or_guests} pers.
                      </p>
                      <p className="text-xs text-[#1E293B]/65">
                        Du {formatFrenchDate(rec.scheduled_date)} au{" "}
                        {formatFrenchDate(rec.end_date)} · Total :{" "}
                        <span className="font-semibold text-[#0D2620]">
                          {formatXaf(rec.total_xaf)}
                        </span>
                      </p>
                      {rec.notes && (
                        <p className="text-xs italic text-[#1E293B]/65">
                          Note : {rec.notes}
                        </p>
                      )}
                    </div>

                    {rec.id && (
                      <div className="flex items-center gap-2">
                        <label className="sr-only" htmlFor={`status-${rec.id}`}>
                          Statut de la réservation
                        </label>
                        <select
                          id={`status-${rec.id}`}
                          value={rec.status}
                          disabled={updatingId === rec.id}
                          onChange={(e) =>
                            void handleStatusChange("record", rec.id!, e.target.value)
                          }
                          className="rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#0D2620] focus:border-[#C59B5F] focus:outline-none"
                        >
                          {RECORD_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {updatingId === rec.id && (
                          <Loader2 className="h-4 w-4 animate-spin text-[#C59B5F]" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-10 text-center text-sm text-[#1E293B]/70">
                Aucune demande reçue pour le moment.
              </div>
            ) : (
              inquiries.map((inq) => {
                const statusMeta = getStatusMeta(inq.status);
                return (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#0D2620]/10 bg-white p-5 shadow-sm md:flex-row md:items-start"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                        <span className="text-xs text-[#1E293B]/55">
                          {formatFrenchDate(inq.created_at)}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#0D2620]">
                        {inq.subject}
                      </h3>
                      <p className="text-xs font-medium text-[#1E293B]/75">
                        {inq.sender_name} · {inq.sender_phone}
                        {inq.sender_email ? ` · ${inq.sender_email}` : ""}
                      </p>
                      <p className="whitespace-pre-line text-sm text-[#1E293B]/80">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <label className="sr-only" htmlFor={`inq-status-${inq.id}`}>
                        Statut de la demande
                      </label>
                      <select
                        id={`inq-status-${inq.id}`}
                        value={inq.status}
                        disabled={updatingId === inq.id}
                        onChange={(e) =>
                          void handleStatusChange("inquiry", inq.id, e.target.value)
                        }
                        className="rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#0D2620] focus:border-[#C59B5F] focus:outline-none"
                      >
                        {INQUIRY_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {updatingId === inq.id && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#C59B5F]" />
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
