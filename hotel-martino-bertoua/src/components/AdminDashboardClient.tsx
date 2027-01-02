"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
} from "lucide-react";
import {
  HOTEL_INFO,
  formatStatusLabel,
  formatXAF,
  getStatusBadgeClass,
} from "@/lib/hotel-data";

interface AdminRecord {
  id: string;
  reference_code?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  service_name?: string;
  scheduled_date?: string;
  party_size?: number;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
  metadata?: {
    check_in?: string;
    check_out?: string;
    nights?: number;
    include_breakfast?: boolean;
    include_vip_meeting?: boolean;
  } | null;
}

interface AdminInquiry {
  id: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  subject?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

interface DashboardPayload {
  records?: AdminRecord[];
  bookings?: AdminRecord[];
  inquiries?: AdminInquiry[];
}

const BOOKING_STATUSES = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée" },
  { value: "checked_in", label: "Client arrivé" },
  { value: "completed", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
];

const INQUIRY_STATUSES = [
  { value: "new", label: "Nouvelle" },
  { value: "contacted", label: "Contactée" },
  { value: "resolved", label: "Traitée" },
];

export default function AdminDashboardClient() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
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
        setError(payload.error ?? "Code PIN incorrect.");
        setActivePin(null);
        setDashboard(null);
      } else {
        setActivePin(pinToUse);
        setDashboard(payload.data ?? {});
      }
    } catch {
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    void fetchDashboard(pinInput.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    newStatus: string
  ) {
    if (!activePin) return;
    setUpdatingId(id);
    setToast(null);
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
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error ?? "Échec de la mise à jour du statut.");
      } else {
        setToast("Statut mis à jour avec succès.");
        await fetchDashboard(activePin);
      }
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  const bookings: AdminRecord[] = useMemo(() => {
    if (!dashboard) return [];
    const list = dashboard.records ?? dashboard.bookings ?? [];
    return Array.isArray(list) ? list : [];
  }, [dashboard]);

  const inquiries: AdminInquiry[] = useMemo(() => {
    if (!dashboard) return [];
    const list = dashboard.inquiries ?? [];
    return Array.isArray(list) ? list : [];
  }, [dashboard]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter((b) =>
      [b.reference_code, b.customer_name, b.customer_phone, b.service_name]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [bookings, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((i) =>
      [i.customer_name, i.customer_phone, i.subject, i.message]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [inquiries, searchQuery]);

  const stats = useMemo(() => {
    const pendingCount = bookings.filter(
      (b) => (b.status ?? "pending").toLowerCase() === "pending"
    ).length;
    const confirmedCount = bookings.filter((b) =>
      ["confirmed", "checked_in"].includes((b.status ?? "").toLowerCase())
    ).length;
    const totalRevenueXaf = bookings
      .filter((b) => (b.status ?? "").toLowerCase() !== "cancelled")
      .reduce((acc, b) => acc + (Number(b.amount_xaf) || 0), 0);
    return {
      totalBookings: bookings.length,
      pendingCount,
      confirmedCount,
      totalRevenueXaf,
      totalInquiries: inquiries.length,
    };
  }, [bookings, inquiries]);

  // PIN Login Gate
  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-emerald-deep px-4 py-10 text-cream">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold hover:text-cream"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Retour au site Hôtel Martino</span>
          </Link>

          <div className="mt-8 rounded-sm border border-gold/40 bg-cream p-7 text-ink shadow-2xl sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-emerald-deep text-gold">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Accès Réservé
                </p>
                <h1 className="font-serif-display text-2xl font-semibold text-emerald-deep">
                  Portail Direction &amp; Réception
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted">
              Saisissez votre code PIN personnel pour gérer les réservations
              directes et les demandes de séminaires de l&apos;Hôtel Martino
              Bertoua.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                >
                  Code PIN Staff
                </label>
                <div className="relative mt-2">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-dark" />
                  <input
                    id="admin-pin"
                    type="password"
                    inputMode="numeric"
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="••••"
                    className="w-full rounded-sm border border-emerald-deep/20 bg-white py-3 pr-4 pl-10 text-base tracking-[0.3em] text-ink focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-sm border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-emerald-deep px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-emerald-forest disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-gold" />
                    <span>Vérification…</span>
                  </>
                ) : (
                  <span>Ouvrir le Tableau de Bord</span>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between rounded-sm border border-gold/30 bg-sand/70 px-3.5 py-2.5 text-xs text-mahogany">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                PIN de démonstration : <strong>{HOTEL_INFO.demoPin}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setPinInput(HOTEL_INFO.demoPin);
                  void fetchDashboard(HOTEL_INFO.demoPin);
                }}
                className="font-semibold text-emerald-deep underline hover:text-gold-dark"
              >
                Remplir
              </button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-cream/50">
          Hôtel Martino · Quartier Koume-Bonis, Route Nationale N10, Bertoua
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Top Bar */}
      <header className="border-b border-gold/30 bg-emerald-deep text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/60 bg-emerald-forest text-gold">
              <span className="font-serif-display text-lg font-semibold">
                HM
              </span>
            </div>
            <div>
              <h1 className="font-serif-display text-lg font-semibold text-cream sm:text-xl">
                Hôtel Martino — Portail Réception
              </h1>
              <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                Bertoua · Gestion en Temps Réel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-sm border border-cream/25 px-3 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Actualiser</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-cream/25 px-3 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <span>Voir le Site</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold px-3 py-2 text-xs font-bold text-emerald-deep transition-colors hover:bg-gold-dark hover:text-cream"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {toast && (
          <div className="mb-6 flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-sm border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-sm border border-emerald-deep/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Total Réservations
            </p>
            <p className="font-serif-display mt-2 text-3xl font-semibold text-emerald-deep">
              {stats.totalBookings}
            </p>
            <p className="mt-1 text-xs text-muted">
              {stats.pendingCount} en attente · {stats.confirmedCount}{" "}
              confirmée(s)
            </p>
          </div>

          <div className="rounded-sm border border-emerald-deep/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Volume Estimé (XAF)
            </p>
            <p className="font-serif-display mt-2 text-2xl font-semibold text-emerald-deep">
              {formatXAF(stats.totalRevenueXaf)}
            </p>
            <p className="mt-1 text-xs text-muted">Hors dossiers annulés</p>
          </div>

          <div className="rounded-sm border border-emerald-deep/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Demandes Corporate
            </p>
            <p className="font-serif-display mt-2 text-3xl font-semibold text-mahogany">
              {stats.totalInquiries}
            </p>
            <p className="mt-1 text-xs text-muted">
              Séminaires, ONG &amp; longs séjours
            </p>
          </div>

          <div className="rounded-sm border border-gold/40 bg-emerald-deep p-5 text-cream">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Établissement
            </p>
            <p className="font-serif-display mt-2 text-xl font-semibold">
              {HOTEL_INFO.name}
            </p>
            <p className="mt-1 text-xs text-cream/75">
              Koume-Bonis · N10 · Bertoua
            </p>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-sm border border-emerald-deep/15 bg-white p-1">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                activeTab === "bookings"
                  ? "bg-emerald-deep text-cream"
                  : "text-muted hover:text-emerald-deep"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Réservations ({bookings.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                activeTab === "inquiries"
                  ? "bg-emerald-deep text-cream"
                  : "text-muted hover:text-emerald-deep"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              <span>Demandes Devis ({inquiries.length})</span>
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher code, nom, tél…"
              className="w-full rounded-sm border border-emerald-deep/20 bg-white py-2 pr-3 pl-9 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Bookings Table */}
        {activeTab === "bookings" && (
          <div className="mt-5 overflow-hidden rounded-sm border border-emerald-deep/10 bg-white shadow-sm">
            {filteredBookings.length === 0 ? (
              <div className="p-10 text-center text-sm text-muted">
                Aucune réservation trouvée.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-emerald-deep/10 text-left text-sm">
                  <thead className="bg-sand/70 text-xs font-semibold uppercase tracking-wider text-emerald-deep">
                    <tr>
                      <th className="px-4 py-3.5">Référence</th>
                      <th className="px-4 py-3.5">Client</th>
                      <th className="px-4 py-3.5">Chambre &amp; Dates</th>
                      <th className="px-4 py-3.5">Montant</th>
                      <th className="px-4 py-3.5">Statut</th>
                      <th className="px-4 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-deep/10">
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-cream/60">
                        <td className="px-4 py-4 align-top">
                          <p className="font-mono text-xs font-bold text-emerald-deep">
                            {b.reference_code ?? "—"}
                          </p>
                          {b.created_at && (
                            <p className="mt-0.5 text-[11px] text-muted">
                              {new Date(b.created_at).toLocaleDateString(
                                "fr-FR"
                              )}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-4 align-top">
                          <p className="font-semibold text-ink">
                            {b.customer_name ?? "—"}
                          </p>
                          {b.customer_phone && (
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                              <Phone className="h-3 w-3 text-gold-dark" />
                              {b.customer_phone}
                            </p>
                          )}
                          {b.customer_email && (
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                              <Mail className="h-3 w-3 text-gold-dark" />
                              {b.customer_email}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-4 align-top">
                          <p className="font-medium text-emerald-deep">
                            {b.service_name ?? "—"}
                          </p>
                          <p className="mt-0.5 text-xs text-muted">
                            {b.metadata?.check_in ?? b.scheduled_date ?? "—"}
                            {b.metadata?.check_out
                              ? ` → ${b.metadata.check_out}`
                              : ""}
                            {b.metadata?.nights
                              ? ` (${b.metadata.nights}n)`
                              : ""}
                          </p>
                          {b.notes && (
                            <p className="mt-1 max-w-xs text-xs italic text-mahogany/80">
                              « {b.notes} »
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-4 align-top font-semibold text-emerald-deep">
                          {formatXAF(b.amount_xaf ?? 0)}
                        </td>
                        <td className="px-4 py-4 align-top">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                              b.status
                            )}`}
                          >
                            {formatStatusLabel(b.status)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right align-top">
                          <select
                            aria-label={`Changer le statut de ${b.reference_code}`}
                            disabled={updatingId === b.id}
                            value={(b.status ?? "pending").toLowerCase()}
                            onChange={(e) =>
                              void handleStatusUpdate(
                                "record",
                                b.id,
                                e.target.value
                              )
                            }
                            className="rounded-sm border border-emerald-deep/20 bg-cream px-2.5 py-1.5 text-xs font-medium text-ink focus:border-gold focus:outline-none disabled:opacity-50"
                          >
                            {BOOKING_STATUSES.map((s) => (
                              <option key={s.value} value={s.value}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Inquiries Table */}
        {activeTab === "inquiries" && (
          <div className="mt-5 overflow-hidden rounded-sm border border-emerald-deep/10 bg-white shadow-sm">
            {filteredInquiries.length === 0 ? (
              <div className="p-10 text-center text-sm text-muted">
                Aucune demande corporate trouvée.
              </div>
            ) : (
              <div className="divide-y divide-emerald-deep/10">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-semibold text-emerald-deep">
                          {inq.subject ?? "Demande générale"}
                        </h3>
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                            inq.status
                          )}`}
                        >
                          {formatStatusLabel(inq.status)}
                        </span>
                      </div>
                      <p className="text-xs text-muted">
                        <strong>{inq.customer_name}</strong> ·{" "}
                        {inq.customer_phone}
                        {inq.customer_email ? ` · ${inq.customer_email}` : ""}
                      </p>
                      <p className="max-w-2xl text-sm leading-relaxed text-ink/85">
                        {inq.message}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <select
                        aria-label={`Changer le statut de la demande ${inq.id}`}
                        disabled={updatingId === inq.id}
                        value={(inq.status ?? "new").toLowerCase()}
                        onChange={(e) =>
                          void handleStatusUpdate(
                            "inquiry",
                            inq.id,
                            e.target.value
                          )
                        }
                        className="rounded-sm border border-emerald-deep/20 bg-cream px-3 py-1.5 text-xs font-medium text-ink focus:border-gold focus:outline-none disabled:opacity-50"
                      >
                        {INQUIRY_STATUSES.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
