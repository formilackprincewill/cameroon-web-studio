"use client";

import { useEffect, useState } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  Loader2,
  Calendar,
} from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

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

interface BookingTrackerProps {
  externalCode?: string | null;
}

const STATUS_STEPS = [
  { key: "pending", label: "Reçue" },
  { key: "confirmed", label: "Confirmée" },
  { key: "in_progress", label: "Table Prête" },
  { key: "completed", label: "Clôturée" },
];

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: {
    label: "En attente de validation",
    color: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  },
  confirmed: {
    label: "Confirmée par The Seven",
    color: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  },
  in_progress: {
    label: "Accueil / Service en cours",
    color: "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#EBCF70]",
  },
  completed: {
    label: "Prestation terminée",
    color: "border-sky-400/40 bg-sky-400/10 text-sky-300",
  },
  cancelled: {
    label: "Annulée",
    color: "border-red-400/40 bg-red-400/10 text-red-300",
  },
};

export function BookingTracker({ externalCode }: BookingTrackerProps) {
  const [code, setCode] = useState(DEMO_LOOKUP_CODE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Référence introuvable.");
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setError("Impossible de vérifier ce code pour le moment.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (externalCode) {
      setCode(externalCode);
      void lookupCode(externalCode);
    }
  }, [externalCode]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const activeStepIndex = record
    ? STATUS_STEPS.findIndex((s) => s.key === record.status)
    : -1;
  const statusMeta = record
    ? STATUS_LABELS[record.status] ?? {
        label: record.status,
        color: "border-white/20 bg-white/10 text-white",
      }
    : null;

  return (
    <section
      id="suivi"
      className="relative border-t border-[#D4AF37]/15 bg-[#0F0D14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            Suivi en Temps Réel
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF8F5] sm:text-4xl">
            Suivez le statut de votre réservation
          </h2>
          <p className="mt-3 text-sm text-[#B6AEA0]">
            Saisissez votre code{" "}
            <span className="font-mono text-[#EBCF70]">TSV-2026-XXXX</span> ou
            testez immédiatement avec le code démo{" "}
            <button
              type="button"
              onClick={() => {
                setCode(DEMO_LOOKUP_CODE);
                void lookupCode(DEMO_LOOKUP_CODE);
              }}
              className="font-mono font-semibold text-[#D4AF37] underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-[#EBCF70]"
            >
              {DEMO_LOOKUP_CODE}
            </button>
            .
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Ex. TSV-2026-6001"
              className="w-full rounded-full border border-[#D4AF37]/30 bg-[#0B0A0E] py-3.5 pl-11 pr-5 font-mono text-sm uppercase tracking-wider text-[#FAF8F5] placeholder:text-white/30 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#D97706] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0A0E] shadow-lg shadow-[#D4AF37]/20 transition-all hover:brightness-110 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Recherche...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Vérifier
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {record && statusMeta && (
          <div className="mt-8 rounded-3xl border border-[#D4AF37]/30 bg-[#14111B] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B6AEA0]">
                  Référence
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#EBCF70]">
                  {record.reference_code}
                </p>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-[#FAF8F5]/80">
                    Au nom de <strong>{record.customer_name}</strong>
                  </p>
                )}
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusMeta.color}`}
              >
                {record.status === "confirmed" ||
                record.status === "completed" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {statusMeta.label}
              </span>
            </div>

            {record.status !== "cancelled" && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STATUS_STEPS.map((step, index) => {
                  const done = activeStepIndex >= index;
                  return (
                    <div key={step.key} className="space-y-2">
                      <div
                        className={`h-1.5 rounded-full transition-colors ${
                          done
                            ? "bg-gradient-to-r from-[#D4AF37] to-[#D97706]"
                            : "bg-white/10"
                        }`}
                      />
                      <p
                        className={`text-center text-[11px] font-medium ${
                          done ? "text-[#EBCF70]" : "text-[#B6AEA0]/60"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#0B0A0E]/70 p-4">
                <p className="text-xs text-[#B6AEA0]">Résumé</p>
                <p className="mt-1 text-sm font-medium text-[#FAF8F5]">
                  {record.summary || "Réservation Table / Lounge"}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B0A0E]/70 p-4">
                <p className="flex items-center gap-1.5 text-xs text-[#B6AEA0]">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Date &amp; Heure
                </p>
                <p className="mt-1 text-sm font-medium text-[#FAF8F5]">
                  {record.scheduled_date || "—"} ·{" "}
                  {record.scheduled_time || "—"}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B0A0E]/70 p-4">
                <p className="text-xs text-[#B6AEA0]">Montant / Minimum</p>
                <p className="mt-1 font-editorial text-lg font-bold text-[#EBCF70]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Sur place"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
