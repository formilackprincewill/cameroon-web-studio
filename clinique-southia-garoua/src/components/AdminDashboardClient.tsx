"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  HeartPulse,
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
  CLINIC_INFO,
  formatDateFr,
  formatStatusLabel,
  formatXAF,
  getStatusBadgeClass,
} from "@/lib/clinic-data";

interface AdminRecord {
  id: string;
  reference_code?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  service_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
  metadata?: {
    insurance_mode?: string;
    service_category?: string;
    duration?: string;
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

const APPOINTMENT_STATUSES = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "checked_in", label: "Patient admis" },
  { value: "completed", label: "Terminé" },
  { value: "cancelled", label: "Annulé" },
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

  const [activeTab, setActiveTab] = useState<"appointments" | "inquiries">(
    "appointments"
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
        setToast(
          `Statut mis à jour : ${formatStatusLabel(newStatus)}`
        );
        await fetchDashboard(activePin);
      }
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingId(null);
    }
  }

  const appointments = useMemo(() => {
    const raw = dashboard?.records ?? dashboard?.bookings ?? [];
    if (!Array.isArray(raw)) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter((item) =>
      [
        item.reference_code,
        item.customer_name,
        item.customer_phone,
        item.service_name,
        item.status,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [dashboard, searchQuery]);

  const inquiries = useMemo(() => {
    const raw = dashboard?.inquiries ?? [];
    if (!Array.isArray(raw)) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return raw;
    return raw.filter((item) =>
      [
        item.customer_name,
        item.customer_phone,
        item.subject,
        item.message,
        item.status,
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q))
    );
  }, [dashboard, searchQuery]);

  const allAppointments = useMemo(
    () => dashboard?.records ?? dashboard?.bookings ?? [],
    [dashboard]
  );
  const allInquiries = useMemo(
    () => dashboard?.inquiries ?? [],
    [dashboard]
  );

  const stats = useMemo(() => {
    const pendingCount = allAppointments.filter(
      (a) => (a.status ?? "pending").toLowerCase() === "pending"
    ).length;
    const confirmedCount = allAppointments.filter((a) =>
      ["confirmed", "checked_in"].includes((a.status ?? "").toLowerCase())
    ).length;
    const newInquiriesCount = allInquiries.filter(
      (i) => (i.status ?? "new").toLowerCase() === "new"
    ).length;

    return {
      totalAppointments: allAppointments.length,
      pendingCount,
      confirmedCount,
      totalInquiries: allInquiries.length,
      newInquiriesCount,
    };
  }, [allAppointments, allInquiries]);

  if (!activePin || !dashboard) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-12 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition hover:text-[#DFC394]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F]/15 px-3 py-1 text-[11px] font-semibold text-[#DFC394]">
              <Shield className="h-3 w-3" />
              Accès Sécurisé
            </span>
          </div>

          <div className="mt-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0369A1] text-white shadow-lg shadow-[#0369A1]/30">
              <HeartPulse className="h-7 w-7" />
            </div>
            <h1 className="font-editorial mt-4 text-2xl font-semibold text-white">
              Portail Staff &amp; Direction
            </h1>
            <p className="mt-1 text-xs text-slate-300">
              {CLINIC_INFO.fullName} — Gestion des rendez-vous et demandes
              assurances
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Code PIN Personnel
              </label>
              <div className="relative mt-2">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Entrez le code PIN (ex. 2370)"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 font-mono text-sm tracking-widest text-white placeholder-slate-400 outline-none transition focus:border-[#C59B5F] focus:ring-2 focus:ring-[#C59B5F]/30"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#075985] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Ouvrir le Tableau de Bord"
              )}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-xs text-slate-300">
            <span className="inline-flex items-center gap-1 font-semibold text-[#DFC394]">
              <Sparkles className="h-3.5 w-3.5" />
              PIN de démonstration :
            </span>{" "}
            <button
              type="button"
              onClick={() => {
                setPinInput(CLINIC_INFO.demoAdminPin);
                void fetchDashboard(CLINIC_INFO.demoAdminPin);
              }}
              className="font-mono font-bold text-white underline decoration-[#C59B5F] underline-offset-4 hover:text-[#DFC394]"
            >
              {CLINIC_INFO.demoAdminPin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0369A1] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-lg font-semibold leading-tight text-white">
                Portail Staff — Clinique Southia
              </h1>
              <p className="text-xs text-slate-300">
                Quartier Marouaré, Garoua • Accueil &amp; Direction
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(activePin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/15"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => {
                setActivePin(null);
                setDashboard(null);
                setPinInput("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600/90 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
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
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toast}
          </div>
        )}
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Rendez-Vous
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {stats.totalAppointments}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              RDV en Attente
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-amber-900">
              {stats.pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Confirmés / Admis
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-emerald-900">
              {stats.confirmedCount}
            </p>
          </div>
          <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
              Demandes Assurances / Entreprises
            </p>
            <p className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
              {stats.totalInquiries}{" "}
              <span className="font-body text-xs font-semibold text-[#0369A1]">
                ({stats.newInquiriesCount} nouvelles)
              </span>
            </p>
          </div>
        </div>

        {/* Tabs & Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "appointments"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              Rendez-Vous ({allAppointments.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeTab === "inquiries"
                  ? "bg-[#0F172A] text-white"
                  : "text-slate-600 hover:text-[#0F172A]"
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Demandes ({allInquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrer par code, patient, service..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] outline-none focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20"
            />
          </div>
        </div>

        {/* Content Tables */}
        {activeTab === "appointments" ? (
          <div className="mt-6 space-y-4">
            {appointments.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Aucun rendez-vous trouvé pour le moment.
              </div>
            ) : (
              appointments.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#0369A1]">
                          {rec.reference_code || "—"}
                        </span>
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                            rec.status
                          )}`}
                        >
                          {formatStatusLabel(rec.status)}
                        </span>
                        {rec.metadata?.insurance_mode && (
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                            {rec.metadata.insurance_mode}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {rec.customer_name || "Patient"} —{" "}
                        <span className="text-[#0369A1]">
                          {rec.service_name || "Consultation"}
                        </span>
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          {rec.customer_phone || "—"}
                        </span>
                        {rec.customer_email && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5 text-slate-400" />
                            {rec.customer_email}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {formatDateFr(rec.scheduled_date)}{" "}
                          {rec.scheduled_time ? `à ${rec.scheduled_time}` : ""}
                        </span>
                        {typeof rec.amount_xaf === "number" && (
                          <span className="font-bold text-[#0F172A]">
                            {formatXAF(rec.amount_xaf)}
                          </span>
                        )}
                      </div>

                      {rec.notes && (
                        <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                          <strong className="text-slate-800">Note :</strong>{" "}
                          {rec.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <label
                        htmlFor={`status-${rec.id}`}
                        className="sr-only"
                      >
                        Statut du rendez-vous
                      </label>
                      <select
                        id={`status-${rec.id}`}
                        value={(rec.status ?? "pending").toLowerCase()}
                        disabled={updatingId === rec.id}
                        onChange={(e) =>
                          void handleStatusUpdate(
                            "record",
                            rec.id,
                            e.target.value
                          )
                        }
                        className="rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#0369A1]"
                      >
                        {APPOINTMENT_STATUSES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                      {updatingId === rec.id && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0369A1]" />
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                Aucune demande assurance / entreprise enregistrée pour le moment.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                            inq.status
                          )}`}
                        >
                          {formatStatusLabel(inq.status)}
                        </span>
                        <span className="text-xs font-semibold text-[#0369A1]">
                          {inq.subject || "Demande médicale"}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-[#0F172A]">
                        {inq.customer_name || "Contact"}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-slate-400" />
                          {inq.customer_phone || "—"}
                        </span>
                        {inq.customer_email && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="h-3.5 w-3.5 text-slate-400" />
                            {inq.customer_email}
                          </span>
                        )}
                      </div>
                      {inq.message && (
                        <p className="mt-2 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                          {inq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <select
                        value={(inq.status ?? "new").toLowerCase()}
                        disabled={updatingId === inq.id}
                        onChange={(e) =>
                          void handleStatusUpdate(
                            "inquiry",
                            inq.id,
                            e.target.value
                          )
                        }
                        className="rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] outline-none focus:border-[#0369A1]"
                      >
                        {INQUIRY_STATUSES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                      {updatingId === inq.id && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0369A1]" />
                      )}
                    </div>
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
