"use client";

import { useState, type FormEvent } from "react";
import {
  Search,
  Flame,
  CheckCircle2,
  Clock,
  ChefHat,
  Sparkles,
  AlertCircle,
  Calendar,
  Phone,
} from "lucide-react";
import { SAMPLE_REFERENCE_CODE, formatXaf } from "@/lib/catalog";

interface TrackedRecord {
  reference_code: string;
  record_kind: string;
  status: string;
  customer_name: string;
  customer_phone?: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  summary: string;
  created_at?: string;
}

const STATUS_STEPS = [
  { key: "pending", label: "Reçue", icon: Clock },
  { key: "confirmed", label: "Confirmée", icon: CheckCircle2 },
  { key: "preparing", label: "Sur les braises", icon: ChefHat },
  { key: "ready", label: "Prête / Servie", icon: Sparkles },
];

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  pending: {
    label: "En attente de confirmation",
    color: "bg-[#EAB308]/15 text-[#EAB308] border-[#EAB308]/40",
  },
  confirmed: {
    label: "Confirmée par l'équipe",
    color: "bg-sky-500/15 text-sky-300 border-sky-400/40",
  },
  preparing: {
    label: "En préparation sur le feu de bois",
    color: "bg-[#EA580C]/20 text-[#FB923C] border-[#EA580C]/50",
  },
  ready: {
    label: "Prête à emporter / Table prête",
    color: "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
  },
  completed: {
    label: "Terminée — Merci de votre visite !",
    color: "bg-emerald-500/20 text-emerald-300 border-emerald-400/50",
  },
  cancelled: {
    label: "Annulée",
    color: "bg-red-500/15 text-red-300 border-red-400/40",
  },
};

function getStepIndex(status: string): number {
  if (status === "completed" || status === "ready") return 3;
  if (status === "preparing") return 2;
  if (status === "confirmed") return 1;
  return 0;
}

export default function TrackerSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<TrackedRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) {
      setError("Veuillez entrer un code de suivi (ex. CGD-2026-4201).");
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Code introuvable.");
      } else {
        setRecord(data.record);
      }
    } catch {
      setError("Impossible de joindre le serveur de suivi. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    lookupCode(code);
  }

  const activeStep = record ? getStepIndex(record.status) : 0;
  const statusMeta = record
    ? STATUS_LABELS[record.status] || STATUS_LABELS.pending
    : null;

  return (
    <section
      id="suivi"
      className="relative border-y border-white/10 bg-[#151311] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
            <Flame className="h-3.5 w-3.5 text-[#EA580C]" />
            Suivi en Temps Réel
          </div>
          <h2 className="font-display mt-4 text-3xl font-extrabold text-[#FAF9F6] sm:text-4xl">
            Suivez votre table ou vos grillades en direct
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#FAF9F6]/70 sm:text-base">
            Saisissez votre code de référence{" "}
            <span className="font-semibold text-[#FAF9F6]">CGD-2026-XXXX</span>{" "}
            pour vérifier la confirmation de votre table ou la cuisson de votre
            commande.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#FAF9F6]/40" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
              className="w-full rounded-2xl border border-white/15 bg-[#111111] py-4 pl-12 pr-4 font-mono text-sm uppercase tracking-wider text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#C2410C] disabled:opacity-60 ember-glow"
          >
            {loading ? "Recherche..." : "Vérifier"}
          </button>
        </form>

        {/* Demo Code Pill */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#FAF9F6]/60">
          <span>Tester avec un exemple réel :</span>
          <button
            type="button"
            onClick={() => {
              setCode(SAMPLE_REFERENCE_CODE);
              lookupCode(SAMPLE_REFERENCE_CODE);
            }}
            className="rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3 py-1 font-mono font-semibold text-[#EAB308] transition hover:bg-[#EAB308]/20"
          >
            {SAMPLE_REFERENCE_CODE}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <p>{error}</p>
          </div>
        )}

        {/* Result Card */}
        {record && statusMeta && (
          <div className="mt-8 rounded-3xl border border-white/15 bg-[#111111] p-6 shadow-2xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#EAB308]">
                  Référence {record.reference_code}
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#FAF9F6]">
                  {record.customer_name}
                </h3>
              </div>
              <span
                className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${statusMeta.color}`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                {statusMeta.label}
              </span>
            </div>

            {/* Stepper */}
            {record.status !== "cancelled" && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STATUS_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const done = idx <= activeStep;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-2xl border p-3.5 transition ${
                        done
                          ? "border-[#EA580C]/50 bg-[#EA580C]/10 text-[#FAF9F6]"
                          : "border-white/10 bg-white/[0.02] text-[#FAF9F6]/40"
                      }`}
                    >
                      <Icon
                        className={`h-5 w-5 ${done ? "text-[#EA580C]" : "text-[#FAF9F6]/30"}`}
                      />
                      <p className="mt-2 text-xs font-bold uppercase tracking-wider">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Details */}
            <div className="mt-6 grid gap-4 rounded-2xl bg-white/[0.03] p-5 sm:grid-cols-3">
              <div>
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  <Calendar className="h-3.5 w-3.5 text-[#EAB308]" />
                  Date &amp; Heure
                </span>
                <p className="mt-1 text-sm font-semibold text-[#FAF9F6]">
                  {record.scheduled_date} à {record.scheduled_time}
                </p>
              </div>
              <div>
                <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  <Phone className="h-3.5 w-3.5 text-[#EAB308]" />
                  Type
                </span>
                <p className="mt-1 text-sm font-semibold capitalize text-[#FAF9F6]">
                  {record.record_kind === "reservation"
                    ? "Réservation de Table"
                    : "Commande Grillades"}
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  Montant estimé
                </span>
                <p className="font-display mt-1 text-base font-bold text-[#EAB308]">
                  {record.total_xaf > 0
                    ? formatXaf(record.total_xaf)
                    : "À régler sur place"}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#171513] p-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/50">
                Résumé de votre demande
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FAF9F6]/90">
                {record.summary}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
