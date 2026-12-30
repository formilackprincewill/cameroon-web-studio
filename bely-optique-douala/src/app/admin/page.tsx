"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Glasses,
  Loader2,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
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
  status?: string;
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
  id: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  message?: string;
  status?: string;
  created_at?: string;
}

interface DashboardPayload {
  records: AdminRecord[];
  inquiries: AdminInquiry[];
}

const RECORD_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmé" },
  { value: "in_progress", label: "En montage" },
  { value: "completed", label: "Prêt / Terminé" },
  { value: "cancelled", label: "Annulé" },
] as const;

const INQUIRY_STATUS_OPTIONS = [
  { value: "new", label: "Nouveau" },
  { value: "contacted", label: "Contacté" },
  { value: "resolved", label: "Traité" },
] as const;

function normalizeDashboard(raw: unknown): DashboardPayload {
  if (!raw || typeof raw !== "object") {
    return { records: [], inquiries: [] };
  }
  const obj = raw as Record<string, unknown>;
  const rawRecords = Array.isArray(obj.records)
    ? obj.records
    : Array.isArray(obj.bookings)
      ? obj.bookings
      : [];
  const rawInquiries = Array.isArray(obj.inquiries) ? obj.inquiries : [];

  return {
    records: rawRecords as AdminRecord[],
    inquiries: rawInquiries as AdminInquiry[],
  };
}

function getStatusBadgeClass(status?: string): string {
  switch ((status || "").toLowerCase()) {
    case "confirmed":
      return "border-sapphire/25 bg-blue-50 text-sapphire";
    case "in_progress":
      return "border-indigo-200 bg-indigo-50 text-indigo-700";
    case "completed":
    case "resolved":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "cancelled":
      return "border-red-200 bg-red-50 text-red-700";
    case "contacted":
      return "border-sky-200 bg-sky-50 text-sky-700";
    default:
      return "border-amber-shell/25 bg-amber-light text-amber-shell";
  }
}

