"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_NAME, formatXaf } from "@/lib/catalog";

interface DashboardRecord {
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

interface DashboardInquiry {
  id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: DashboardRecord[];
  inquiries?: DashboardInquiry[];
}

const STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Honorée" },
  { value: "cancelled", label: "Annulée" },
] as const;

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-emerald-100 text-emerald-900 border-emerald-300",
  completed: "bg-[#171513] text-[#FAF7F2] border-[#171513]",
  cancelled: "bg-red-100 text-red-900 border-red-300",
};

export function AdminPortal() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [updatingCode, setUpdatingCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  async function fetchDashboard(targetPin: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Code PIN invalide.");
        return;
      }

      const raw = json.data ?? {};
      const records: DashboardRecord[] = Array.isArray(raw.records)
        ? raw.records
        : Array.isArray(raw.bookings)
          ? raw.bookings
          : [];
      const inquiries: DashboardInquiry[] = Array.isArray(raw.inquiries)
        ? raw.inquiries
        : [];

      setDashboard({ records, inquiries });
      setActivePin(targetPin);
    } catch {
      setError("Erreur réseau lors de la connexion au portail.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!pin.trim()) return;
    void fetchDashboard(pin.trim());
  }

  async function handleStatusChange(referenceCode: string, nextStatus: string) {
    if (!activePin) return;
    setUpdatingCode(referenceCode);
    setError(null);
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
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible de mettre à jour le statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          records: (prev.records ?? []).map((rec) =>
            rec.reference_code === referenceCode
              ? { ...rec, status: nextStatus }
              : rec
          ),
        };
      });
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingCode(null);
    }
  }

  const records = dashboard?.records ?? [];
  const inquiries = dashboard?.inquiries ?? [];
  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171513]">
      <header className="border-b border-[#171513]/10 bg-[#171513] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <p className="font-editorial text-2xl font-bold tracking-[0.14em]">
              KAJAZOMA · STAFF
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8924A]">
              {BUSINESS_NAME}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {activePin && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchDashboard(activePin)}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] hover:border-[#B8924A] cursor-pointer"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Actualiser
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePin(null);
                    setDashboard(null);
                    setPin("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C2592E] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] hover:bg-[#9E431E] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Déconnexion
                </button>
              </>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#171513]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        {!activePin ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#171513]/12 bg-white p-8 shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C2592E]/12 text-[#C2592E]">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-center font-editorial text-3xl font-semibold text-[#171513]">
              Portail Direction &amp; Accueil
            </h1>
            <p className="mt-2 text-center text-sm text-[#5F5850]">
              Saisissez le code PIN de l&apos;équipe Kajazoma pour gérer les
              réservations de tables, visites privées et demandes de
              vernissages.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="staff-pin"
                  className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F5850]"
                >
                  Code PIN Staff
                </label>
                <input
                  id="staff-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="mt-1.5 w-full rounded-xl border border-[#171513]/20 bg-[#FAF7F2] px-4 py-3.5 text-center text-lg font-semibold tracking-[0.35em] text-[#171513] outline-none focus:border-[#C2592E] focus:bg-white"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171513] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#C2592E] disabled:opacity-60 cursor-pointer"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Accéder au Tableau de Bord
              </button>

              <p className="text-center text-xs text-[#5F5850]">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin("2370")}
                  className="font-semibold text-[#C2592E] underline cursor-pointer"
                >
                  2370
                </button>
              </p>
            </form>
          </div>
        ) : (
          <div className="space-y-10">
            {error && (
              <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#171513]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5F5850]">
                  Total Réservations
                </p>
                <p className="mt-2 font-editorial text-4xl font-bold text-[#171513]">
                  {records.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#171513]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2592E]">
                  En Attente
                </p>
                <p className="mt-2 font-editorial text-4xl font-bold text-[#C2592E]">
                  {pendingCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#171513]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                  Confirmées
                </p>
                <p className="mt-2 font-editorial text-4xl font-bold text-emerald-800">
                  {confirmedCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#171513]/10 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8924A]">
                  Demandes Privées
                </p>
                <p className="mt-2 font-editorial text-4xl font-bold text-[#171513]">
                  {inquiries.length}
                </p>
              </div>
            </div>

            {/* Reservations Table */}
            <section className="rounded-2xl border border-[#171513]/12 bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#171513]/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#C2592E]" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#171513]">
                    Réservations Tables &amp; Galerie
                  </h2>
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#5F5850]">
                  {records.length} dossiers
                </span>
              </div>

              {records.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5F5850]">
                  Aucune réservation enregistrée pour le moment.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#171513]/8">
                  {records.map((rec) => {
                    const badge =
                      STATUS_BADGE[rec.status] ??
                      "bg-stone-100 text-stone-800 border-stone-300";
                    const isUpdating = updatingCode === rec.reference_code;

                    return (
                      <div
                        key={rec.reference_code}
                        className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-editorial text-2xl font-bold text-[#171513]">
                              {rec.reference_code}
                            </span>
                            <span
                              className={`rounded-full border px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badge}`}
                            >
                              {STATUS_OPTIONS.find(
                                (s) => s.value === rec.status
                              )?.label ?? rec.status}
                            </span>
                            {typeof rec.total_xaf === "number" &&
                              rec.total_xaf > 0 && (
                                <span className="text-xs font-semibold text-[#C2592E]">
                                  {formatXaf(rec.total_xaf)}
                                </span>
                              )}
                          </div>

                          <p className="text-sm font-semibold text-[#171513]">
                            {rec.customer_name || "Client"} ·{" "}
                            <span className="font-normal text-[#5F5850]">
                              {rec.customer_phone || "—"}
                            </span>
                          </p>

                          {rec.summary && (
                            <p className="text-sm text-[#5F5850]">
                              {rec.summary}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5F5850]">
                            {rec.scheduled_date && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5 text-[#B8924A]" />
                                {rec.scheduled_date}
                              </span>
                            )}
                            {rec.scheduled_time && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-[#B8924A]" />
                                {rec.scheduled_time}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {STATUS_OPTIONS.map((opt) => {
                            const active = rec.status === opt.value;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                disabled={active || isUpdating}
                                onClick={() =>
                                  void handleStatusChange(
                                    rec.reference_code,
                                    opt.value
                                  )
                                }
                                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#171513] text-[#FAF7F2]"
                                    : "border border-[#171513]/15 bg-[#FAF7F2] text-[#171513] hover:border-[#C2592E] hover:text-[#C2592E]"
                                } disabled:opacity-50`}
                              >
                                {active && (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#B8924A]" />
                                )}
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Private Inquiries Section */}
            <section className="rounded-2xl border border-[#171513]/12 bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#171513]/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-5 w-5 text-[#B8924A]" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#171513]">
                    Demandes Vernissages, Acquisitions &amp; Privatisations
                  </h2>
                </div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#5F5850]">
                  {inquiries.length} messages
                </span>
              </div>

              {inquiries.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5F5850]">
                  Aucune demande privée enregistrée pour le moment.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#171513]/8">
                  {inquiries.map((inq, idx) => (
                    <div key={inq.id ?? idx} className="py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-[#171513]">
                          {inq.customer_name || "Contact"}{" "}
                          <span className="font-normal text-[#5F5850]">
                            · {inq.customer_phone || "—"}
                            {inq.customer_email
                              ? ` · ${inq.customer_email}`
                              : ""}
                          </span>
                        </p>
                        {inq.created_at && (
                          <span className="text-xs text-[#5F5850]">
                            {new Date(inq.created_at).toLocaleDateString(
                              "fr-FR"
                            )}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#5F5850]">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
