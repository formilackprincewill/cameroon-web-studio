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
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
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
    badgeClass: "bg-[#F7E8D4] text-[#B3812D]",
    step: 1,
  },
  confirmed: {
    label: "Réservation confirmée",
    badgeClass: "bg-[#E6F6F4] text-[#0D9488]",
    step: 2,
  },
  in_progress: {
    label: "Séjour en cours",
    badgeClass: "bg-sky-100 text-sky-900",
    step: 3,
  },
  ready: {
    label: "Chambre prête",
    badgeClass: "bg-emerald-100 text-emerald-900",
    step: 3,
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "bg-[#0E294B] text-[#FAF7F2]",
    step: 4,
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-100 text-red-800",
    step: 0,
  },
};

export function BookingTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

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
        setError(data.error || "Réservation introuvable.");
        return;
      }
      setRecord(data.record as LookupRecord);
    } catch {
      setError("Erreur réseau lors de la vérification du code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runLookup(code);
  }

  const statusMeta =
    STATUS_LABELS[record?.status ?? "pending"] ?? STATUS_LABELS.pending;

  return (
    <section
      id="suivi"
      className="border-y border-[#0E294B]/10 bg-[#F2EBE0]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0D9488]">
            Suivi en Temps Réel
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0E294B] sm:text-4xl">
            Vérifiez l&apos;état de votre réservation.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#0E294B]/75">
            Saisissez votre code{" "}
            <span className="font-semibold text-[#0E294B]">MPD-2026-XXXX</span>{" "}
            pour consulter instantanément la confirmation de notre réception.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E294B]/45" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Ex. ${SAMPLE_BOOKING_CODE}`}
              className="w-full rounded-full border border-[#0E294B]/15 bg-white py-3.5 pl-11 pr-5 text-sm font-medium uppercase tracking-wider text-[#0E294B] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading || code.trim().length < 4}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E294B] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#081A31] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4 text-[#D4A045]" />
            )}
            Rechercher
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#0E294B]/70">
          <span>Tester avec une réservation exemple :</span>
          <button
            type="button"
            onClick={() => runLookup(SAMPLE_BOOKING_CODE)}
            className="inline-flex items-center gap-1 rounded-full border border-[#0D9488]/30 bg-white px-3 py-1 font-semibold text-[#0D9488] transition-colors hover:bg-[#E6F6F4]"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_BOOKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-8 rounded-3xl border border-[#0E294B]/12 bg-white p-6 shadow-lg shadow-[#0E294B]/5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#0E294B]/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E294B]/55">
                  Code de réservation
                </p>
                <p className="font-editorial mt-1 text-2xl font-bold text-[#0E294B]">
                  {record.reference_code || code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>
            </div>

            {statusMeta.step > 0 && (
              <div className="mt-5 grid grid-cols-4 gap-2">
                {["Reçue", "Confirmée", "En séjour", "Terminée"].map(
                  (label, idx) => {
                    const reached = idx + 1 <= statusMeta.step;
                    return (
                      <div key={label} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            reached ? "bg-[#0D9488]" : "bg-[#0E294B]/10"
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            reached ? "text-[#0E294B]" : "text-[#0E294B]/45"
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            )}

            <div className="mt-6 grid gap-4 rounded-2xl bg-[#FAF7F2] p-5 text-sm sm:grid-cols-2">
              {record.customer_name && (
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 text-[#0D9488]" />
                  <div>
                    <p className="text-xs text-[#0E294B]/60">Client</p>
                    <p className="font-semibold text-[#0E294B]">
                      {record.customer_name}
                    </p>
                  </div>
                </div>
              )}
              {record.scheduled_date && (
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#0D9488]" />
                  <div>
                    <p className="text-xs text-[#0E294B]/60">Date d&apos;arrivée</p>
                    <p className="font-semibold text-[#0E294B]">
                      {record.scheduled_date}
                      {record.scheduled_time ? ` · ${record.scheduled_time}` : ""}
                    </p>
                  </div>
                </div>
              )}
              {record.summary && (
                <div className="sm:col-span-2">
                  <p className="text-xs text-[#0E294B]/60">Détails du séjour</p>
                  <p className="mt-0.5 font-medium text-[#0E294B]">
                    {record.summary}
                  </p>
                </div>
              )}
              {typeof record.total_xaf === "number" && (
                <div className="flex items-center justify-between border-t border-[#0E294B]/10 pt-3 sm:col-span-2">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#0E294B]/65">
                    <Clock className="h-3.5 w-3.5 text-[#D4A045]" />
                    Montant total
                  </span>
                  <span className="font-editorial text-xl font-bold text-[#0E294B]">
                    {formatXaf(record.total_xaf)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
