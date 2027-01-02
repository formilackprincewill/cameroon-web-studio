"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_LOOKUP_CODE,
  buildWhatsAppUrl,
  formatXaf,
} from "@/lib/hotel-data";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string | null;
}

const STATUS_LABELS: Record<string, { label: string; style: string }> = {
  pending: {
    label: "En attente de confirmation",
    style: "border-amber-300 bg-amber-50 text-amber-900",
  },
  confirmed: {
    label: "Confirmée par la réception",
    style: "border-emerald-300 bg-emerald-50 text-emerald-900",
  },
  completed: {
    label: "Séjour honoré",
    style: "border-sky-300 bg-sky-50 text-sky-900",
  },
  cancelled: {
    label: "Annulée",
    style: "border-rose-300 bg-rose-50 text-rose-900",
  },
};

export default function LookupSection() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupByCode(rawCode: string) {
    const cleanCode = rawCode.trim().toUpperCase();
    if (!cleanCode) {
      setError(`Veuillez saisir un code de référence (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleanCode)}`
      );
      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok || !payload?.record) {
        setError(
          payload?.error ??
            `Aucune réservation trouvée pour le code « ${cleanCode} ».`
        );
        return;
      }

      setRecord(payload.record as LookupRecord);
    } catch {
      setError("Impossible de joindre le service de suivi pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupByCode(code);
  }

  function handleTryDemo() {
    setCode(DEMO_LOOKUP_CODE);
    void lookupByCode(DEMO_LOOKUP_CODE);
  }

  const statusMeta =
    STATUS_LABELS[(record?.status ?? "pending").toLowerCase()] ??
    STATUS_LABELS.pending;

  return (
    <section
      id="suivi-reservation"
      className="border-y border-[#10213A]/10 bg-[#F2EFE9]/80 py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7F1D1D]">
            Suivi en Direct
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#10213A] sm:text-4xl">
            Vérifier l&apos;état de votre réservation
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4C5A6E]">
            Saisissez votre code de référence (format{" "}
            <span className="font-mono font-semibold text-[#10213A]">
              HCB-2027-XXXX
            </span>
            ) pour consulter instantanément le statut de votre séjour auprès de
            notre réception.
          </p>
        </div>

        <div className="editorial-card mt-8 rounded-2xl p-6 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                aria-label="Code de réservation"
                className="w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] py-3.5 pl-11 pr-4 font-mono text-sm font-semibold tracking-wider text-[#10213A] placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#10213A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193052] disabled:opacity-65"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Rechercher"
              )}
            </button>
          </form>

          {/* One-click Demo Button */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6778]">
            <span>Besoin de tester le suivi instantané ?</span>
            <button
              type="button"
              onClick={handleTryDemo}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#C59B5F]/12 px-3.5 py-1.5 font-semibold text-[#10213A] transition hover:bg-[#C59B5F]/25"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#7F1D1D]" />
              Tester le code démo :{" "}
              <span className="font-mono">{DEMO_LOOKUP_CODE}</span>
            </button>
          </div>

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#10213A]/12 bg-[#F9F8F5] p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B6778]">
                    Dossier trouvé
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#10213A]">
                    {record.reference_code ?? code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.style}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusMeta.label}
                </span>
              </div>

              <div className="mt-5 grid gap-4 border-t border-[#10213A]/10 pt-4 text-sm sm:grid-cols-2">
                {record.customer_name && (
                  <div>
                    <p className="text-xs text-[#5B6778]">Titulaire</p>
                    <p className="font-semibold text-[#10213A]">
                      {record.customer_name}
                    </p>
                  </div>
                )}
                {typeof record.total_xaf === "number" && (
                  <div>
                    <p className="text-xs text-[#5B6778]">Montant estimé</p>
                    <p className="font-semibold text-[#7F1D1D]">
                      {formatXaf(record.total_xaf)}
                    </p>
                  </div>
                )}
                {record.scheduled_date && (
                  <div className="flex items-center gap-2 text-[#10213A]">
                    <Calendar className="h-4 w-4 text-[#C59B5F]" />
                    <span>Arrivée : {record.scheduled_date}</span>
                  </div>
                )}
                {record.scheduled_time && (
                  <div className="flex items-center gap-2 text-[#10213A]">
                    <Clock className="h-4 w-4 text-[#C59B5F]" />
                    <span>Heure prévue : {record.scheduled_time}</span>
                  </div>
                )}
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl bg-white px-4 py-3 text-sm text-[#10213A]">
                  <span className="font-semibold">Détails : </span>
                  {record.summary}
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <a
                  href={buildWhatsAppUrl(
                    `Bonjour ${BUSINESS_NAME}, je souhaite échanger au sujet de ma réservation ${
                      record.reference_code ?? code
                    }.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1F7A4D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#19633E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contacter la réception sur WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
