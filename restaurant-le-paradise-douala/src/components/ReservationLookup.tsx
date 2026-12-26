"use client";

import { useState, FormEvent } from "react";
import { Search, Calendar, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { DEMO_REFERENCE_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; desc: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-amber-500/20 text-amber-200 border-amber-400/40",
    desc: "Votre demande a bien été reçue par notre maître d'hôtel.",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
    desc: "Votre table ou événement est confirmé au 520 Rue Tokoto.",
  },
  completed: {
    label: "Honorée",
    badgeClass: "bg-[#C89B3C]/25 text-[#DFBA67] border-[#C89B3C]/50",
    desc: "Merci de votre visite au Restaurant Le Paradise.",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-500/20 text-red-200 border-red-400/40",
    desc: "Cette réservation a été annulée.",
  },
};

export function ReservationLookup() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Référence introuvable.");
        return;
      }
      setRecord(json.record as LookupRecord);
    } catch {
      setError("Erreur de connexion lors de la vérification.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusInfo =
    STATUS_META[record?.status || "pending"] ?? STATUS_META.pending;

  return (
    <section
      id="suivi"
      className="bg-[#102A24] py-20 text-[#FAF7F2] lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
            Suivi en Direct
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-semibold sm:text-4xl">
            Vérifiez l&apos;État de Votre Réservation
          </h2>
          <p className="mt-3 text-sm text-[#FAF7F2]/75">
            Saisissez votre référence{" "}
            <span className="font-mono text-[#DFBA67]">RLP-2026-XXXX</span>{" "}
            pour consulter la confirmation en temps réel.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C89B3C]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Ex. ${DEMO_REFERENCE_CODE}`}
              className="w-full rounded-full border border-[#FAF7F2]/20 bg-[#0A1C18] py-3.5 pl-11 pr-5 font-mono text-sm uppercase tracking-wider text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 outline-none focus:border-[#C89B3C]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-[#C89B3C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24] transition-colors hover:bg-[#DFBA67] disabled:opacity-60"
          >
            {loading ? "Recherche..." : "Vérifier"}
          </button>
        </form>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setCode(DEMO_REFERENCE_CODE);
              void lookupCode(DEMO_REFERENCE_CODE);
            }}
            className="text-xs text-[#DFBA67]/85 underline decoration-[#C89B3C]/50 underline-offset-4 hover:text-[#DFBA67]"
          >
            Tester avec une réservation exemple ({DEMO_REFERENCE_CODE})
          </button>
        </div>

        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-3xl border border-[#C89B3C]/35 bg-[#0D231E] p-6 shadow-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FAF7F2]/12 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF7F2]/55">
                  Code Référence
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#DFBA67]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold ${statusInfo.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusInfo.label}
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#FAF7F2]/55">
                  Client
                </p>
                <p className="mt-1 font-medium text-[#FAF7F2]">
                  {record.customer_name || "Invité Le Paradise"}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <p className="flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]/55">
                    <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Date
                  </p>
                  <p className="mt-1 font-medium">
                    {record.scheduled_date || "—"}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]/55">
                    <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Heure
                  </p>
                  <p className="mt-1 font-medium">
                    {record.scheduled_time || "—"}
                  </p>
                </div>
              </div>
            </div>

            {record.summary && (
              <div className="mt-5 rounded-xl border border-[#FAF7F2]/10 bg-[#102A24] p-4 text-sm text-[#FAF7F2]/85">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C89B3C]">
                  Détails de la Réservation
                </p>
                <p className="mt-1">{record.summary}</p>
                {typeof record.total_xaf === "number" &&
                  record.total_xaf > 0 && (
                    <p className="mt-2 font-semibold text-[#DFBA67]">
                      Montant estimé : {formatXaf(record.total_xaf)}
                    </p>
                  )}
              </div>
            )}

            <p className="mt-4 text-xs text-[#FAF7F2]/65">{statusInfo.desc}</p>
          </div>
        )}
      </div>
    </section>
  );
}
