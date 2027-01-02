"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  KeyRound,
  Loader2,
  LogOut,
  MessageSquareText,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_ADMIN_PIN,
  formatXaf,
} from "@/lib/catalog";

interface AdminBooking {
  id: string;
  reference_code?: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string | null;
}

interface AdminInquiry {
  id: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  created_at?: string | null;
}

interface DashboardPayload {
  records?: AdminBooking[];
  bookings?: AdminBooking[];
  inquiries?: AdminInquiry[];
}

const BOOKING_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmée / En prépa" },
  { value: "completed", label: "Prête / Retirée" },
  { value: "cancelled", label: "Annulée" },
];

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouvelle" },
  { value: "replied", label: "Répondue" },
  { value: "resolved", label: "Clôturée" },
];

export default function AdminPortal() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );

  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);

  async function loadDashboard(targetPin: string) {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: targetPin }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(payload.error || "Code PIN incorrect.");
        return;
      }

      const raw = (payload.data || {}) as DashboardPayload;
      const listBookings = Array.isArray(raw.records)
        ? raw.records
        : Array.isArray(raw.bookings)
        ? raw.bookings
        : [];
      const listInquiries = Array.isArray(raw.inquiries) ? raw.inquiries : [];

      setBookings(listBookings);
      setInquiries(listInquiries);
      setAuthenticatedPin(targetPin);
    } catch {
      setErrorMsg("Erreur réseau lors de la connexion au portail officine.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await loadDashboard(pin.trim());
  }

  async function handleStatusChange(
    recordType: "booking" | "inquiry",
    id: string,
    status: string
  ) {
    if (!authenticatedPin) return;
    setUpdatingId(id);
    setErrorMsg(null);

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
        setErrorMsg(
          payload.error || "Impossible de mettre à jour le statut."
        );
        return;
      }

      if (recordType === "booking") {
        setBookings((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      } else {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  const pendingBookingsCount = bookings.filter(
    (b) => b.status === "pending"
  ).length;
  const totalRevenueXaf = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((acc, b) => acc + (Number(b.total_xaf) || 0), 0);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAF9] px-4 py-12 clinical-grid-bg">
        <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#064E3B]/15 bg-white shadow-2xl">
          <div className="bg-[#064E3B] px-6 py-7 text-center text-white">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-[#C59B5F]/50">
              <ShieldCheck className="h-6 w-6 text-[#C59B5F]" />
            </div>
            <h1 className="font-editorial mt-4 text-2xl font-semibold">
              Portail Officine
            </h1>
            <p className="mt-1 text-xs text-white/80">{BUSINESS_NAME}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-6 sm:p-8">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#064E3B]">
                Code PIN Équipe Officinale
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#064E3B]/50" />
                <input
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Saisir le code PIN"
                  className="w-full rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] py-3 pl-10 pr-4 font-mono text-base tracking-[0.2em] text-[#064E3B] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
              <p className="mt-2 text-xs text-[#0F241D]/60">
                Code PIN de démonstration :{" "}
                <button
                  type="button"
                  onClick={() => setPin(DEMO_ADMIN_PIN)}
                  className="font-mono font-semibold text-[#0D9488] underline"
                >
                  {DEMO_ADMIN_PIN}
                </button>
              </p>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#043629] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Accéder au Tableau de Bord"
              )}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B]/75 hover:text-[#064E3B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour au site public
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      {/* Top Admin Header */}
      <header className="border-b border-[#064E3B]/10 bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#C59B5F]/50">
              <ShieldCheck className="h-5 w-5 text-[#C59B5F]" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold">
                {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-white/75">
                Gestion des Ordonnances, Commandes &amp; Disponibilités
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C59B5F] px-3.5 py-2 text-xs font-semibold text-[#064E3B] hover:bg-[#d2aa70]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {errorMsg && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F241D]/55">
              Commandes &amp; Ordonnances
            </p>
            <p className="mt-2 text-3xl font-bold text-[#064E3B]">
              {bookings.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F241D]/55">
              En attente au comptoir
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {pendingBookingsCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F241D]/55">
              Demandes Disponibilité
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0D9488]">
              {inquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F241D]/55">
              Volume Pré-Commandes
            </p>
            <p className="mt-2 text-2xl font-bold text-[#064E3B]">
              {formatXaf(totalRevenueXaf)}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-2 border-b border-[#064E3B]/10 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "bookings"
                ? "bg-[#064E3B] text-white"
                : "bg-white text-[#064E3B] ring-1 ring-[#064E3B]/15 hover:bg-[#F3EAD8]/40"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Commandes &amp; Ordonnances ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "inquiries"
                ? "bg-[#064E3B] text-white"
                : "bg-white text-[#064E3B] ring-1 ring-[#064E3B]/15 hover:bg-[#F3EAD8]/40"
            }`}
          >
            <MessageSquareText className="h-4 w-4" />
            Disponibilité &amp; Mutuelles ({inquiries.length})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "bookings" ? (
          <div className="mt-6 space-y-4">
            {bookings.length === 0 ? (
              <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-10 text-center text-sm text-[#0F241D]/65">
                Aucune commande ou ordonnance enregistrée pour le moment.
              </div>
            ) : (
              bookings.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/12 bg-white p-5 shadow-sm md:flex-row md:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#F3EAD8] px-2.5 py-1 font-mono text-xs font-bold text-[#064E3B]">
                        {item.reference_code || "SANS-REF"}
                      </span>
                      <span className="text-sm font-semibold text-[#064E3B]">
                        {item.customer_name || "Client"}
                      </span>
                      {item.customer_phone && (
                        <span className="text-xs text-[#0F241D]/65">
                          · {item.customer_phone}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#0F241D]/85">
                      {item.summary || "Commande officinale"}
                    </p>
                    <p className="text-xs text-[#0F241D]/60">
                      Retrait :{" "}
                      {[item.scheduled_date, item.scheduled_time]
                        .filter(Boolean)
                        .join(" à ") || "Non précisé"}
                      {typeof item.total_xaf === "number"
                        ? ` · ${formatXaf(item.total_xaf)}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {updatingId === item.id && (
                      <Loader2 className="h-4 w-4 animate-spin text-[#0D9488]" />
                    )}
                    <select
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        void handleStatusChange(
                          "booking",
                          item.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#0D9488] focus:outline-none"
                    >
                      {BOOKING_STATUS_OPTIONS.map((opt) => (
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
              <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-10 text-center text-sm text-[#0F241D]/65">
                Aucune demande de disponibilité ou mutuelle pour le moment.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/12 bg-white p-5 shadow-sm md:flex-row md:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0D9488]/10 px-2.5 py-0.5 text-xs font-semibold text-[#0D9488]">
                        <CheckCircle2 className="h-3 w-3" />
                        Demande Officine
                      </span>
                      <span className="text-sm font-semibold text-[#064E3B]">
                        {inq.customer_name || "Patient"}
                      </span>
                      {inq.customer_phone && (
                        <span className="text-xs text-[#0F241D]/65">
                          · {inq.customer_phone}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#0F241D]/85">{inq.message}</p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {updatingId === inq.id && (
                      <Loader2 className="h-4 w-4 animate-spin text-[#0D9488]" />
                    )}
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
                      className="rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#0D9488] focus:outline-none"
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
