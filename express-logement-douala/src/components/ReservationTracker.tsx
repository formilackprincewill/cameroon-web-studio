"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileSearch,
  KeyRound,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatXaf } from "@/lib/catalog";

interface TrackedRecord {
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
  { label: string; badge: string; step: number; note: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badge: "bg-amber-100 text-amber-900 border-amber-200",
    step: 1,
    note: "Notre équipe vérifie la disponibilité exacte et vous confirme sous peu.",
  },
  confirmed: {
    label: "Séjour confirmé",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
    step: 2,
    note: "Votre appartement est bloqué à votre nom. Notre conciergerie vous contactera avant l'arrivée.",
  },
  in_progress: {
    label: "Préparation du logement",
    badge: "bg-sky-100 text-sky-900 border-sky-200",
    step: 3,
    note: "Contrôle climatisation, linge hôtelier et préparation des clés en cours.",
  },
  ready: {
    label: "Prêt pour check-in",
    badge: "bg-[#0F6E56] text-white border-[#0F6E56]",
    step: 4,
    note: "Votre résidence est prête ! Présentez votre référence à notre agent d'accueil.",
  },
  completed: {
    label: "Séjour terminé",
    badge: "bg-[#0F172A] text-[#FAF9F6] border-[#0F172A]",
    step: 5,
    note: "Merci pour votre confiance envers Express Logement Cameroun.",
  },
  cancelled: {
    label: "Annulée",
    badge: "bg-red-100 text-red-800 border-red-200",
    step: 0,
    note: "Cette réservation a été annulée. Contactez-nous pour reprogrammer votre séjour.",
  },
};

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;
    setCode(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Référence introuvable.");
        return;
      }
      setRecord(data.record as TrackedRecord);
    } catch {
      setError("Impossible de joindre le service de suivi pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const meta = record
    ? STATUS_META[record.status] ?? STATUS_META.pending
    : null;

  return (
    <section
      id="suivi"
      className="border-b border-[#0F172A]/10 bg-[#F2EFE9]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
            Suivi de Réservation en Temps Réel
          </p>
          <h2 className="font-editorial mt-2.5 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            Consultez l&apos;état de votre dossier.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#0F172A]/70">
            Saisissez votre référence{" "}
            <span className="font-mono font-semibold text-[#0F172A]">
              ELC-2026-XXXX
            </span>{" "}
            pour vérifier la confirmation et la préparation de votre appartement.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#0F172A]/10 bg-white p-6 shadow-sm sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <FileSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F172A]/40" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ex. ELC-2026-7201"
                className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] py-3.5 pl-11 pr-4 font-mono text-sm uppercase text-[#0F172A] placeholder:normal-case placeholder:text-[#0F172A]/40 focus:border-[#C59B5F] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#1E293B] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Vérifier le statut
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#0F172A]/65">
            <span>Tester avec un dossier de démonstration :</span>
            <button
              type="button"
              onClick={() => void lookupCode(DEMO_TRACKING_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#FAF9F6] px-3 py-1 font-mono font-semibold text-[#0F172A] transition-colors hover:bg-[#C59B5F]/15"
            >
              <Sparkles className="h-3 w-3 text-[#C59B5F]" />
              {DEMO_TRACKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800">
              {error}
            </div>
          )}

          {record && meta && (
            <div className="mt-6 rounded-2xl border border-[#0F172A]/10 bg-[#FAF9F6] p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F6E56]">
                    {record.reference_code}
                  </span>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-[#0F172A]">
                    {record.customer_name || "Client Express Logement"}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${meta.badge}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {meta.label}
                </span>
              </div>

              {record.summary && (
                <p className="mt-3 text-sm font-medium text-[#0F172A]/85">
                  {record.summary}
                </p>
              )}

              <p className="mt-2 text-xs leading-relaxed text-[#0F172A]/65">
                {meta.note}
              </p>

              <div className="mt-5 grid gap-3 border-t border-[#0F172A]/10 pt-4 text-xs sm:grid-cols-3">
                <div className="flex items-center gap-2 text-[#0F172A]/80">
                  <Calendar className="h-4 w-4 text-[#C59B5F]" />
                  <span>
                    Arrivée :{" "}
                    <strong className="text-[#0F172A]">
                      {record.scheduled_date || "—"}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#0F172A]/80">
                  <Clock className="h-4 w-4 text-[#C59B5F]" />
                  <span>
                    Heure :{" "}
                    <strong className="text-[#0F172A]">
                      {record.scheduled_time || "—"}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#0F172A]/80">
                  <KeyRound className="h-4 w-4 text-[#C59B5F]" />
                  <span>
                    Montant :{" "}
                    <strong className="text-[#0F172A]">
                      {typeof record.total_xaf === "number"
                        ? formatXaf(record.total_xaf)
                        : "Sur devis"}
                    </strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
