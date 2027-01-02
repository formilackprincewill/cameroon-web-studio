"use client";

import { useState } from "react";
import {
  CalendarCheck,
  Search,
  Sparkles,
  UserCheck,
  Wallet,
} from "lucide-react";
import {
  formatFrenchDate,
  formatXaf,
  getBookingStatusMeta,
  HOTEL_INFO,
} from "@/lib/hotel-data";
import type { StudioRecord } from "@/lib/types";

export function LookupSection() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function executeLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Veuillez saisir votre code de réservation (ex. BHE-2027-8801).");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.found || !data.record) {
        setErrorMsg(
          data.error ||
            `Aucune réservation trouvée pour le code « ${cleaned} ».`
        );
        return;
      }
      setRecord(data.record);
    } catch {
      setErrorMsg(
        "Impossible de joindre le service de suivi. Veuillez réessayer dans un instant."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void executeLookup(code);
  }

  function handleDemoLookup() {
    setCode(HOTEL_INFO.demoLookupCode);
    void executeLookup(HOTEL_INFO.demoLookupCode);
  }

  const statusMeta = record ? getBookingStatusMeta(record.status) : null;

  return (
    <section
      id="suivi"
      className="scroll-mt-20 border-y border-gold/20 bg-pine py-20 text-cream sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Suivi en Temps Réel
          </span>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-cream sm:text-5xl">
            Vérifiez le statut de votre réservation
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream/75 sm:text-base">
            Saisissez votre référence de séjour (format{" "}
            <span className="font-mono text-gold-light">BHE-2027-XXXX</span>)
            pour consulter l&apos;état de confirmation mis à jour par notre
            réception.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gold" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Ex. ${HOTEL_INFO.demoLookupCode}`}
              aria-label="Code de réservation"
              className="w-full rounded-sm border border-gold/35 bg-pine-light py-3.5 pr-4 pl-11 font-mono text-sm tracking-wider text-cream placeholder:text-cream/45 focus:border-gold focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-pine uppercase transition hover:bg-gold-light disabled:opacity-60"
          >
            {loading ? "Recherche..." : "Consulter"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={handleDemoLookup}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-pine-light/80 px-4 py-1.5 text-xs text-gold-light transition hover:border-gold hover:text-cream"
          >
            <span>Tester avec le dossier démo :</span>
            <strong className="font-mono tracking-wider text-gold">
              {HOTEL_INFO.demoLookupCode}
            </strong>
          </button>
        </div>

        {errorMsg && (
          <div className="mx-auto mt-7 max-w-2xl rounded-sm border border-rose-400/35 bg-rose-950/40 px-5 py-4 text-center text-sm text-rose-100">
            {errorMsg}
          </div>
        )}

        {record && statusMeta && (
          <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-sm border border-gold/40 bg-cream text-ink shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cocoa/12 bg-cream-dark px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-cocoa uppercase">
                  Dossier Bengo Hotel
                </p>
                <p className="font-mono text-lg font-bold tracking-wider text-pine">
                  {record.booking_code}
                </p>
              </div>
              <span
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.classes}`}
              >
                {statusMeta.label}
              </span>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-[11px] tracking-wider text-cocoa/70 uppercase">
                    Client
                  </p>
                  <p className="mt-0.5 font-semibold text-pine">
                    {record.customer_name}
                  </p>
                  <p className="text-xs text-ink/70">
                    {record.quantity_or_guests} personne
                    {record.quantity_or_guests > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-[11px] tracking-wider text-cocoa/70 uppercase">
                    Dates du Séjour
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-pine">
                    {formatFrenchDate(record.scheduled_date)}
                  </p>
                  {record.end_date && (
                    <p className="text-xs text-ink/70">
                      au {formatFrenchDate(record.end_date)}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-[11px] tracking-wider text-cocoa/70 uppercase">
                    Montant Estimé
                  </p>
                  <p className="mt-0.5 font-editorial text-2xl font-bold text-pine">
                    {formatXaf(record.total_xaf)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cocoa/12 bg-white px-6 py-4 text-xs text-ink/75">
              <span>
                Prestation :{" "}
                <strong className="text-pine">{record.selection_title}</strong>
              </span>
              <span>
                Réception 24h/24 :{" "}
                <strong className="text-pine">{HOTEL_INFO.phonePrimary}</strong>
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
