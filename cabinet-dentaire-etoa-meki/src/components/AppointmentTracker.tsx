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
import {
  SAMPLE_TRACKING_CODE,
  STATUS_META,
  formatXaf,
} from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  status: string;
  customer_name: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  summary?: string | null;
  total_xaf?: number | null;
  record_kind?: string | null;
  created_at?: string | null;
}

const PROGRESS_STEPS = [
  { step: 1, label: "Enregistré" },
  { step: 2, label: "Confirmé" },
  { step: 3, label: "Au fauteuil" },
  { step: 4, label: "Terminé" },
];

export default function AppointmentTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setRecord(null);
        setError(
          payload.error || "Aucun rendez-vous trouvé avec cette référence."
        );
        return;
      }
      setRecord(payload.record);
    } catch {
      setRecord(null);
      setError("Erreur de connexion lors de la vérification du rendez-vous.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    lookupCode(code);
  }

  const statusMeta = record
    ? STATUS_META[record.status] || {
        label: record.status,
        badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
        description: "Statut de votre rendez-vous au Cabinet Dentaire d'Etoa-Meki.",
        step: 1,
      }
    : null;

  return (
    <section
      id="suivi"
      className="scroll-mt-20 border-b border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
            Suivi Patient en Temps Réel
          </p>
          <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#0F2D4A] sm:text-4xl">
            Vérifiez l&apos;état de votre rendez-vous
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Saisissez votre code de référence (format{" "}
            <span className="font-mono font-semibold text-[#0F2D4A]">
              CDE-2026-XXXX
            </span>
            ) pour consulter la confirmation de votre créneau au cabinet.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${SAMPLE_TRACKING_CODE}`}
              aria-label="Code de référence du rendez-vous"
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-3.5 pr-4 pl-11 font-mono text-sm uppercase text-[#0F2D4A] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2D4A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#163D63] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Recherche...
              </>
            ) : (
              "Consulter mon dossier"
            )}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span>Tester avec un dossier exemple :</span>
          <button
            type="button"
            onClick={() => lookupCode(SAMPLE_TRACKING_CODE)}
            className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono font-semibold text-[#0D9488] transition hover:bg-teal-100"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_TRACKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-center text-sm text-rose-700">
            {error}
          </div>
        )}

        {record && statusMeta && (
          <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Référence {record.reference_code}
                </p>
                <h3 className="font-editorial mt-1 text-xl font-semibold text-[#0F2D4A]">
                  {record.customer_name}
                </h3>
                {record.summary && (
                  <p className="mt-1 text-sm text-slate-600">{record.summary}</p>
                )}
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusMeta.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-600">
              {statusMeta.description}
            </p>

            {/* Progress indicator */}
            {statusMeta.step > 0 && (
              <div className="mt-5 grid grid-cols-4 gap-2">
                {PROGRESS_STEPS.map((item) => {
                  const reached = statusMeta.step >= item.step;
                  return (
                    <div key={item.step} className="space-y-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          reached ? "bg-[#0D9488]" : "bg-slate-200"
                        }`}
                      />
                      <p
                        className={`text-[11px] font-medium ${
                          reached ? "text-[#0F2D4A]" : "text-slate-400"
                        }`}
                      >
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-5 grid gap-3 border-t border-[#E2E8F0] pt-4 text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="h-4 w-4 text-[#0D9488]" />
                <span>
                  Date :{" "}
                  <strong className="text-[#0F2D4A]">
                    {record.scheduled_date || "À confirmer"}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="h-4 w-4 text-[#0D9488]" />
                <span>
                  Heure :{" "}
                  <strong className="text-[#0F2D4A]">
                    {record.scheduled_time || "À confirmer"}
                  </strong>
                </span>
              </div>
              {typeof record.total_xaf === "number" && record.total_xaf > 0 && (
                <div className="text-slate-600 sm:text-right">
                  Tarif indicatif :{" "}
                  <strong className="text-[#0D9488]">
                    {formatXaf(record.total_xaf)}
                  </strong>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
