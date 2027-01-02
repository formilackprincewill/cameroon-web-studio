"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  KeyRound,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import {
  formatFrenchDate,
  formatXaf,
  getBookingStatusMeta,
  getInquiryStatusMeta,
  HOTEL_INFO,
} from "@/lib/hotel-data";
import type {
  AdminDashboardResponse,
  BusinessInquiry,
  StudioRecord,
} from "@/lib/types";

const BOOKING_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Séjour terminé" },
  { value: "cancelled", label: "Annulée" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "replied", label: "Répondue" },
  { value: "archived", label: "Archivée" },
] as const;

export function AdminPortal() {
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });
      const data: AdminDashboardResponse = await res.json();
      if (!res.ok || !data.authorized) {
        setErrorMsg(data.error || "Code PIN staff incorrect.");
        if (!activePin) {
          setDashboard(null);
        }
        return;
      }
      setActivePin(pinToUse);
      setDashboard(data);
    } catch {
      setErrorMsg("Impossible de joindre le serveur d'administration.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordType: "booking" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setToast(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: activePin,
          record_type: recordType,
          id,
          status: newStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Échec de la mise à jour du statut.");
        return;
      }

      setDashboard((prev) => {
        if (!prev) return prev;
        if (recordType === "booking") {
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
      setToast("Statut mis à jour avec succès.");
      setTimeout(() => setToast(null), 2600);
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  function handleLogout() {
    setActivePin(null);
    setDashboard(null);
    setPin("");
    setErrorMsg(null);
    setToast(null);
  }

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-pine px-4 py-16 text-cream">
        <div className="w-full max-w-md rounded-sm border border-gold/35 bg-cream p-8 text-ink shadow-2xl">
          <div className="flex items-center justify-between border-b border-cocoa/12 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-pine font-editorial text-xl font-semibold text-gold">
                BH
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-pine">
                  Portail Staff
                </p>
                <p className="text-[11px] tracking-[0.18em] text-cocoa uppercase">
                  {HOTEL_INFO.name}
                </p>
              </div>
            </div>
            <ShieldCheck className="h-5 w-5 text-gold" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-ink/75">
            Accès réservé à la réception et à la direction de Bengo Hotel.
            Saisissez votre code PIN pour gérer les réservations et demandes de
            séminaires.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin_pin"
                className="block text-xs font-semibold tracking-[0.16em] text-cocoa uppercase"
              >
                Code PIN Staff
              </label>
              <div className="relative mt-2">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold" />
                <input
                  id="admin_pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  className="w-full rounded-sm border border-cocoa/25 bg-white py-3 pr-4 pl-10 font-mono text-base tracking-[0.3em] text-pine focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-sm border border-rose-800/30 bg-rose-950/5 px-3.5 py-2.5 text-xs text-rose-900">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-sm bg-pine px-5 py-3.5 text-xs font-semibold tracking-[0.18em] text-gold-light uppercase transition hover:bg-pine-light disabled:opacity-60"
            >
              {loading ? "Vérification..." : "Ouvrir le Tableau de Bord"}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-between border-t border-cocoa/12 pt-4 text-xs">
            <button
              type="button"
              onClick={() => {
                setPin(HOTEL_INFO.demoAdminPin);
                void fetchDashboard(HOTEL_INFO.demoAdminPin);
              }}
              className="font-medium text-cocoa underline underline-offset-4 hover:text-pine"
            >
              Accès Démo (PIN {HOTEL_INFO.demoAdminPin})
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-medium text-pine hover:text-cocoa"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const records: StudioRecord[] = dashboard.records ?? [];
  const inquiries: BusinessInquiry[] = dashboard.inquiries ?? [];

  const filteredRecords =
    statusFilter === "all"
      ? records
      : records.filter((r) => r.status === statusFilter);

  const pendingCount = records.filter((r) => r.status === "pending").length;
  const confirmedCount = records.filter((r) => r.status === "confirmed").length;
  const totalRevenue = records
    .filter((r) => r.status !== "cancelled")
    .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Top Bar */}
      <header className="border-b border-gold/25 bg-pine text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-pine-light font-editorial text-xl font-semibold text-gold">
              BH
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold text-cream">
                Portail Staff — {HOTEL_INFO.shortName}
              </h1>
              <p className="text-[11px] tracking-[0.18em] text-gold-light uppercase">
                Carrefour Elat, Ebolowa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold/35 px-3.5 py-2 text-xs font-medium text-cream transition hover:border-gold hover:text-gold"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="rounded-sm border border-gold/25 px-3.5 py-2 text-xs font-medium text-cream/85 transition hover:border-gold hover:text-gold"
            >
              Site Public
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3.5 py-2 text-xs font-semibold text-pine transition hover:bg-gold-light"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Notifications */}
        {toast && (
          <div className="mb-6 rounded-sm border border-emerald-800/30 bg-emerald-950/10 px-4 py-3 text-sm font-medium text-emerald-950">
            {toast}
          </div>
        )}
        {errorMsg && (
          <div className="mb-6 rounded-sm border border-rose-800/30 bg-rose-950/10 px-4 py-3 text-sm text-rose-900">
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-cocoa/12 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-cocoa uppercase">
              <span>Réservations</span>
              <CalendarDays className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-bold text-pine">
              {records.length}
            </p>
            <p className="mt-1 text-xs text-ink/65">
              {pendingCount} en attente • {confirmedCount} confirmée
              {confirmedCount > 1 ? "s" : ""}
            </p>
          </div>

          <div className="rounded-sm border border-cocoa/12 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-cocoa uppercase">
              <span>Volume Estimé</span>
              <Wallet className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-editorial text-3xl font-bold text-pine">
              {formatXaf(totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-ink/65">Hors dossiers annulés</p>
          </div>

          <div className="rounded-sm border border-cocoa/12 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-cocoa uppercase">
              <span>Demandes &amp; Séminaires</span>
              <Mail className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-editorial text-4xl font-bold text-pine">
              {inquiries.length}
            </p>
            <p className="mt-1 text-xs text-ink/65">
              {newInquiriesCount} nouvelle{newInquiriesCount > 1 ? "s" : ""} à
              traiter
            </p>
          </div>

          <div className="rounded-sm border border-gold/35 bg-pine p-5 text-cream shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-gold-light uppercase">
              <span>Réception 24h/24</span>
              <Users className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-editorial text-2xl font-semibold text-cream">
              {HOTEL_INFO.phonePrimary}
            </p>
            <p className="mt-1 text-xs text-cream/70">
              {HOTEL_INFO.phoneSecondary}
            </p>
          </div>
        </div>

        {/* Tabs & Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-cocoa/15 pb-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                activeTab === "bookings"
                  ? "bg-pine text-gold-light"
                  : "border border-cocoa/20 bg-white text-pine hover:border-gold"
              }`}
            >
              Réservations ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                activeTab === "inquiries"
                  ? "bg-pine text-gold-light"
                  : "border border-cocoa/20 bg-white text-pine hover:border-gold"
              }`}
            >
              Séminaires &amp; Demandes ({inquiries.length})
            </button>
          </div>

          {activeTab === "bookings" && (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-medium text-cocoa">Filtrer :</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-sm border border-cocoa/20 bg-white px-3 py-1.5 text-xs text-pine focus:border-gold focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                {BOOKING_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Bookings List */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-sm border border-cocoa/12 bg-white p-10 text-center text-sm text-ink/65">
                Aucune réservation dans cette catégorie pour le moment.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const badge = getBookingStatusMeta(rec.status);
                const recId = rec.id ?? rec.booking_code;
                return (
                  <div
                    key={recId}
                    className="rounded-sm border border-cocoa/12 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-pine">
                            {rec.booking_code}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.classes}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-pine">
                          {rec.customer_name}
                        </h3>
                        <p className="text-xs text-ink/70">
                          {rec.customer_phone}
                          {rec.customer_email ? ` • ${rec.customer_email}` : ""}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="font-editorial text-2xl font-bold text-pine">
                          {formatXaf(rec.total_xaf)}
                        </p>
                        <p className="text-xs text-cocoa/80">
                          {rec.selection_title}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-cocoa/10 pt-4 text-xs text-ink/75">
                      <div className="flex flex-wrap gap-x-5 gap-y-1">
                        <span>
                          Arrivée :{" "}
                          <strong className="text-pine">
                            {formatFrenchDate(rec.scheduled_date)}
                          </strong>
                        </span>
                        {rec.end_date && (
                          <span>
                            Départ :{" "}
                            <strong className="text-pine">
                              {formatFrenchDate(rec.end_date)}
                            </strong>
                          </span>
                        )}
                        <span>
                          Occupants :{" "}
                          <strong className="text-pine">
                            {rec.quantity_or_guests}
                          </strong>
                        </span>
                      </div>

                      {rec.id && (
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor={`status-${rec.id}`}
                            className="font-medium text-cocoa"
                          >
                            Statut :
                          </label>
                          <select
                            id={`status-${rec.id}`}
                            value={rec.status}
                            disabled={updatingId === rec.id}
                            onChange={(e) =>
                              void handleStatusUpdate(
                                "booking",
                                rec.id as string,
                                e.target.value
                              )
                            }
                            className="rounded-sm border border-cocoa/25 bg-cream px-2.5 py-1.5 text-xs font-medium text-pine focus:border-gold focus:outline-none disabled:opacity-50"
                          >
                            {BOOKING_STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    {rec.notes && (
                      <p className="mt-3 rounded-sm bg-cream px-3 py-2 text-xs text-ink/80">
                        <strong className="text-cocoa">Note client :</strong>{" "}
                        {rec.notes}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          /* Inquiries List */
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-sm border border-cocoa/12 bg-white p-10 text-center text-sm text-ink/65">
                Aucune demande de séminaire ou long séjour pour le moment.
              </div>
            ) : (
              inquiries.map((inq, index) => {
                const badge = getInquiryStatusMeta(inq.status);
                const inqId = inq.id ?? `inq-${index}`;
                return (
                  <div
                    key={inqId}
                    className="rounded-sm border border-cocoa/12 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-xs font-semibold tracking-wider text-cocoa uppercase">
                            {inq.subject}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.classes}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <h3 className="mt-1 font-editorial text-2xl font-semibold text-pine">
                          {inq.sender_name}
                        </h3>
                        <p className="text-xs text-ink/70">
                          {inq.sender_phone}
                          {inq.sender_email ? ` • ${inq.sender_email}` : ""}
                        </p>
                      </div>

                      {inq.id && (
                        <select
                          aria-label="Statut de la demande"
                          value={inq.status}
                          disabled={updatingId === inq.id}
                          onChange={(e) =>
                            void handleStatusUpdate(
                              "inquiry",
                              inq.id as string,
                              e.target.value
                            )
                          }
                          className="rounded-sm border border-cocoa/25 bg-cream px-2.5 py-1.5 text-xs font-medium text-pine focus:border-gold focus:outline-none disabled:opacity-50"
                        >
                          {INQUIRY_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <p className="mt-3 whitespace-pre-line rounded-sm bg-cream px-3.5 py-3 text-sm leading-relaxed text-ink/85">
                      {inq.message}
                    </p>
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
