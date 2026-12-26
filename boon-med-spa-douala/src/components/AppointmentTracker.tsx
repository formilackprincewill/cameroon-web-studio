"use client";

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { SAMPLE_BOOKING_CODE, formatXaf } from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
}

const STEPS = [
  { key: "pending", label: "Demande reçue" },
  { key: "confirmed", label: "Confirmé" },
  { key: "in_progress", label: "Soin en cours" },
  { key: "completed", label: "Terminé" },
];

function getStepIndex(status: string): number {
  switch (status) {
    case "confirmed":
      return 1;
    case "in_progress":
    case "ready":
      return 2;
    case "completed":
      return 3;
    default:
      return 0;
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case "confirmed":
      return "Rendez-vous confirmé";
    case "in_progress":
      return "Prise en charge en cabine";
    case "ready":
      return "Cabine prête";
    case "completed":
      return "Séance terminée";
    case "cancelled":
      return "Rendez-vous annulé";
    default:
      return "En attente de confirmation";
  }
}

export function AppointmentTracker() {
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
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Référence introuvable.");
        return;
      }
      setRecord(payload.record as TrackedRecord);
    } catch {
      setError("Erreur de connexion lors de la vérification du code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const activeStep = record ? getStepIndex(record.status) : 0;

  return (
    <section id="suivi-rdv" className="bg-[#FAF8F5] py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#1F1C1A]/10 bg-white p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C99A86]">
              Suivi en Direct
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#1F1C1A] sm:text-4xl">
              Suivre mon rendez-vous BOON
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#6B625C]">
              Saisissez votre code de référence pour consulter le statut en
              temps réel de votre soin ou consultation.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B625C]" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`ex. ${SAMPLE_BOOKING_CODE}`}
                className="w-full rounded-full border border-[#1F1C1A]/15 bg-[#FAF8F5] py-3.5 pl-11 pr-4 text-sm font-medium uppercase tracking-wider text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#233D38] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#182C28] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Vérifier"
              )}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => void lookupCode(SAMPLE_BOOKING_CODE)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#233D38] underline decoration-[#C99A86] underline-offset-4 hover:text-[#182C28]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C99A86]" />
              Tester avec la référence démo : {SAMPLE_BOOKING_CODE}
            </button>
          </div>

          {error && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center text-xs text-red-800">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-8 rounded-2xl border border-[#233D38]/15 bg-[#FAF8F5] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F1C1A]/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99A86]">
                    {record.reference_code}
                  </p>
                  <h3 className="font-editorial mt-1 text-2xl font-medium text-[#1F1C1A]">
                    {record.customer_name || "Client(e) BOON"}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                    record.status === "cancelled"
                      ? "bg-red-100 text-red-800"
                      : "bg-[#233D38] text-[#FAF8F5]"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#C99A86]" />
                  {getStatusLabel(record.status)}
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#6B625C]">Date &amp; Créneau</p>
                  <p className="mt-1 flex items-center gap-1.5 font-medium text-[#1F1C1A]">
                    <CalendarCheck className="h-4 w-4 text-[#C99A86]" />
                    {record.scheduled_date || "—"} ·{" "}
                    {record.scheduled_time || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B625C]">Soin / Protocole</p>
                  <p className="mt-1 font-medium text-[#1F1C1A]">
                    {record.summary || "Soin personnalisé"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B625C]">Estimation</p>
                  <p className="mt-1 flex items-center gap-1.5 font-medium text-[#233D38]">
                    <Clock className="h-4 w-4 text-[#C99A86]" />
                    {typeof record.total_xaf === "number"
                      ? formatXaf(record.total_xaf)
                      : "Sur devis"}
                  </p>
                </div>
              </div>

              {record.status !== "cancelled" && (
                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-[#1F1C1A]/10 pt-5 sm:grid-cols-4">
                  {STEPS.map((step, index) => {
                    const reached = index <= activeStep;
                    return (
                      <div key={step.key} className="space-y-1.5">
                        <div
                          className={`h-1.5 w-full rounded-full ${
                            reached ? "bg-[#233D38]" : "bg-[#1F1C1A]/12"
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            reached ? "text-[#233D38]" : "text-[#6B625C]"
                          }`}
                        >
                          {step.label}
                        </p>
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
