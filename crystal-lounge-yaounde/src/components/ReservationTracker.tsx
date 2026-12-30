"use client";

import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { SAMPLE_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface TrackedRecord {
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

const STATUS_STEPS = [
  { key: "pending", label: "En attente" },
  { key: "confirmed", label: "Confirmée" },
  { key: "in_progress", label: "En préparation" },
  { key: "ready", label: "Table Prête" },
  { key: "completed", label: "Terminée" },
];

function getStatusLabel(status: string): string {
  switch (status) {
    case "pending":
      return "En attente de validation";
    case "confirmed":
      return "Table Confirmée";
    case "in_progress":
      return "Mise en place en cours";
    case "ready":
      return "Votre carré VIP est prêt";
    case "completed":
      return "Soirée terminée";
    case "cancelled":
      return "Réservation annulée";
    default:
      return status;
  }
}

export function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setCode(cleaned);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { cache: "no-store" }
      );
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Aucune réservation trouvée pour ce code.");
        return;
      }

      setRecord(data.record as TrackedRecord);
    } catch {
      setError("Impossible de contacter le serveur de suivi pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    lookupCode(code);
  }

  const currentStepIndex = record
    ? STATUS_STEPS.findIndex((s) => s.key === record.status)
    : -1;

  return (
    <section id="suivi" className="relative py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="crystal-surface rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              Suivi En Direct
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Suivez Votre Réservation VIP
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#94A3B8]">
              Entrez votre référence Crystal Lounge (ex.{" "}
              <span className="font-mono text-[#E2E8F0]">
                {SAMPLE_LOOKUP_CODE}
              </span>
              ) pour vérifier en temps réel la confirmation et la préparation de
              votre carré.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-3.5 left-4 h-4 w-4 text-[#64748B]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={`Ex. ${SAMPLE_LOOKUP_CODE}`}
                className="w-full rounded-full border border-white/15 bg-[#080B14] py-3 pr-4 pl-11 font-mono text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || code.trim().length < 4}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(37,99,235,0.4)] transition hover:bg-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Vérification...
                </>
              ) : (
                "Vérifier"
              )}
            </button>
          </form>

          {/* One-click sample lookup pill */}
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => lookupCode(SAMPLE_LOOKUP_CODE)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-[#94A3B8] transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
            >
              Tester avec le code démo :{" "}
              <span className="font-mono font-bold text-[#D4AF37]">
                {SAMPLE_LOOKUP_CODE}
              </span>
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-center text-sm text-red-200">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-8 rounded-2xl border border-[#D4AF37]/35 bg-[#080B14]/90 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#D4AF37]">
                    {record.reference_code}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-bold text-white">
                    {record.customer_name || "Invité Crystal Lounge"}
                  </h3>
                  {record.summary && (
                    <p className="mt-1 text-sm text-[#CBD5E1]">
                      {record.summary}
                    </p>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    record.status === "cancelled"
                      ? "bg-red-500/20 text-red-300"
                      : "bg-[#D4AF37]/20 text-[#D4AF37]"
                  }`}
                >
                  {record.status === "cancelled" ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {getStatusLabel(record.status)}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 text-xs text-[#CBD5E1]">
                  <Calendar className="h-4 w-4 text-[#60A5FA]" />
                  <span>Date : {record.scheduled_date || "À confirmer"}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#CBD5E1]">
                  <Clock className="h-4 w-4 text-[#D4AF37]" />
                  <span>Heure : {record.scheduled_time || "Soirée"}</span>
                </div>
                <div className="text-xs font-semibold text-[#D4AF37]">
                  {typeof record.total_xaf === "number" && record.total_xaf > 0
                    ? `Estimation : ${formatXaf(record.total_xaf)}`
                    : "Consommation sur carte"}
                </div>
              </div>

              {record.status !== "cancelled" && (
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {STATUS_STEPS.map((step, idx) => {
                    const reached =
                      currentStepIndex >= 0 && idx <= currentStepIndex;
                    return (
                      <div
                        key={step.key}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition ${
                          reached
                            ? "border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#D4AF37]"
                            : "border-white/10 bg-white/[0.03] text-[#64748B]"
                        }`}
                      >
                        {step.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
