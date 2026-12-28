"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/fleet";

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
  { label: string; description: string; badgeClass: string; step: number }
> = {
  pending: {
    label: "En attente de confirmation",
    description:
      "Votre dossier est enregistré. Notre régulateur de Bonapriso vérifie la disponibilité du véhicule et du chauffeur.",
    badgeClass: "border-amber-400/40 bg-amber-400/15 text-amber-300",
    step: 1,
  },
  confirmed: {
    label: "Réservation confirmée",
    description:
      "Votre véhicule et votre chauffeur VIP sont officiellement réservés pour la date convenue.",
    badgeClass: "border-sky-400/40 bg-sky-400/15 text-sky-300",
    step: 2,
  },
  in_progress: {
    label: "En cours / Véhicule en service",
    description:
      "Le véhicule est actuellement déployé ou en route vers votre point de prise en charge.",
    badgeClass: "border-[#C69C6D]/50 bg-[#C69C6D]/20 text-[#DBB78D]",
    step: 3,
  },
  completed: {
    label: "Prestation terminée",
    description:
      "Merci d'avoir choisi Gracia's Auto. Votre facture est disponible sur simple demande.",
    badgeClass: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
    step: 4,
  },
  cancelled: {
    label: "Réservation annulée",
    description:
      "Ce dossier a été annulé. Contactez notre conciergerie pour replanifier.",
    badgeClass: "border-rose-400/40 bg-rose-400/15 text-rose-300",
    step: 0,
  },
};

const STEPS = ["Reçue", "Confirmée", "En service", "Terminée"];

export function LiveTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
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
      if (!res.ok || !payload.ok || !payload.record) {
        setErrorMsg(
          payload.error ||
            `Aucune réservation trouvée pour le code « ${cleaned} ».`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Erreur de connexion lors de la recherche.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusInfo = record
    ? (STATUS_META[record.status] ?? STATUS_META.pending)
    : null;

  return (
    <section
      id="suivi"
      className="border-b border-white/10 bg-[#0B0F17] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C69C6D]">
            Suivi en Temps Réel
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Vérifiez le Statut de Votre Réservation
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#94A3B8]">
            Saisissez votre référence{" "}
            <span className="font-mono text-[#DBB78D]">GRA-2026-XXXX</span> pour
            consulter l&apos;état d&apos;avancement de votre dossier en direct.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="obsidian-card mt-8 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${SAMPLE_BOOKING_CODE}`}
              className="w-full rounded-xl border border-white/15 bg-[#0B0F17] py-3 pl-10 pr-4 font-mono text-sm uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C69C6D] px-6 py-3 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#DBB78D] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Rechercher
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#94A3B8]">
          <span>Tester le suivi en direct avec un dossier exemple :</span>
          <button
            type="button"
            onClick={() => void lookupCode(SAMPLE_BOOKING_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C69C6D]/40 bg-[#161D2B] px-3 py-1 font-mono text-[#DBB78D] transition hover:border-[#C69C6D] hover:bg-[#C69C6D]/15"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_BOOKING_CODE}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-center text-sm text-rose-200">
            {errorMsg}
          </div>
        )}

        {record && statusInfo && (
          <div className="obsidian-card mt-8 rounded-2xl border-[#C69C6D]/40 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
                  Dossier Gracia&apos;s Auto
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#C69C6D]">
                  {record.reference_code}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:self-auto ${statusInfo.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusInfo.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-[#E2E8F0]/85">
              {statusInfo.description}
            </p>

            {/* Progress steps */}
            {statusInfo.step > 0 && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STEPS.map((label, idx) => {
                  const active = idx + 1 <= statusInfo.step;
                  return (
                    <div key={label} className="text-center">
                      <div
                        className={`h-1.5 rounded-full ${
                          active ? "bg-[#C69C6D]" : "bg-white/10"
                        }`}
                      />
                      <p
                        className={`mt-2 text-[11px] font-medium ${
                          active ? "text-[#DBB78D]" : "text-[#64748B]"
                        }`}
                      >
                        {label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#0B0F17]/80 p-4 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#94A3B8]">Client</p>
                <p className="mt-1 font-medium text-white">
                  {record.customer_name || "Client VIP"}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-xs text-[#94A3B8]">
                  <Calendar className="h-3 w-3 text-[#C69C6D]" />
                  Date &amp; heure
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-medium text-white">
                  <span>{record.scheduled_date || "À confirmer"}</span>
                  {record.scheduled_time && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                      <Clock className="h-3 w-3" />
                      {record.scheduled_time}
                    </span>
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#94A3B8]">Montant</p>
                <p className="mt-1 font-display text-lg font-semibold text-[#C69C6D]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Sur devis"}
                </p>
              </div>
            </div>

            {record.summary && (
              <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
                <strong className="text-[#E2E8F0]">Détail :</strong>{" "}
                {record.summary}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
