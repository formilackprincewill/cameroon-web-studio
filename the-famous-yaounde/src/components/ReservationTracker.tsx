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
} from "lucide-react";
import {
  BUSINESS_NAME,
  SAMPLE_REFERENCE_CODE,
  buildWhatsAppLink,
  formatXaf,
} from "@/lib/catalog";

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

const TIMELINE_STEPS = [
  { key: "pending", label: "En attente" },
  { key: "confirmed", label: "Confirmée" },
  { key: "in_progress", label: "En préparation" },
  { key: "ready", label: "Table dressée" },
  { key: "completed", label: "Terminée" },
];

function getStepIndex(status: string): number {
  const idx = TIMELINE_STEPS.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
}

function formatStatusLabel(status: string): string {
  switch (status) {
    case "confirmed":
      return "Réservation Confirmée";
    case "in_progress":
      return "Mise en Place en Cours";
    case "ready":
      return "Table Dressée & Prête";
    case "completed":
      return "Service Terminé — Merci";
    case "cancelled":
      return "Réservation Annulée";
    default:
      return "En Attente de Confirmation";
  }
}

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;

    setCode(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`,
        { cache: "no-store" }
      );
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        record?: LookupRecord;
      };

      if (!res.ok || !json.ok || !json.record) {
        setError(
          json.error || `Aucune réservation trouvée pour le code « ${clean} ».`
        );
        return;
      }

      setRecord(json.record);
    } catch {
      setError("Erreur réseau lors de la vérification. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const currentStep = record ? getStepIndex(record.status) : 0;
  const isCancelled = record?.status === "cancelled";

  return (
    <section
      id="suivi"
      className="border-t border-[#D4AF37]/15 bg-[#13100F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            <Search className="h-3.5 w-3.5" />
            Suivi en Temps Réel
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
            Suivez l&apos;État de Votre Réservation
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/70 sm:text-base">
            Saisissez votre référence{" "}
            <span className="font-semibold text-[#D4AF37]">TFY-2026-XXXX</span>{" "}
            pour vérifier instantanément la confirmation du Maître d&apos;Hôtel
            et la préparation de votre table.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
            aria-label="Code de réservation"
            className="flex-1 rounded-full border border-[#D4AF37]/30 bg-[#0E0C0B] px-6 py-4 text-sm font-medium tracking-wider text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || code.trim().length < 4}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0C0B] transition-all hover:bg-[#E6C96E] disabled:opacity-55"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Recherche...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Vérifier
              </>
            )}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#FAF7F2]/60">
          <span>Tester avec une réservation existante :</span>
          <button
            type="button"
            onClick={() => void runLookup(SAMPLE_REFERENCE_CODE)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#7A1E2E]/25 px-3.5 py-1 font-semibold text-[#E6C96E] transition-colors hover:bg-[#7A1E2E]/45"
          >
            <Sparkles className="h-3 w-3" />
            {SAMPLE_REFERENCE_CODE}
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-red-400/35 bg-red-950/40 px-5 py-4 text-center text-sm text-red-200">
            {error}
          </div>
        )}

        {record && (
          <div className="mt-10 rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#1B1514] to-[#110E0D] p-6 shadow-2xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Référence {record.reference_code}
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#FAF7F2]">
                  {record.customer_name || "Convive The Famous"}
                </h3>
              </div>

              <span
                className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold ${
                  isCancelled
                    ? "bg-red-950 text-red-200 border border-red-500/40"
                    : "bg-[#7A1E2E]/50 text-[#E6C96E] border border-[#D4AF37]/40"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {formatStatusLabel(record.status)}
              </span>
            </div>

            {!isCancelled && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {TIMELINE_STEPS.map((step, idx) => {
                  const completed = idx <= currentStep;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-xl border px-3 py-3 text-center transition-all ${
                        completed
                          ? "border-[#D4AF37]/60 bg-[#D4AF37]/12 text-[#FAF7F2]"
                          : "border-[#FAF7F2]/10 bg-[#0E0C0B]/50 text-[#FAF7F2]/40"
                      }`}
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                        0{idx + 1}
                      </p>
                      <p className="mt-1 text-xs font-medium">{step.label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#D4AF37]/15 bg-[#0E0C0B]/70 p-5 text-sm sm:grid-cols-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                  <Calendar className="h-3.5 w-3.5" />
                  Date &amp; Heure
                </p>
                <p className="mt-1 font-medium text-[#FAF7F2]">
                  {record.scheduled_date || "À confirmer"}{" "}
                  {record.scheduled_time ? `à ${record.scheduled_time}` : ""}
                </p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                  <Clock className="h-3.5 w-3.5" />
                  Détails de Table
                </p>
                <p className="mt-1 text-[#FAF7F2]/85">
                  {record.summary || "Table gastronomique — Bastos"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                  Montant Estimé
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold text-[#D4AF37]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "À la carte"}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href={buildWhatsAppLink(
                  `Bonjour ${BUSINESS_NAME}, je souhaite échanger au sujet de ma réservation ${record.reference_code}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 py-2.5 text-xs font-semibold text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0E0C0B]"
              >
                <MessageCircle className="h-4 w-4" />
                Contacter la Conciergerie WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
