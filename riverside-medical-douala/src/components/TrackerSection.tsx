"use client";

import { useState } from "react";
import {
  Activity,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  summary?: string;
  total_xaf?: number;
  created_at?: string;
  details?: Record<string, unknown>;
}

const STATUS_META: Record<
  string,
  { label: string; tone: string; step: number }
> = {
  pending: {
    label: "En attente de validation",
    tone: "bg-amber-50 text-amber-800 ring-amber-200",
    step: 1,
  },
  confirmed: {
    label: "Confirmé par le secrétariat",
    tone: "bg-cyan-50 text-[#0E7490] ring-cyan-200",
    step: 2,
  },
  in_progress: {
    label: "Patient pris en charge",
    tone: "bg-indigo-50 text-indigo-800 ring-indigo-200",
    step: 3,
  },
  completed: {
    label: "Consultation terminée",
    tone: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    step: 4,
  },
  cancelled: {
    label: "Rendez-vous annulé",
    tone: "bg-rose-50 text-rose-800 ring-rose-200",
    step: 0,
  },
};

export function TrackerSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) {
      setError(`Veuillez saisir un code de référence (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setError(
          payload.error ||
            `Aucun dossier trouvé pour la référence « ${clean} ».`
        );
        return;
      }

      setRecord(payload.record as LookupRecord);
    } catch {
      setError("Impossible de contacter le serveur de suivi médical.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoLookup() {
    setCode(DEMO_LOOKUP_CODE);
    void runLookup(DEMO_LOOKUP_CODE);
  }

  const statusInfo =
    STATUS_META[record?.status ?? "pending"] ?? STATUS_META.pending;

  return (
    <section
      id="suivi"
      className="scroll-mt-24 border-t border-slate-200/80 bg-[#0F172A] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E2C290]">
            <FileSearch className="h-3.5 w-3.5" />
            Suivi Dossier Patient en Direct
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Consultez l&apos;État de Votre Rendez-Vous
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Saisissez votre référence clinique (format{" "}
            <span className="font-mono text-[#E2C290]">RMC-2027-XXXX</span>)
            pour vérifier la confirmation de votre créneau et votre pôle de
            prise en charge.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
              className="w-full rounded-full border border-slate-700 bg-slate-900/90 py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-white placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E7490] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1289AA] disabled:opacity-60"
          >
            {loading ? "Recherche..." : "Vérifier"}
          </button>
        </form>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleDemoLookup}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/70 px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#C59B5F]/60 hover:text-[#E2C290]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
            Tester le dossier démo :{" "}
            <span className="font-mono font-semibold">{DEMO_LOOKUP_CODE}</span>
          </button>
        </div>

        {error && (
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-rose-500/30 bg-rose-500/10 px-5 py-4 text-center text-sm text-rose-200">
            {error}
          </div>
        )}

        {record && (
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-slate-700/80 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Dossier Clinique
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A]">
                  {record.reference_code || code.toUpperCase()}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 ${statusInfo.tone}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {statusInfo.label}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200/80">
                <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <User className="h-3.5 w-3.5 text-[#0E7490]" />
                  Patient
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {record.customer_name || "Patient Riverside"}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200/80">
                <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <CalendarClock className="h-3.5 w-3.5 text-[#0E7490]" />
                  Date & Créneau
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {record.scheduled_date || "À confirmer"}{" "}
                  {record.scheduled_time ? `· ${record.scheduled_time}` : ""}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-slate-200/80">
                <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Activity className="h-3.5 w-3.5 text-[#C59B5F]" />
                  Tarif indicatif
                </p>
                <p className="mt-1.5 text-sm font-bold text-[#0E7490]">
                  {typeof record.total_xaf === "number"
                    ? formatXaf(record.total_xaf)
                    : "Sur devis"}
                </p>
              </div>
            </div>

            {record.summary && (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700">
                <span className="font-semibold text-[#0F172A]">
                  Prestation :{" "}
                </span>
                {record.summary}
              </div>
            )}

            {/* Progress bar */}
            {statusInfo.step > 0 && (
              <div className="mt-6 grid grid-cols-4 gap-2">
                {["Enregistré", "Confirmé", "En cours", "Terminé"].map(
                  (label, idx) => {
                    const active = idx + 1 <= statusInfo.step;
                    return (
                      <div key={label} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            active ? "bg-[#0E7490]" : "bg-slate-200"
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            active ? "text-[#0F172A]" : "text-slate-400"
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
