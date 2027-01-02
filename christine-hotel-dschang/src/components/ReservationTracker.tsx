"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import {
  BUSINESS_NAME,
  DEMO_LOOKUP_CODE,
  buildWhatsAppUrl,
  formatXaf,
} from "@/lib/hotel-data";

interface LookupRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_LABELS: Record<
  string,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  checked_in: {
    label: "Client enregistré (Check-in)",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "bg-slate-200 text-slate-800 border-slate-300",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
  },
};

export function ReservationTracker() {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  const runLookup = async (lookupCode: string) => {
    const trimmed = lookupCode.trim().toUpperCase();
    if (!trimmed) {
      setError(`Saisissez un code de réservation (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }

    setCode(trimmed);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error || "Aucune réservation trouvée pour cette référence."
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setError("Erreur réseau lors de la consultation. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(code);
  };

  const statusMeta = record
    ? STATUS_LABELS[record.status] ?? {
        label: record.status,
        badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
      }
    : null;

  return (
    <section
      id="suivi"
      className="py-20 bg-[#F1EFE9] border-t border-[#14213D]/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A3412] mb-3">
            <span className="h-px w-6 bg-[#C59B5F]" />
            Suivi en Temps Réel
            <span className="h-px w-6 bg-[#C59B5F]" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#14213D]">
            Suivre votre Réservation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#14213D]/75">
            Entrez votre code de référence (format{" "}
            <span className="font-mono font-semibold text-[#14213D]">
              CHD-2027-XXXX
            </span>
            ) pour consulter l&apos;état de votre chambre en direct.
          </p>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-6 sm:p-8 shadow-lg border border-[#14213D]/10">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#14213D]/45 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                aria-label="Code de réservation"
                className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 pl-11 pr-4 py-3.5 text-sm font-mono uppercase tracking-wider text-[#14213D] placeholder:normal-case placeholder:font-sans placeholder:tracking-normal focus:outline-none focus:border-[#9A3412]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] hover:bg-[#0E182E] disabled:opacity-60 text-[#F9F8F5] font-semibold px-6 py-3.5 text-sm transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Vérifier"
              )}
            </button>
          </form>

          {/* One-click Demo Button */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#14213D]/65">
            <span>Vous souhaitez tester le suivi en direct ?</span>
            <button
              type="button"
              onClick={() => void runLookup(DEMO_LOOKUP_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F9F8F5] hover:bg-[#C59B5F]/20 border border-[#C59B5F]/50 px-3.5 py-1.5 font-mono font-semibold text-[#14213D] transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#9A3412]" />
              Tester la démo : {DEMO_LOOKUP_CODE}
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3.5 text-sm text-rose-800">
              {error}
            </div>
          )}

          {record && statusMeta && (
            <div className="mt-6 rounded-2xl bg-[#F9F8F5] border border-[#14213D]/12 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#14213D]/10">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#14213D]/55">
                    Référence dossier
                  </p>
                  <p className="font-mono text-xl font-bold text-[#14213D]">
                    {record.reference_code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusMeta.label}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <User className="h-4 w-4 text-[#9A3412] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#14213D]/55">Titulaire</p>
                    <p className="font-semibold text-[#14213D]">
                      {record.customer_name}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-[#9A3412] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#14213D]/55">Date d&apos;arrivée</p>
                    <p className="font-semibold text-[#14213D]">
                      {record.scheduled_date || "À confirmer"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#9A3412] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#14213D]/55">Heure prévue</p>
                    <p className="font-semibold text-[#14213D]">
                      {record.scheduled_time || "14:00"}
                    </p>
                  </div>
                </div>
              </div>

              {record.summary && (
                <div className="rounded-xl bg-white border border-[#14213D]/10 px-4 py-3 text-sm text-[#14213D]/85">
                  {record.summary}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {typeof record.total_xaf === "number" && (
                  <div>
                    <p className="text-xs text-[#14213D]/55">Montant estimé</p>
                    <p className="font-display text-2xl font-semibold text-[#9A3412]">
                      {formatXaf(record.total_xaf)}
                    </p>
                  </div>
                )}

                <a
                  href={buildWhatsAppUrl(
                    `Bonjour ${BUSINESS_NAME}, je fais le suivi de ma réservation ${record.reference_code} (${record.customer_name}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] hover:bg-[#9A3412] text-white text-xs font-semibold px-4 py-2.5 transition-colors"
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
