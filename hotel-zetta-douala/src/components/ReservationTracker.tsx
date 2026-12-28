"use client";

import { useState } from "react";
import {
  CalendarCheck2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import {
  DEMO_TRACKING_CODE,
  formatXaf,
  getStatusLabelFr,
} from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
}

function getStatusBadgeClasses(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-100 text-emerald-900 border-emerald-200";
    case "in_progress":
      return "bg-amber-100 text-amber-900 border-amber-200";
    case "ready":
      return "bg-sky-100 text-sky-900 border-sky-200";
    case "completed":
      return "bg-[#111827] text-[#FAF8F4] border-[#111827]";
    case "cancelled":
      return "bg-red-100 text-red-900 border-red-200";
    default:
      return "bg-[#F3EFE6] text-[#7C5A34] border-[#C59B5F]/40";
  }
}

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok || !payload.record) {
        setErrorMsg(
          payload.error || "Aucune réservation trouvée pour cette référence."
        );
        return;
      }
      setRecord(payload.record as TrackedRecord);
    } catch {
      setErrorMsg("Impossible de joindre le service de suivi pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  return (
    <section
      id="suivi"
      className="border-b border-[#7C5A34]/15 bg-[#FAF8F4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7C5A34]">
            Suivi en Temps Réel
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-medium text-[#111827] sm:text-5xl">
            Consultez le statut de votre réservation.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4B5563]">
            Saisissez votre référence{" "}
            <span className="font-mono font-semibold text-[#111827]">
              HZD-2026-XXXX
            </span>{" "}
            pour vérifier instantanément la confirmation et la préparation de
            votre chambre.
          </p>
        </div>

        <div className="mt-9 rounded-3xl border border-[#7C5A34]/20 bg-white p-6 shadow-lg shadow-[#111827]/5 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C5A34]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${DEMO_TRACKING_CODE}`}
                className="w-full rounded-full border border-[#7C5A34]/25 bg-[#FAF8F4] py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-[#111827] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition-colors hover:bg-[#1f2937] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#C59B5F]" />
                  <span>Recherche...</span>
                </>
              ) : (
                <span>Vérifier</span>
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6B7280]">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>Essayer un dossier exemple :</span>
            <button
              type="button"
              onClick={() => void lookupCode(DEMO_TRACKING_CODE)}
              className="rounded-full border border-[#C59B5F]/50 bg-[#FAF8F4] px-3 py-1 font-mono text-xs font-semibold text-[#7C5A34] transition-colors hover:bg-[#C59B5F] hover:text-[#111827]"
            >
              {DEMO_TRACKING_CODE}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-800">
              {errorMsg}
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#C59B5F]/35 bg-[#FAF8F4] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#7C5A34]/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C5A34]">
                    Référence confirmée
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#111827]">
                    {record.reference_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold ${getStatusBadgeClasses(
                    record.status
                  )}`}
                >
                  <CalendarCheck2 className="h-3.5 w-3.5" />
                  <span>{getStatusLabelFr(record.status)}</span>
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#6B7280]">Client</p>
                  <p className="mt-0.5 font-semibold text-[#111827]">
                    {record.customer_name || "Client Hotel Zetta"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Arrivée prévue</p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#111827]">
                    <Clock className="h-3.5 w-3.5 text-[#7C5A34]" />
                    <span>
                      {record.scheduled_date || "—"}
                      {record.scheduled_time ? ` à ${record.scheduled_time}` : ""}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Montant total</p>
                  <p className="mt-0.5 font-semibold text-[#7C5A34]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "—"}
                  </p>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-[#374151]">
                  <span className="font-semibold text-[#111827]">Détails : </span>
                  {record.summary}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
