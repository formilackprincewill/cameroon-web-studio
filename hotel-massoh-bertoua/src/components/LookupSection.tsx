"use client";

import { useState } from "react";
import {
  Calendar,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import {
  buildWhatsAppUrl,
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

  const performLookup = async (rawCode: string) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Veuillez saisir votre code de réservation.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const data = await response.json();

      if (!response.ok || !data.found || !data.record) {
        setErrorMsg(
          data.error ||
            `Aucune réservation trouvée pour le code « ${cleaned} ».`
        );
        return;
      }

      setRecord(data.record);
    } catch {
      setErrorMsg(
        "Impossible de joindre le serveur de suivi pour le moment. Réessayez ou appelez la réception."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void performLookup(code);
  };

  const handleDemoLookup = () => {
    setCode(HOTEL_INFO.demoLookupCode);
    void performLookup(HOTEL_INFO.demoLookupCode);
  };

  const statusMeta = record ? getBookingStatusMeta(record.status) : null;

  return (
    <section
      id="suivi"
      className="border-t border-[#132238]/10 bg-[#FAF8F4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
            Suivi en Temps Réel
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#132238] sm:text-5xl">
            Consultez le statut de votre réservation
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#132238]/75 sm:text-base">
            Saisissez votre référence{" "}
            <span className="font-semibold text-[#132238]">HMA-2027-XXXX</span>{" "}
            pour vérifier instantanément la confirmation de votre chambre auprès
            de notre réception à Nkolbikon.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#132238]/10 bg-white p-6 shadow-md sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-[#C59B5F]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Ex. ${HOTEL_INFO.demoLookupCode}`}
                aria-label="Code de réservation"
                className="w-full rounded-full border border-[#132238]/15 bg-[#FAF8F4] py-3.5 pl-12 pr-4 font-mono text-sm uppercase tracking-wider text-[#132238] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#132238] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition-all hover:bg-[#1E4631] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Vérifier mon dossier"
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#132238]/65">
            <span>Vous souhaitez tester le suivi en un clic ?</span>
            <button
              type="button"
              onClick={handleDemoLookup}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#C59B5F]/10 px-3.5 py-1.5 font-semibold text-[#8A6530] transition-colors hover:bg-[#C59B5F]/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Tester le dossier démo : {HOTEL_INFO.demoLookupCode}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          {record && statusMeta && (
            <div className="mt-6 rounded-2xl border border-[#132238]/12 bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#132238]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#132238]/55">
                    Dossier trouvé
                  </p>
                  <p className="font-mono text-xl font-bold tracking-wider text-[#132238]">
                    {record.booking_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
                >
                  {statusMeta.label}
                </span>
              </div>

              <div className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs text-[#132238]/60">Titulaire</p>
                    <p className="font-semibold text-[#132238]">
                      {record.customer_name}
                    </p>
                    <p className="text-xs text-[#132238]/65">
                      {record.quantity_or_guests} personne
                      {record.quantity_or_guests > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs text-[#132238]/60">Séjour</p>
                    <p className="font-semibold text-[#132238]">
                      {formatFrenchDate(record.scheduled_date)} →{" "}
                      {formatFrenchDate(record.end_date)}
                    </p>
                    <p className="text-xs text-[#132238]/65">
                      {record.selection_title}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs text-[#132238]/60">Montant total</p>
                  <p className="font-editorial text-2xl font-bold text-[#1E4631]">
                    {formatXaf(record.total_xaf)}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      `Bonjour la réception d'Hotel Massoh, je vous contacte au sujet de ma réservation ${record.booking_code} (${record.customer_name}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#132238] underline decoration-[#C59B5F] underline-offset-4 hover:text-[#1E4631]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#1E4631]" />
                    Écrire à la réception
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
