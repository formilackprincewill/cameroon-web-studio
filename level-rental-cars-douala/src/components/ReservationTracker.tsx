"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import {
  SAMPLE_TRACKING_CODE,
  formatXaf,
  getStatusMeta,
} from "@/lib/fleet";

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
}

const PROGRESS_STEPS = [
  "Demande reçue",
  "Confirmée",
  "Chauffeur assigné",
  "Véhicule prêt",
  "Terminée",
];

export function ReservationTracker() {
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
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok || !payload.record) {
        setErrorMsg(
          payload.error || `Aucun dossier trouvé pour « ${cleaned} ».`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Impossible de joindre le serveur de suivi pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusMeta = record ? getStatusMeta(record.status ?? "pending") : null;

  return (
    <section
      id="suivi"
      className="border-b border-[#E5E7EB]/10 bg-[#0A0D14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
            Conciergerie en Temps Réel
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-medium text-[#E5E7EB] sm:text-5xl">
            Suivez Votre <span className="italic text-[#E8C96D]">Réservation</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#E5E7EB]/70">
            Saisissez votre référence <span className="font-mono text-[#E8C96D]">LRC-2026-XXXX</span>{" "}
            pour vérifier instantanément la confirmation, l&apos;assignation de votre
            chauffeur et la préparation de votre véhicule.
          </p>
        </div>

        <div className="obsidian-panel mt-10 rounded-sm p-6 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Ex. ${SAMPLE_TRACKING_CODE}`}
                className="w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] py-3.5 pl-10 pr-4 font-mono text-sm uppercase tracking-wider text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0D14] transition hover:bg-[#E8C96D] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Consulter le Statut"
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#E5E7EB]/60">
            <span>Tester avec un dossier actif :</span>
            <button
              type="button"
              onClick={() => void runLookup(SAMPLE_TRACKING_CODE)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2.5 py-1 font-mono text-[11px] text-[#E8C96D] transition hover:bg-[#D4AF37]/20"
            >
              <Sparkles className="h-3 w-3" />
              {SAMPLE_TRACKING_CODE}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-6 flex items-start gap-3 rounded-sm border border-red-500/35 bg-red-500/10 p-4 text-xs text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {record && statusMeta && (
            <div className="mt-8 rounded-sm border border-[#D4AF37]/30 bg-[#0A0D14] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB]/10 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5E7EB]/50">
                    Référence Dossier
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#D4AF37]">
                    {record.reference_code || code}
                  </p>
                  {record.customer_name && (
                    <p className="mt-1 text-sm text-[#E5E7EB]/85">
                      Client : {record.customer_name}
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] ${statusMeta.badgeClass}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusMeta.label}
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#E5E7EB]/75">
                {statusMeta.description}
              </p>

              {/* Progress Stepper */}
              {statusMeta.stepIndex >= 0 && (
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {PROGRESS_STEPS.map((label, idx) => {
                    const reached = idx <= statusMeta.stepIndex;
                    return (
                      <div
                        key={label}
                        className={`rounded-sm border px-3 py-2.5 text-center text-[11px] font-medium transition ${
                          reached
                            ? "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E8C96D]"
                            : "border-[#E5E7EB]/10 bg-[#151B28]/40 text-[#E5E7EB]/40"
                        }`}
                      >
                        {label}
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E7EB]/10 pt-5 text-xs sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-1.5 text-[#E5E7EB]/50">
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Date prévue
                  </dt>
                  <dd className="mt-1 font-medium text-[#E5E7EB]">
                    {record.scheduled_date || "À confirmer"}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[#E5E7EB]/50">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Heure
                  </dt>
                  <dd className="mt-1 font-medium text-[#E5E7EB]">
                    {record.scheduled_time || "À confirmer"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#E5E7EB]/50">Montant Total</dt>
                  <dd className="mt-1 font-semibold text-[#D4AF37]">
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Sur devis"}
                  </dd>
                </div>
              </dl>

              {record.summary && (
                <div className="mt-4 rounded-sm border border-[#E5E7EB]/10 bg-[#151B28]/50 px-4 py-3 text-xs text-[#E5E7EB]/80">
                  <span className="font-semibold text-[#E8C96D]">Prestation : </span>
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