export default function AdminPortalPage() {
  const [pin, setPin] = useState("");
  const [authenticatedPin, setAuthenticatedPin] = useState<string | null>(null);
  const [dashboard, setDashboard] = useState<DashboardPayload>({
    records: [],
    inquiries: [],
  });
  const [activeTab, setActiveTab] = useState<"records" | "inquiries">("records");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  async function fetchDashboard(pinToUse: string) {
    setLoading(true);
    setErrorMsg(null);
    setFeedbackMsg(null);

    try {
      const response = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinToUse }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Code PIN incorrect ou accès refusé."
        );
        return;
      }

      setAuthenticatedPin(pinToUse);
      setDashboard(normalizeDashboard(payload.data));
    } catch {
      setErrorMsg("Erreur réseau lors de la connexion au portail.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetchDashboard(pin.trim());
  }

  async function handleStatusUpdate(
    recordType: "record" | "inquiry",
    id: string,
    status: string
  ) {
    if (!authenticatedPin) return;
    const key = `${recordType}:${id}`;
    setUpdatingKey(key);
    setErrorMsg(null);
    setFeedbackMsg(null);

    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin: authenticatedPin,
          record_type: recordType,
          id,
          status,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible de mettre à jour le statut."
        );
        return;
      }

      setDashboard((prev) => {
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

      setFeedbackMsg("Statut du dossier mis à jour avec succès.");
    } catch {
      setErrorMsg("Erreur réseau lors de la mise à jour.");
    } finally {
      setUpdatingKey(null);
    }
  }

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.records;
    return dashboard.records.filter((r) =>
      [r.reference_code, r.customer_name, r.customer_phone, r.summary, r.status]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.records, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return dashboard.inquiries;
    return dashboard.inquiries.filter((i) =>
      [i.customer_name, i.customer_phone, i.message, i.status]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [dashboard.inquiries, searchQuery]);

  const totalRevenueXaf = useMemo(() => {
    return dashboard.records.reduce(
      (sum, r) => sum + (typeof r.total_xaf === "number" ? r.total_xaf : 0),
      0
    );
  }, [dashboard.records]);

  const pendingCount = useMemo(() => {
    return dashboard.records.filter(
      (r) => (r.status || "pending").toLowerCase() === "pending"
    ).length;
  }, [dashboard.records]);

  if (!authenticatedPin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-porcelain px-4 py-12 optical-grid-bg">
        <div className="w-full max-w-md rounded-3xl border border-obsidian/10 bg-white p-8 shadow-xl shadow-obsidian/5">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian/65 hover:text-sapphire"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour boutique
            </Link>
            <span className="rounded-full border border-amber-shell/25 bg-amber-light px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-amber-shell">
              Accès Personnel
            </span>
          </div>

          <div className="mt-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-obsidian text-amber-300 shadow-sm">
              <Glasses className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-editorial text-2xl font-semibold text-obsidian">
              Portail Opticiens BOM
            </h1>
            <p className="mt-1.5 text-xs text-obsidian/65">
              {BUSINESS_NAME} · Bonamoussadi, Douala
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
              >
                Code PIN Équipe
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian/40" />
                <input
                  id="admin-pin"
                  type="password"
                  inputMode="numeric"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Saisir le code PIN"
                  className="w-full rounded-xl border border-obsidian/15 bg-porcelain/60 py-3.5 pl-11 pr-4 text-center font-mono text-lg tracking-[0.35em] text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sapphire px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire-dark disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Ouvrir le Tableau de Bord
                </>
              )}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-obsidian/10 bg-porcelain p-3.5 text-center text-xs text-obsidian/65">
            PIN de démonstration :{" "}
            <button
              type="button"
              onClick={() => setPin(DEMO_ADMIN_PIN)}
              className="font-mono font-bold text-sapphire underline underline-offset-2"
            >
              {DEMO_ADMIN_PIN}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-porcelain text-obsidian">
      <header className="border-b border-obsidian/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian text-amber-300">
              <Glasses className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-editorial text-xl font-semibold text-obsidian">
                Portail Personnel — {BUSINESS_NAME}
              </h1>
              <p className="text-xs text-obsidian/60">
                Gestion des examens de vue, montages &amp; demandes mutuelles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchDashboard(authenticatedPin)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-obsidian/15 bg-porcelain px-3.5 py-2 text-xs font-semibold text-obsidian hover:border-sapphire hover:text-sapphire"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Actualiser
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-obsidian/15 bg-white px-3.5 py-2 text-xs font-semibold text-obsidian hover:border-sapphire hover:text-sapphire"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Site Public
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthenticatedPin(null);
                setPin("");
                setDashboard({ records: [], inquiries: [] });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-obsidian px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-obsidian/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-obsidian/55">
              Rendez-vous &amp; Dossiers
            </p>
            <p className="mt-2 font-editorial text-3xl font-semibold text-obsidian">
              {dashboard.records.length}
            </p>
          </div>
          <div className="rounded-2xl border border-obsidian/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-shell">
              En attente de validation
            </p>
            <p className="mt-2 font-editorial text-3xl font-semibold text-amber-shell">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-obsidian/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-sapphire">
              Demandes Ordonnance / Devis
            </p>
            <p className="mt-2 font-editorial text-3xl font-semibold text-sapphire">
              {dashboard.inquiries.length}
            </p>
          </div>
          <div className="rounded-2xl border border-obsidian/10 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-obsidian/55">
              Volume Estimé (FCFA)
            </p>
            <p className="mt-2 font-editorial text-2xl font-semibold text-obsidian">
              {formatXaf(totalRevenueXaf)}
            </p>
          </div>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {errorMsg}
          </div>
        )}
        {feedbackMsg && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {feedbackMsg}
          </div>
        )}

        {/* Tabs & Search */}
        <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("records")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                activeTab === "records"
                  ? "bg-obsidian text-white"
                  : "border border-obsidian/15 bg-white text-obsidian/75 hover:text-sapphire"
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Rendez-vous &amp; Commandes ({dashboard.records.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("inquiries")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                activeTab === "inquiries"
                  ? "bg-obsidian text-white"
                  : "border border-obsidian/15 bg-white text-obsidian/75 hover:text-sapphire"
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Ordonnances &amp; Mutuelles ({dashboard.inquiries.length})
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher nom, code BOM, tél..."
              className="w-full rounded-xl border border-obsidian/15 bg-white py-2.5 pl-10 pr-4 text-xs text-obsidian focus:border-sapphire focus:outline-none"
            />
          </div>
        </div>

        {/* Content List */}
        <div className="mt-5 space-y-4">
          {activeTab === "records" ? (
            filteredRecords.length === 0 ? (
              <div className="rounded-2xl border border-obsidian/10 bg-white p-10 text-center text-sm text-obsidian/60">
                Aucun rendez-vous ou dossier trouvé pour le moment.
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const isBusy = updatingKey === `record:${rec.id}`;
                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-sm font-bold text-obsidian">
                            {rec.reference_code || rec.id}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              rec.status
                            )}`}
                          >
                            {rec.status || "pending"}
                          </span>
                          {typeof rec.total_xaf === "number" && (
                            <span className="text-xs font-bold text-sapphire">
                              {formatXaf(rec.total_xaf)}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-obsidian">
                          {rec.customer_name} ·{" "}
                          <span className="font-normal text-obsidian/70">
                            {rec.customer_phone}
                          </span>
                        </p>
                        {rec.summary && (
                          <p className="text-xs text-obsidian/75">
                            {rec.summary}
                          </p>
                        )}
                        {(rec.scheduled_date || rec.scheduled_time) && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-obsidian/55">
                            <Calendar className="h-3.5 w-3.5 text-amber-shell" />
                            {[rec.scheduled_date, rec.scheduled_time]
                              .filter(Boolean)
                              .join(" à ")}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {RECORD_STATUS_OPTIONS.map((opt) => {
                          const isCurrent =
                            (rec.status || "pending").toLowerCase() ===
                            opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              disabled={isBusy || isCurrent}
                              onClick={() =>
                                void handleStatusUpdate(
                                  "record",
                                  rec.id,
                                  opt.value
                                )
                              }
                              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                                isCurrent
                                  ? "bg-sapphire text-white"
                                  : "border border-obsidian/15 bg-porcelain text-obsidian/80 hover:border-sapphire hover:text-sapphire disabled:opacity-50"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })
            )
          ) : filteredInquiries.length === 0 ? (
            <div className="rounded-2xl border border-obsidian/10 bg-white p-10 text-center text-sm text-obsidian/60">
              Aucune demande d&apos;ordonnance ou de mutuelle pour le moment.
            </div>
          ) : (
            filteredInquiries.map((inq) => {
              const isBusy = updatingKey === `inquiry:${inq.id}`;
              return (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-obsidian">
                          {inq.customer_name}
                        </span>
                        <span className="text-xs text-obsidian/65">
                          {inq.customer_phone}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                            inq.status
                          )}`}
                        >
                          {inq.status || "new"}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-obsidian/80">
                        {inq.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {INQUIRY_STATUS_OPTIONS.map((opt) => {
                        const isCurrent =
                          (inq.status || "new").toLowerCase() === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={isBusy || isCurrent}
                            onClick={() =>
                              void handleStatusUpdate(
                                "inquiry",
                                inq.id,
                                opt.value
                              )
                            }
                            className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                              isCurrent
                                ? "bg-sapphire text-white"
                                : "border border-obsidian/15 bg-porcelain text-obsidian/80 hover:border-sapphire hover:text-sapphire disabled:opacity-50"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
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
