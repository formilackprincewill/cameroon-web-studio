"use client";

import { useState, type FormEvent } from "react";
import {
  Search,
  Loader2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { SAMPLE_LOOKUP_CODE, formatXaf } from "@/lib/catalog";
import { STATUS_LABELS_FR, type RecordStatus } from "@/lib/validation";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  record_kind?: string;
  created_at?: string;
}

const PROGRESS_STEPS: Array<{ key: RecordStatus; label: string }> = [
  { key: "pending", label: "Reçue" },
  { key: "confirmed", label: "Confirmée" },
  { key: "in_progress", label: "Préparation" },
  { key: "ready", label: "Table Prête" },
  { key: "completed", label: "Terminée" },
];

export function LookupSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [booking, setBooking] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const trimmed = targetCode.trim().toUpperCase();
    if (!trimmed) return;
    setLoading(true);
    setErrorMsg(null);
    setBooking(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Aucune réservation trouvée avec cette référence."
        );
        return;
      }

      setBooking(data.booking);
    } catch {
      setErrorMsg("Erreur réseau lors de la vérification du code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  function handleTrySample() {
    setCode(SAMPLE_LOOKUP_CODE);
    void lookupCode(SAMPLE_LOOKUP_CODE);
  }

  const currentStatus = (booking?.status || "pending") as RecordStatus;
  const activeStepIndex = PROGRESS_STEPS.findIndex(
    (s) => s.key === currentStatus
  );

  return (
    <section
      id="suivi"
      className="relative border-t border-white/10 bg-[#0D0D13] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#EAB308]">
            Suivi en Direct
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF9F6] sm:text-4xl">
            Vérifiez le statut de votre Carré VIP.
          </h2>
          <p className="mt-3 text-sm text-[#FAF9F6]/70">
            Saisissez votre code de référence{" "}
            <span className="font-mono text-[#EAB308]">OPL-2026-XXXX</span> pour
            consulter l&apos;avancement de votre table en temps réel.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FAF9F6]/45" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex : ${SAMPLE_LOOKUP_CODE}`}
              className="w-full rounded-full border border-white/15 bg-[#09090D] py-4 pl-11 pr-5 font-mono text-sm uppercase text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAB308] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#09090D] transition-all hover:bg-[#facc15] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Vérifier le Statut"
            )}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#FAF9F6]/60">
          <span>Envie de tester ?</span>
          <button
            type="button"
            onClick={handleTrySample}
            className="inline-flex items-center gap-1 rounded-full border border-[#EAB308]/40 bg-[#EAB308]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#EAB308] hover:bg-[#EAB308] hover:text-[#09090D] transition-colors"
          >
            <Sparkles className="h-3 w-3" />
            Essayer {SAMPLE_LOOKUP_CODE}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#9F1239] bg-[#9F1239]/20 p-4 text-sm text-[#FAF9F6]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fb7185]" />
            <span>{errorMsg}</span>
          </div>
        )}

        {booking && (
          <div className="mt-8 rounded-3xl border border-[#EAB308]/40 bg-[#12121A] p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6]/50">
                  Référence
                </p>
                <p className="font-mono mt-1 text-xl font-bold text-[#EAB308]">
                  {booking.reference_code || code.toUpperCase()}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ${
                  currentStatus === "cancelled"
                    ? "bg-[#9F1239]/30 text-[#fda4af] border border-[#9F1239]"
                    : "bg-[#EAB308]/15 text-[#EAB308] border border-[#EAB308]/40"
                }`}
              >
                {currentStatus === "cancelled" ? (
                  <AlertCircle className="h-3.5 w-3.5" />
                ) : currentStatus === "confirmed" ||
                  currentStatus === "ready" ||
                  currentStatus === "completed" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {STATUS_LABELS_FR[currentStatus] || currentStatus}
              </span>
            </div>

            {/* Step Tracker */}
            {currentStatus !== "cancelled" && (
              <div className="mt-6 grid grid-cols-5 gap-2">
                {PROGRESS_STEPS.map((step, idx) => {
                  const done = activeStepIndex >= idx;
                  return (
                    <div key={step.key} className="text-center">
                      <div
                        className={`mx-auto h-2 rounded-full transition-colors ${
                          done ? "bg-[#EAB308]" : "bg-white/10"
                        }`}
                      />
                      <p
                        className={`mt-2 text-[10px] font-semibold uppercase tracking-[0.08em] sm:text-xs ${
                          done ? "text-[#FAF9F6]" : "text-[#FAF9F6]/35"
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <dl className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-[#09090D]/70 p-5 text-sm sm:grid-cols-2">
              {booking.customer_name && (
                <div>
                  <dt className="text-xs text-[#FAF9F6]/50">Client</dt>
                  <dd className="mt-0.5 font-semibold text-[#FAF9F6]">
                    {booking.customer_name}
                  </dd>
                </div>
              )}
              {(booking.scheduled_date || booking.scheduled_time) && (
                <div>
                  <dt className="text-xs text-[#FAF9F6]/50">Date &amp; Heure</dt>
                  <dd className="mt-0.5 font-semibold text-[#FAF9F6]">
                    {booking.scheduled_date || "—"}{" "}
                    {booking.scheduled_time ? `à ${booking.scheduled_time}` : ""}
                  </dd>
                </div>
              )}
              {booking.summary && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#FAF9F6]/50">Détails</dt>
                  <dd className="mt-0.5 font-medium text-[#FAF9F6]/90">
                    {booking.summary}
                  </dd>
                </div>
              )}
              {typeof booking.total_xaf === "number" && (
                <div>
                  <dt className="text-xs text-[#FAF9F6]/50">
                    Estimation / Pack
                  </dt>
                  <dd className="mt-0.5 font-display text-base font-bold text-[#EAB308]">
                    {formatXaf(booking.total_xaf)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
