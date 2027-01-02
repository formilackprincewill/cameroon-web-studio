"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  User,
  AlertCircle,
} from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_META: Record<
  string,
  { label: string; className: string }
> = {
  pending: {
    label: "En attente de confirmation",
    className: "border-[#E5A93B]/40 bg-[#E5A93B]/15 text-[#E5A93B]",
  },
  confirmed: {
    label: "Confirmée · Table réservée",
    className: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
  completed: {
    label: "Honorée",
    className: "border-sky-400/40 bg-sky-500/15 text-sky-300",
  },
  cancelled: {
    label: "Annulée",
    className: "border-rose-400/40 bg-rose-500/15 text-rose-300",
  },
};

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError("Veuillez saisir un code de réservation.");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Aucune réservation trouvée pour ce code."
        );
        return;
      }

      setRecord(payload.record);
    } catch {
      setError(
        "Erreur de connexion au serveur. Veuillez réessayer dans un instant."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoClick() {
    setCode(DEMO_LOOKUP_CODE);
    void runLookup(DEMO_LOOKUP_CODE);
  }

  const statusInfo =
    STATUS_META[(record?.status || "pending").toLowerCase()] ?? {
      label: record?.status || "En cours",
      className: "border-[#E5A93B]/35 bg-[#E5A93B]/10 text-[#E5A93B]",
    };

  return (
    <section
      id="suivi"
      className="relative border-y border-[#E5A93B]/15 bg-[#0D111A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#E5A93B]">
            <Sparkles className="h-3.5 w-3.5" />
            Suivi en Direct
          </p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#F9F6F0] sm:text-5xl">
            Vérifier votre réservation rooftop
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#F9F6F0]/70 sm:text-base">
            Entrez votre code de référence reçu lors de la réservation pour
            suivre le statut de votre table ou carré VIP en temps réel.
          </p>
        </div>

        <div className="velvet-card rounded-2xl p-6 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#E5A93B]/70" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                aria-label="Code de réservation"
                className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] py-3.5 pr-4 pl-11 text-sm font-medium tracking-wider text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5A93B] px-6 py-3.5 text-sm font-semibold text-[#0A0D14] transition hover:bg-[#eeb955] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  Consulter
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F9F6F0]/10 pt-4 text-xs text-[#F9F6F0]/60">
            <span>Besoin de tester le suivi instantané ?</span>
            <button
              type="button"
              onClick={handleDemoClick}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/35 bg-[#E5A93B]/10 px-3.5 py-1.5 font-semibold text-[#E5A93B] transition hover:border-[#E5A93B] hover:bg-[#E5A93B]/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Tester le code démo : {DEMO_LOOKUP_CODE}
            </button>
          </div>

          {error && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <p>{error}</p>
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-xl border border-[#E5A93B]/30 bg-[#0A0D14]/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F9F6F0]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5A93B]">
                    Référence confirmée
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tracking-wider text-[#F9F6F0]">
                    {record.reference_code || code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusInfo.className}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusInfo.label}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-[#151A24]/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-[#F9F6F0]/55">
                    <User className="h-3.5 w-3.5 text-[#E5A93B]" />
                    Client
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F9F6F0]">
                    {record.customer_name || "Invité Circle Club"}
                  </p>
                </div>

                <div className="rounded-lg bg-[#151A24]/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-[#F9F6F0]/55">
                    <Calendar className="h-3.5 w-3.5 text-[#E5A93B]" />
                    Date & Heure
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#F9F6F0]">
                    <span>{record.scheduled_date || "À confirmer"}</span>
                    {record.scheduled_time && (
                      <>
                        <span className="text-[#E5A93B]">·</span>
                        <Clock className="h-3.5 w-3.5 text-[#E5A93B]/80" />
                        <span>{record.scheduled_time}</span>
                      </>
                    )}
                  </p>
                </div>

                <div className="rounded-lg bg-[#151A24]/70 p-3.5">
                  <div className="text-xs text-[#F9F6F0]/55">
                    Montant estimé
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#E5A93B]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Sur place"}
                  </p>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-lg border border-[#F9F6F0]/10 bg-[#151A24]/50 p-3.5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#F9F6F0]/50">
                    Détails de la table
                  </p>
                  <p className="mt-1 text-sm text-[#F9F6F0]/90">
                    {record.summary}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
