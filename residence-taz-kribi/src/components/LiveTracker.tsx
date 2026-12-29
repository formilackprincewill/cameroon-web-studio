"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code: string;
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
  { label: string; description: string; badge: string; step: number }
> = {
  pending: {
    label: "En attente de confirmation",
    description:
      "Votre demande a bien été reçue par la réception de Mpalla et est en cours de vérification.",
    badge: "bg-[#F4E4C1] text-[#8C5B12]",
    step: 1,
  },
  confirmed: {
    label: "Réservation confirmée",
    description:
      "Votre chambre ou appartement vue mer est réservé et confirmé pour vos dates à Kribi.",
    badge: "bg-emerald-100 text-emerald-900",
    step: 2,
  },
  in_progress: {
    label: "Préparation / Séjour en cours",
    description:
      "Nos équipes préparent votre accueil ou vous souhaitent un merveilleux séjour à la Résidence TAZ.",
    badge: "bg-sky-100 text-sky-900",
    step: 3,
  },
  ready: {
    label: "Chambre prête pour Check-in",
    description:
      "Votre hébergement est prêt ! Présentez-vous à la réception de Mpalla dès votre arrivée.",
    badge: "bg-[#0B4F6C] text-[#FAF8F4]",
    step: 3,
  },
  completed: {
    label: "Séjour terminé",
    description:
      "Merci d'avoir séjourné à la Résidence Hôtelière TAZ. Au plaisir de vous revoir à Kribi !",
    badge: "bg-[#111827] text-[#FAF8F4]",
    step: 4,
  },
  cancelled: {
    label: "Annulée",
    description:
      "Cette réservation a été annulée. Contactez notre réception pour reprogrammer votre séjour.",
    badge: "bg-red-100 text-red-800",
    step: 0,
  },
};

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            `Aucune réservation trouvée pour la référence « ${cleaned} ».`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Erreur réseau lors de la vérification du code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runLookup(code);
  }

  const meta = record
    ? STATUS_META[record.status] || STATUS_META.pending
    : null;

  return (
    <section id="suivi" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#0B4F6C]/15 bg-white p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D49A3A]">
              Suivi en Temps Réel
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#111827]">
              Suivre l&apos;état de votre réservation
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#111827]/70">
              Saisissez votre code de réservation{" "}
              <span className="font-semibold text-[#0B4F6C]">
                TAZ-2026-XXXX
              </span>{" "}
              pour consulter instantanément son statut auprès de notre réception.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B4F6C]/60" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${SAMPLE_BOOKING_CODE}`}
                className="w-full rounded-full border border-[#0B4F6C]/25 bg-[#FAF8F4] py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-[#111827] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#111827]/40 focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
              />
            </div>
            <button
              type="submit"
              disabled={loading || code.trim().length < 4}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B4F6C] px-7 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#07384D] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CalendarCheck2 className="h-4 w-4 text-[#F4D28E]" />
              )}
              <span>Vérifier</span>
            </button>
          </form>

          {/* One-click Demo Code */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#111827]/65">
            <span>Tester avec un code exemple :</span>
            <button
              type="button"
              onClick={() => runLookup(SAMPLE_BOOKING_CODE)}
              className="inline-flex items-center gap-1 rounded-full border border-[#D49A3A]/50 bg-[#F4E4C1]/40 px-3 py-1 font-semibold text-[#0B4F6C] transition-colors hover:bg-[#F4E4C1]"
            >
              <Sparkles className="h-3 w-3 text-[#D49A3A]" />
              {SAMPLE_BOOKING_CODE}
            </button>
          </div>

          {errorMsg && (
            <div className="mx-auto mt-6 flex max-w-xl items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {record && meta && (
            <div className="mt-8 rounded-2xl border border-[#0B4F6C]/15 bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0B4F6C]/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]">
                    Référence confirmée
                  </p>
                  <p className="font-editorial mt-0.5 text-2xl font-semibold text-[#111827]">
                    {record.reference_code}
                  </p>
                  {record.customer_name && (
                    <p className="mt-1 text-sm text-[#111827]/75">
                      Titulaire :{" "}
                      <span className="font-medium text-[#111827]">
                        {record.customer_name}
                      </span>
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${meta.badge}`}
                >
                  {record.status === "cancelled" ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : record.status === "pending" ? (
                    <Clock className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {meta.label}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#111827]/80">
                {meta.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-white p-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#111827]/55">Détails du séjour</p>
                  <p className="mt-1 font-medium text-[#111827]">
                    {record.summary || "Séjour Résidence Hôtelière TAZ"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#111827]/55">Arrivée prévue</p>
                  <p className="mt-1 font-medium text-[#111827]">
                    {record.scheduled_date || "—"}
                    {record.scheduled_time ? ` à ${record.scheduled_time}` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#111827]/55">Montant estimé</p>
                  <p className="font-editorial mt-1 text-lg font-semibold text-[#0B4F6C]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
