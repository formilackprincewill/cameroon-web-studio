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
} from "lucide-react";
import { SAMPLE_REFERENCE_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_LABELS: Record<
  string,
  { label: string; badgeClass: string; step: number }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    step: 1,
  },
  confirmed: {
    label: "Séjour confirmé",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    step: 2,
  },
  in_progress: {
    label: "Check-in effectué · En cours",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    step: 3,
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "bg-[#0D2E26] text-[#FAF8F3] border-[#0D2E26]",
    step: 4,
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
    step: 0,
  },
};

export default function LiveTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Aucune réservation trouvée pour ce code.");
        return;
      }
      setRecord(data.record as LookupRecord);
    } catch {
      setError("Impossible de contacter le serveur pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    lookupCode(code);
  }

  const statusMeta = record
    ? STATUS_LABELS[record.status] ?? {
        label: record.status,
        badgeClass: "bg-gray-100 text-gray-800 border-gray-300",
        step: 1,
      }
    : null;

  return (
    <section
      id="suivi"
      className="border-y border-[#C5A059]/25 bg-[#F3EFE6] py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7835]">
            Suivi en Temps Réel
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0D2E26] sm:text-4xl">
            Vérifier le Statut de Votre Réservation
          </h2>
          <p className="mt-3 text-sm text-[#525860] sm:text-base">
            Saisissez votre code de référence (ex.{" "}
            <button
              type="button"
              onClick={() => lookupCode(SAMPLE_REFERENCE_CODE)}
              className="font-mono font-semibold text-[#0D2E26] underline decoration-[#C5A059] underline-offset-4 hover:text-[#9A7835]"
            >
              {SAMPLE_REFERENCE_CODE}
            </button>
            ) pour consulter l&apos;état de votre séjour.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A7835]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Code de référence (ex. ${SAMPLE_REFERENCE_CODE})`}
              className="w-full rounded-full border border-[#0D2E26]/15 bg-white py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-[#111315] shadow-sm outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/25"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D2E26] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F3] transition-all hover:bg-[#164438] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Rechercher"
            )}
          </button>
          <button
            type="button"
            onClick={() => lookupCode(SAMPLE_REFERENCE_CODE)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C5A059]/60 bg-white px-5 py-3.5 text-xs font-semibold text-[#0D2E26] transition-colors hover:bg-[#C5A059]/10"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
            Tester {SAMPLE_REFERENCE_CODE}
          </button>
        </form>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        {record && statusMeta && (
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#C5A059]/40 bg-white p-6 luxury-shadow sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0D2E26]/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7835]">
                  Référence Officielle
                </p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-[#0D2E26]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#FAF8F3] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  <User className="h-3.5 w-3.5 text-[#C5A059]" />
                  Client
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0D2E26]">
                  {record.customer_name}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F3] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                  Arrivée prévue
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0D2E26]">
                  {record.scheduled_date || "À confirmer"}{" "}
                  {record.scheduled_time ? `à ${record.scheduled_time}` : ""}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F3] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#525860]">
                  <Clock className="h-3.5 w-3.5 text-[#C5A059]" />
                  Montant estimé
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0D2E26]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Sur devis"}
                </p>
              </div>
            </div>

            {record.summary && (
              <div className="mt-5 rounded-2xl border border-[#0D2E26]/10 bg-[#FAF8F3]/60 p-4 text-sm text-[#111315]">
                <span className="font-semibold text-[#0D2E26]">Détails : </span>
                {record.summary}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
