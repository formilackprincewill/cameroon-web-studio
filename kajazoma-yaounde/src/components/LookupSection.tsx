"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Calendar,
  Clock,
  Loader2,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { formatXaf, SAMPLE_REFERENCE_CODE } from "@/lib/catalog";

interface LookupSectionProps {
  latestCode?: string | null;
}

interface LookupRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; description: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
    description:
      "Votre demande a bien été reçue par notre maître d'hôtel et notre équipe galerie.",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
    description:
      "Votre table ou visite privée est confirmée. Nous vous attendons à Bastos.",
  },
  completed: {
    label: "Honorée",
    badgeClass: "bg-[#171513] text-[#FAF7F2] border-[#171513]",
    description:
      "Merci pour votre visite chez Kajazoma Art Gallery & Restaurant.",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-100 text-red-900 border-red-300",
    description:
      "Cette réservation a été annulée. N'hésitez pas à en créer une nouvelle.",
  },
};

export function LookupSection({ latestCode }: LookupSectionProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  useEffect(() => {
    if (latestCode) {
      setCode(latestCode);
    }
  }, [latestCode]);

  async function runLookup(targetCode: string) {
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
      setError("Erreur réseau lors de la recherche. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusInfo = record
    ? STATUS_META[record.status] ?? {
        label: record.status,
        badgeClass: "bg-stone-100 text-stone-800 border-stone-300",
        description: "Statut enregistré dans notre système.",
      }
    : null;

  return (
    <section
      id="suivi"
      className="border-t border-[#171513]/10 bg-[#F1EAE0]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C2592E]">
            Suivi en Temps Réel
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#171513] sm:text-5xl">
            Consultez le statut de votre réservation
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5F5850] sm:text-base">
            Saisissez votre code{" "}
            <span className="font-semibold text-[#171513]">KAJ-2026-XXXX</span>{" "}
            pour vérifier instantanément la confirmation de votre table ou de
            votre visite galerie.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F5850]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
              aria-label="Code de référence de réservation"
              className="w-full rounded-full border border-[#171513]/18 bg-white py-3.5 pl-11 pr-5 text-sm font-medium uppercase tracking-wider text-[#171513] outline-none transition focus:border-[#C2592E]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171513] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#C2592E] disabled:opacity-50 cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Vérifier
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#5F5850]">
          <span>Essayer un code de démonstration :</span>
          <button
            type="button"
            onClick={() => void runLookup(SAMPLE_REFERENCE_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B8924A]/50 bg-white px-3.5 py-1 font-semibold text-[#171513] transition-colors hover:border-[#C2592E] hover:text-[#C2592E] cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-[#B8924A]" />
            {SAMPLE_REFERENCE_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-300 bg-white p-5 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {record && statusInfo && (
          <div className="mt-8 rounded-2xl border border-[#171513]/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#171513]/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5F5850]">
                  Référence confirmée
                </p>
                <p className="mt-1 font-editorial text-3xl font-bold text-[#171513]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${statusInfo.badgeClass}`}
              >
                {statusInfo.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-[#5F5850]">
              {statusInfo.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {record.customer_name && (
                <div className="rounded-xl bg-[#FAF7F2] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F5850]">
                    <User className="h-3.5 w-3.5 text-[#C2592E]" />
                    Invité
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#171513]">
                    {record.customer_name}
                  </p>
                </div>
              )}
              {record.scheduled_date && (
                <div className="rounded-xl bg-[#FAF7F2] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F5850]">
                    <Calendar className="h-3.5 w-3.5 text-[#C2592E]" />
                    Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#171513]">
                    {record.scheduled_date}
                  </p>
                </div>
              )}
              {record.scheduled_time && (
                <div className="rounded-xl bg-[#FAF7F2] p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F5850]">
                    <Clock className="h-3.5 w-3.5 text-[#C2592E]" />
                    Horaire
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#171513]">
                    {record.scheduled_time}
                  </p>
                </div>
              )}
            </div>

            {record.summary && (
              <div className="mt-4 rounded-xl border border-[#171513]/8 bg-[#FAF7F2] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F5850]">
                  Détails de l&apos;expérience
                </p>
                <p className="mt-1 text-sm text-[#171513]">{record.summary}</p>
                {typeof record.total_xaf === "number" &&
                  record.total_xaf > 0 && (
                    <p className="mt-2 font-editorial text-xl font-semibold text-[#C2592E]">
                      Montant estimé : {formatXaf(record.total_xaf)}
                    </p>
                  )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
