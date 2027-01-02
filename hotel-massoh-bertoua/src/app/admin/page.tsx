"use client";

import { useMemo, useState } from "react";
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
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingUp,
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
  BookingStatus,
  BusinessInquiry,
  InquiryStatus,
  StudioRecord,
} from "@/lib/types";

const BOOKING_STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "completed", label: "Séjour terminé" },
  { value: "cancelled", label: "Annulée" },
];

const INQUIRY_STATUS_OPTIONS: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "Nouvelle" },
  { value: "replied", label: "Répondue" },
  { value: "archived", label: "Archivée" },
];

export default function AdminPortalPage() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(
    null
  );

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const loadDashboard = async (pinToUse: string) => {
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
        if (!activePin) {
          setDashboard(null);
        }
        return;
      }

      setActivePin(pinToUse);
      setDashboard(data);
    } catch {
      setErrorMsg("Impossible de joindre le portail de gestion.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void loadDashboard(pinInput.trim());
  };

  const handleLogout = () => {
    setActivePin(null);
    setDashboard(null);
    setPinInput("");
    setErrorMsg(null);
  };

  const handleStatusUpdate = async (
    recordType: "record" | "inquiry",
    id: string,
    newStatus: BookingStatus | InquiryStatus
  ) => {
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
            records: (prev.records ?? []).map((item) =>
              item.id === id ? { ...item, status: newStatus } : item
            ),
          };
        }
        return {
          ...prev,
          inquiries: (prev.inquiries ?? []).map((item) =>
            item.id === id ? { ...item, status: newStatus } : item
          ),
        };
      });

      setToastMsg("Statut mis à jour avec succès.");
      setTimeout(() => setToastMsg(null), 3000);
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  };

  const records: StudioRecord[] = dashboard?.records ?? [];
  const inquiries: BusinessInquiry[] = dashboard?.inquiries ?? [];

  const computedStats = useMemo(() => {
    const totalRecords = records.length;
    const pendingRecords = records.filter((r) => r.status === "pending").length;
    const confirmedRecords = records.filter(
      (r) => r.status === "confirmed" || r.status === "completed"
    ).length;
    const totalRevenue = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);
    const newInquiries = inquiries.filter((i) => i.status === "new").length;
    return {
      totalRecords,
      pendingRecords,
      confirmedRecords,
      totalRevenue,
      totalInquiries: inquiries.length,
      newInquiries,
    };
  }, [records, inquiries]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.booking_code.toLowerCase().includes(q) ||
        r.customer_name.toLowerCase().includes(q) ||
        r.customer_phone.toLowerCase().includes(q) ||
        r.selection_title.toLowerCase().includes(q)
    );
  }, [records, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter(
      (i) =>
        i.sender_name.toLowerCase().includes(q) ||
        i.sender_phone.toLowerCase().includes(q) ||
        i.subject.toLowerCase().includes(q) ||
        i.message.toLowerCase().includes(q)
    );
  }, [inquiries, searchQuery]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#132238] px-4 py-12 text-[#FAF8F4]">
        <div className="w-full max-w-md rounded-3xl border border-[#C59B5F]/35 bg-[#FAF8F4] p-8 text-[#132238] shadow-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132238]/65 transition-colors hover:text-[#1E4631]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour au site Hotel Massoh
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#132238] text-[#C59B5F]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1E4631]">
                Accès Réception &amp; Direction
              </p>
              <h1 className="font-editorial text-3xl font-semibold text-[#132238]">
                Portail Staff
              </h1>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#132238]/70">
            Connectez-vous avec le code PIN staff d&apos;
            <strong>{HOTEL_INFO.name}</strong> pour gérer les réservations et
            demandes de missions.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#132238]/70"
              >
                Code PIN Staff
              </label>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                required
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3.5 text-center font-mono text-xl tracking-[0.4em] text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
              />
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#132238] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] shadow-md transition-all hover:bg-[#1E4631] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
                  Ouvrir le tableau de bord
                </>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-[#C59B5F]/35 bg-[#C59B5F]/10 p-3.5 text-center text-xs text-[#8A6530]">
            Code PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => setPinInput(HOTEL_INFO.demoAdminPin)}
              className="font-mono font-bold underline underline-offset-2"
            >
              {HOTEL_INFO.demoAdminPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#132238]">
      {/* Header Admin */}
      <header className="sticky top-0 z-30 border-b border-[#132238]/10 bg-[#132238] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/60 bg-white/5">
              <span className="font-editorial text-lg font-semibold text-[#C59B5F]">
                HM
              </span>
            </div>
            <div>
              <h1 className="font-editorial text-2xl font-semibold leading-none">
                {HOTEL_INFO.name}
              </h1>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                Portail Staff · Réception &amp; Direction
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-white/10"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#C59B5F] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors hover:bg-white/10"
            >
              Voir le site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C59B5F] px-4 py-2 text-xs font-bold text-[#132238] transition-colors hover:bg-[#FAF8F4]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toastMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-2xl border border-[#1E4631]/25 bg-[#1E4631]/10 px-4 py-3 text-sm font-medium text-[#1E4631]">
            <CheckCircle2 className="h-4 w-4" />
            <span>{toastMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#132238]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/60">
              <span>Réservations</span>
              <Calendar className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-bold text-[#132238]">
              {computedStats.totalRecords}
            </p>
            <p className="mt-1 text-xs text-[#132238]/65">
              {computedStats.pendingRecords} en attente ·{" "}
              {computedStats.confirmedRecords} confirmées/terminées
            </p>
          </div>

          <div className="rounded-2xl border border-[#132238]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/60">
              <span>Volume Estimé</span>
              <TrendingUp className="h-4 w-4 text-[#1E4631]" />
            </div>
            <p className="font-editorial mt-2 text-3xl font-bold text-[#1E4631]">
              {formatXaf(computedStats.totalRevenue)}
            </p>
            <p className="mt-1 text-xs text-[#132238]/65">
              Hors dossiers annulés
            </p>
          </div>

          <div className="rounded-2xl border border-[#132238]/10 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/60">
              <span>Missions &amp; Séminaires</span>
              <ClipboardList className="h-4 w-4 text-[#C59B5F]" />
            </div>
            <p className="font-editorial mt-2 text-4xl font-bold text-[#132238]">
              {computedStats.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-[#8A6530]">
              {computedStats.newInquiries} nouvelle
              {computedStats.newInquiries > 1 ? "s" : ""} à traiter
            </p>
          </div>

          <div className="rounded-2xl border border-[#132238]/10 bg-[#132238] p-5 text-[#FAF8F4] shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B5F]">
              Réception Nkolbikon
            </p>
            <p className="mt-2 text-sm font-semibold">
              {HOTEL_INFO.phonePrimary}
            </p>
            <p className="text-xs text-[#FAF8F4]/70">
              {HOTEL_INFO.phoneSecondary}
            </p>
            <p className="mt-2 text-[11px] text-[#C59B5F]">
              {HOTEL_INFO.hours}
            </p>
          </div>
        </div>

        {/* Onglets + Recherche */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-full border border-[#132238]/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                activeTab === "bookings"
                  ? "bg-[#132238] text-[#FAF8F4]"
                  : "text-[#132238]/70 hover:text-[#132238]"
              }`}
            >
              Réservations ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                activeTab === "inquiries"
                  ? "bg-[#132238] text-[#FAF8F4]"
                  : "text-[#132238]/70 hover:text-[#132238]"
              }`}
            >
              Demandes Missions ({inquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#C59B5F]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par code, nom, tél..."
              className="w-full rounded-full border border-[#132238]/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#132238] focus:border-[#C59B5F] focus:outline-none"
            />
          </div>
        </div>

        {/* Liste des Réservations */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-[#132238]/10 bg-white p-10 text-center text-sm text-[#132238]/65">
                Aucune réservation ne correspond à votre recherche.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const statusMeta = getBookingStatusMeta(rec.status);
                const recId = rec.id ?? rec.booking_code;
                return (
                  <div
                    key={recId}
                    className="rounded-2xl border border-[#132238]/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold tracking-wider text-[#132238]">
                            {rec.booking_code}
                          </span>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                          >
                            {statusMeta.label}
                          </span>
                          <span className="text-xs text-[#132238]/55">
                            {formatFrenchDate(rec.scheduled_date)} →{" "}
                            {formatFrenchDate(rec.end_date)}
                          </span>
                        </div>
                        <p className="text-base font-semibold text-[#132238]">
                          {rec.customer_name}{" "}
                          <span className="font-normal text-[#132238]/65">
                            · {rec.selection_title} ({rec.quantity_or_guests}{" "}
                            pers.)
                          </span>
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#132238]/70">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                            {rec.customer_phone}
                          </span>
                          {rec.customer_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-[#C59B5F]" />
                              {rec.customer_email}
                            </span>
                          )}
                        </div>
                        {rec.notes && (
                          <p className="mt-1 text-xs italic text-[#132238]/65">
                            Note : {rec.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#132238]/10 pt-3 lg:border-t-0 lg:pt-0">
                        <div className="text-left lg:text-right">
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#132238]/55">
                            Montant
                          </p>
                          <p className="font-editorial text-2xl font-bold text-[#1E4631]">
                            {formatXaf(rec.total_xaf)}
                          </p>
                        </div>

                        {rec.id && (
                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Changer le statut de ${rec.booking_code}`}
                              value={rec.status}
                              disabled={updatingId === rec.id}
                              onChange={(e) =>
                                void handleStatusUpdate(
                                  "record",
                                  rec.id as string,
                                  e.target.value as BookingStatus
                                )
                              }
                              className="rounded-xl border border-[#132238]/15 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#132238] focus:border-[#C59B5F] focus:outline-none"
                            >
                              {BOOKING_STATUS_OPTIONS.map((opt) => (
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
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          /* Liste des Demandes Missions & Séminaires */
          <div className="mt-6 space-y-4">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-[#132238]/10 bg-white p-10 text-center text-sm text-[#132238]/65">
                Aucune demande de mission ou séminaire trouvée.
              </div>
            ) : (
              filteredInquiries.map((inq, idx) => {
                const statusMeta = getInquiryStatusMeta(inq.status);
                const inqId = inq.id ?? `inq-${idx}`;
                return (
                  <div
                    key={inqId}
                    className="rounded-2xl border border-[#132238]/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                          >
                            {statusMeta.label}
                          </span>
                          <span className="text-xs font-semibold text-[#1E4631]">
                            {inq.subject}
                          </span>
                          {inq.created_at && (
                            <span className="text-xs text-[#132238]/50">
                              · {formatFrenchDate(inq.created_at)}
                            </span>
                          )}
                        </div>
                        <p className="text-base font-semibold text-[#132238]">
                          {inq.sender_name}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#132238]/70">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                            {inq.sender_phone}
                          </span>
                          {inq.sender_email && (
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3.5 w-3.5 text-[#C59B5F]" />
                              {inq.sender_email}
                            </span>
                          )}
                        </div>
                        <p className="whitespace-pre-line rounded-xl bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-[#132238]/80">
                          {inq.message}
                        </p>
                      </div>

                      {inq.id && (
                        <div className="flex shrink-0 items-center gap-2">
                          <select
                            aria-label={`Changer le statut de la demande de ${inq.sender_name}`}
                            value={inq.status}
                            disabled={updatingId === inq.id}
                            onChange={(e) =>
                              void handleStatusUpdate(
                                "inquiry",
                                inq.id as string,
                                e.target.value as InquiryStatus
                              )
                            }
                            className="rounded-xl border border-[#132238]/15 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#132238] focus:border-[#C59B5F] focus:outline-none"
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
