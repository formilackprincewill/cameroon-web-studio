"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  Loader2,
  Search,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  formatFrenchDate,
  formatXaf,
  getStatusMeta,
  HOTEL_INFO,
} from "@/lib/hotel-data";
import type { StudioRecord } from "@/lib/types";

export default function LookupSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<StudioRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Veuillez saisir votre code de réservation.");
      return;
    }

    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = await response.json();
      if (!response.ok || !data.found || !data.record) {
        setErrorMsg(
          data.error ||
            `Aucun dossier trouvé pour le code « ${cleaned} ». Essayez ${HOTEL_INFO.demoLookupCode}.`
        );
        return;
      }
      setRecord(data.record as StudioRecord);
    } catch {
      setErrorMsg("Impossible de joindre le service de suivi actuellement.");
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
      className="scroll-mt-24 border-y border-[#0D2620]/10 bg-[#0D2620] py-20 text-[#FAF9F6]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DFC394]">
            Suivi de Réservation en Temps Réel
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            Vérifiez le statut de votre séjour
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#FAF9F6]/75 sm:text-base">
            Entrez la référence remise lors de votre réservation directe pour consulter
            la confirmation de notre réception en temps réel.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DFC394]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${HOTEL_INFO.demoLookupCode}`}
              aria-label="Code de réservation"
              className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-white placeholder:text-white/45 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/35"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B5F] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0D2620] transition hover:bg-[#DFC394] disabled:opacity-65"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Recherche...
              </>
            ) : (
              "Consulter"
            )}
          </button>
        </form>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => void runLookup(HOTEL_INFO.demoLookupCode)}
            className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white/5 px-4 py-2 text-xs font-medium text-[#DFC394] transition hover:bg-white/12"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Tester le dossier démo :{" "}
            <span className="font-mono font-semibold text-white">
              {HOTEL_INFO.demoLookupCode}
            </span>
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mx-auto mt-6 max-w-2xl rounded-2xl border border-rose-300/30 bg-rose-950/50 px-5 py-4 text-center text-sm text-rose-100"
          >
            {errorMsg}
          </div>
        )}

        {record && statusMeta && (
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl bg-[#FAF9F6] p-6 text-[#1E293B] shadow-2xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0D2620]/10 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                  Référence Dossier
                </p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-[#0D2620]">
                  {record.booking_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                <CalendarCheck2 className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-[#1E293B]/60">
                  <UserCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                  Titulaire de la réservation
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#0D2620]">
                  {record.customer_name}
                </dd>
                <dd className="text-xs text-[#1E293B]/70">{record.customer_phone}</dd>
              </div>

              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                <dt className="text-xs font-medium text-[#1E293B]/60">
                  Catégorie &amp; Durée
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#0D2620]">
                  {record.selection_title}
                </dd>
                <dd className="text-xs text-[#1E293B]/70">
                  {record.quantity_or_guests} personne
                  {record.quantity_or_guests > 1 ? "s" : ""}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                <dt className="text-xs font-medium text-[#1E293B]/60">
                  Dates prévues
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#0D2620]">
                  {formatFrenchDate(record.scheduled_date)} →{" "}
                  {formatFrenchDate(record.end_date)}
                </dd>
                <dd className="text-xs text-[#1E293B]/70">
                  Check-in dès {record.scheduled_time || HOTEL_INFO.checkInTime}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                <dt className="text-xs font-medium text-[#1E293B]/60">
                  Montant estimé
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-[#0D2620]">
                  {formatXaf(record.total_xaf)}
                </dd>
                <dd className="text-xs text-[#1E293B]/70">
                  Règlement à la réception · {HOTEL_INFO.shortName}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
