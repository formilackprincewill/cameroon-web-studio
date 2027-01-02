"use client";

import { useState } from "react";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock,
  Loader2,
  Package,
  Search,
  Sparkles,
} from "lucide-react";
import { formatXaf, SAMPLE_REFERENCE_CODE } from "@/lib/catalog";

interface LookupRecord {
  id?: string;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string | null;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; stepIndex: number; description: string }
> = {
  pending: {
    label: "En attente de préparation",
    badgeClass: "bg-amber-100 text-amber-900 ring-amber-300",
    stepIndex: 0,
    description:
      "Votre demande a bien été reçue. Un pharmacien vérifie la disponibilité et prépare votre commande.",
  },
  confirmed: {
    label: "Confirmée · En préparation",
    badgeClass: "bg-teal-100 text-teal-900 ring-teal-300",
    stepIndex: 1,
    description:
      "Votre ordonnance ou pack est validé et en cours de mise en sachet au comptoir.",
  },
  completed: {
    label: "Prête / Retirée",
    badgeClass: "bg-emerald-100 text-emerald-900 ring-emerald-300",
    stepIndex: 2,
    description:
      "Préparation finalisée et délivrée par notre équipe officinale à Garoua.",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-100 text-red-900 ring-red-300",
    stepIndex: -1,
    description:
      "Cette commande a été annulée. Contactez-nous sur WhatsApp pour toute nouvelle préparation.",
  },
};

const STEPS = [
  "Réception Officine",
  "Vérification & Préparation",
  "Prête au Comptoir",
];

export default function OrderTrackerSection() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Veuillez saisir votre code de référence.");
      return;
    }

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
          payload.error ||
            `Aucune commande trouvée pour la référence « ${cleaned} ».`
        );
        return;
      }
      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg("Erreur de connexion lors de la vérification du statut.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void lookupCode(code);
  }

  const statusInfo =
    STATUS_META[record?.status || "pending"] || STATUS_META.pending;

  return (
    <section
      id="suivi"
      className="border-y border-[#064E3B]/10 bg-[#064E3B] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EAD8]">
            <Package className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>Suivi en Temps Réel</span>
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Suivre mon Ordonnance ou ma Commande
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Entrez votre numéro de référence{" "}
            <span className="font-mono text-[#F3EAD8]">PPG-2027-XXXX</span> pour
            consulter l&apos;état d&apos;avancement de votre préparation au
            comptoir.
          </p>
        </div>

        {/* Search Card */}
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white/15 bg-white p-6 text-[#0F241D] shadow-2xl sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#064E3B]/50" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
                className="w-full rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] py-3 pl-10 pr-4 font-mono text-sm uppercase text-[#064E3B] focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#043629] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Vérifier"
              )}
            </button>
          </form>

          {/* One-click Demo Button */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#064E3B]/10 pt-4 text-xs text-[#0F241D]/70">
            <span>Tester le suivi en direct avec un dossier démo :</span>
            <button
              type="button"
              onClick={() => void lookupCode(SAMPLE_REFERENCE_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EAD8] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#064E3B] transition hover:bg-[#e9dac0]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
              Essayer {SAMPLE_REFERENCE_CODE}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#064E3B]/12 bg-[#F8FAF9] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F241D]/55">
                    Référence Officine
                  </p>
                  <p className="font-mono text-xl font-bold text-[#064E3B]">
                    {record.reference_code || code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusInfo.badgeClass}`}
                >
                  {record.status === "completed" ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {statusInfo.label}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#0F241D]/75">
                {statusInfo.description}
              </p>

              {/* Progress Steps */}
              {statusInfo.stepIndex >= 0 && (
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {STEPS.map((step, idx) => {
                    const done = idx <= statusInfo.stepIndex;
                    return (
                      <div key={step} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            done ? "bg-[#0D9488]" : "bg-[#064E3B]/15"
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            done ? "text-[#064E3B]" : "text-[#0F241D]/45"
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="mt-5 grid gap-3 border-t border-[#064E3B]/10 pt-4 text-sm sm:grid-cols-2">
                {record.customer_name && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                      Patient / Client
                    </dt>
                    <dd className="font-semibold text-[#064E3B]">
                      {record.customer_name}
                    </dd>
                  </div>
                )}
                {record.summary && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                      Contenu
                    </dt>
                    <dd className="font-medium text-[#0F241D]">
                      {record.summary}
                    </dd>
                  </div>
                )}
                {(record.scheduled_date || record.scheduled_time) && (
                  <div>
                    <dt className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                      <CalendarClock className="h-3 w-3" />
                      Créneau de retrait
                    </dt>
                    <dd className="font-medium text-[#0F241D]">
                      {[record.scheduled_date, record.scheduled_time]
                        .filter(Boolean)
                        .join(" · ")}
                    </dd>
                  </div>
                )}
                {typeof record.total_xaf === "number" && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                      Montant indicatif
                    </dt>
                    <dd className="font-bold text-[#064E3B]">
                      {formatXaf(record.total_xaf)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
