"use client";

import { useState } from "react";
import { Calendar, Loader2, Search, Sparkles } from "lucide-react";
import {
  SAMPLE_BOOKING_CODE,
  formatXaf,
  getStatusMeta,
} from "@/lib/hotel";

interface LookupRecord {
  reference_code: string;
  status: string;
  customer_name: string;
  scheduled_date: string | null;
  scheduled_time: string | null;
  total_xaf: number;
  summary: string;
  created_at?: string;
}

export default function BookingTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) {
      setErrorMsg("Veuillez saisir votre référence de réservation.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`,
        { method: "GET" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Aucune réservation trouvée avec cette référence."
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Impossible de vérifier la réservation pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusMeta = record ? getStatusMeta(record.status) : null;

  return (
    <section
      id="suivi"
      className="border-b border-gold/20 bg-ivory py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-bronze">
            Suivi en Direct
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-royal sm:text-5xl">
            Consultez l&apos;état de votre réservation
          </h2>
          <p className="mt-3 text-sm text-royal/75 sm:text-base">
            Saisissez votre référence (ex.{" "}
            <button
              type="button"
              onClick={() => {
                setCode(SAMPLE_BOOKING_CODE);
                void runLookup(SAMPLE_BOOKING_CODE);
              }}
              className="font-semibold text-bronze underline decoration-gold underline-offset-4 hover:text-royal"
            >
              {SAMPLE_BOOKING_CODE}
            </button>
            ) pour vérifier la confirmation de notre réception.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-gold/30 bg-white p-3 shadow-sm sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bronze" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Entrez votre code (ex. ${SAMPLE_BOOKING_CODE})`}
              className="w-full rounded-xl bg-ivory/60 py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-royal placeholder:normal-case placeholder:tracking-normal placeholder:text-royal/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-royal-soft disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-gold" />
                Recherche...
              </>
            ) : (
              "Vérifier le statut"
            )}
          </button>
        </form>

        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_BOOKING_CODE);
              void runLookup(SAMPLE_BOOKING_CODE);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-bronze hover:text-royal"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Tester avec une réservation exemple ({SAMPLE_BOOKING_CODE})
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-2xl border border-rose-300 bg-rose-50 px-5 py-4 text-center text-sm text-rose-800">
            {errorMsg}
          </div>
        )}

        {record && statusMeta && (
          <div className="mt-8 rounded-3xl border border-gold/35 bg-white p-6 shadow-lg shadow-royal/5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-gold/20 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                  Dossier de réservation
                </p>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-royal">
                  {record.reference_code}
                </h3>
              </div>
              <span
                className={`inline-flex items-center self-start rounded-full px-4 py-1.5 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                {statusMeta.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-royal/75">
              {statusMeta.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-ivory-soft/75 p-5 text-sm sm:grid-cols-3">
              <div>
                <span className="text-xs uppercase tracking-wider text-bronze">
                  Titulaire
                </span>
                <p className="mt-1 font-semibold text-royal">
                  {record.customer_name}
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-bronze">
                  Date d&apos;arrivée
                </span>
                <p className="mt-1 inline-flex items-center gap-1.5 font-semibold text-royal">
                  <Calendar className="h-3.5 w-3.5 text-bronze" />
                  {record.scheduled_date || "À confirmer"}
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-bronze">
                  Montant estimé
                </span>
                <p className="mt-1 font-serif text-xl font-bold text-royal">
                  {formatXaf(Number(record.total_xaf || 0))}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-gold/20 bg-ivory/60 px-4 py-3 text-sm text-royal/85">
              <strong className="font-semibold text-royal">Détails : </strong>
              {record.summary}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
