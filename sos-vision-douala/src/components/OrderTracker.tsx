"use client";

import { useState, type FormEvent } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  Calendar,
  User,
  FileText,
  Loader2,
} from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  record_kind?: string;
  created_at?: string;
  details?: Record<string, unknown>;
}

const STATUS_META: Record<
  string,
  { label: string; tone: string; step: number; hint: string }
> = {
  pending: {
    label: "En attente de confirmation",
    tone: "bg-amber-50 text-amber-800 border-amber-200",
    step: 1,
    hint: "Votre demande a bien été reçue par notre accueil de Bonamoussadi.",
  },
  confirmed: {
    label: "Rendez-vous confirmé",
    tone: "bg-blue-50 text-blue-800 border-blue-200",
    step: 2,
    hint: "Votre créneau optique est validé. Merci de vous présenter 10 min avant.",
  },
  in_progress: {
    label: "En cours en atelier / examen",
    tone: "bg-indigo-50 text-indigo-800 border-indigo-200",
    step: 3,
    hint: "Nos opticiens procèdent au montage ou au contrôle qualité de votre équipement.",
  },
  ready: {
    label: "Équipement prêt au retrait",
    tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
    step: 4,
    hint: "Vos lunettes ou lentilles sont prêtes au Carrefour du Marché Bonamoussadi.",
  },
  completed: {
    label: "Dossier clôturé & livré",
    tone: "bg-emerald-50 text-emerald-900 border-emerald-200",
    step: 4,
    hint: "Prestation terminée. Ajustages et nettoyage gratuits à tout moment en boutique.",
  },
  cancelled: {
    label: "Annulé",
    tone: "bg-rose-50 text-rose-800 border-rose-200",
    step: 0,
    hint: "Ce rendez-vous a été annulé. Vous pouvez reprogrammer un nouveau créneau.",
  },
};

export default function OrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function performLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setError(`Veuillez saisir votre code de suivi (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }

    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`,
        { method: "GET" }
      );
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Aucun dossier optique trouvé pour cette référence."
        );
        return;
      }

      setRecord(data.record as LookupRecord);
    } catch {
      setError(
        "Impossible de joindre le service de suivi. Veuillez réessayer dans un instant."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void performLookup(code);
  }

  function handleDemoClick() {
    setCode(DEMO_LOOKUP_CODE);
    void performLookup(DEMO_LOOKUP_CODE);
  }

  const statusKey = (record?.status || "pending").toLowerCase();
  const statusInfo = STATUS_META[statusKey] ?? {
    label: record?.status || "En traitement",
    tone: "bg-slate-100 text-slate-800 border-slate-200",
    step: 2,
    hint: "Votre dossier est suivi par notre équipe optique.",
  };

  return (
    <section
      id="suivi"
      className="relative border-y border-[#1E1B4B]/10 bg-white py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            <Clock className="h-3.5 w-3.5" />
            Suivi Dossier &amp; Atelier en Direct
          </span>
          <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[#1E1B4B] sm:text-4xl">
            Suivez votre rendez-vous ou commande de lunettes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1E1B4B]/70 sm:text-base">
            Entrez votre numéro de dossier SOS Vision pour vérifier en temps
            réel l&apos;avancement de votre examen, du taillage de vos verres ou
            de la disponibilité en boutique.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#1E1B4B]/10 bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#1E1B4B]/45" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                aria-label="Code de suivi dossier SOS Vision"
                className="w-full rounded-xl border border-[#1E1B4B]/15 bg-white py-3.5 pr-4 pl-11 text-sm font-medium uppercase tracking-wider text-[#1E1B4B] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#312E81] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Recherche...</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span>Consulter</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#1E1B4B]/65">
            <span>
              Vous souhaitez tester le suivi en direct ? Essayez notre dossier
              de démonstration :
            </span>
            <button
              type="button"
              onClick={handleDemoClick}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/35 bg-[#FEF3C7]/70 px-3.5 py-1.5 font-semibold text-[#92400E] transition-colors hover:bg-[#FEF3C7]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              <span>Tester le code démo : {DEMO_LOOKUP_CODE}</span>
            </button>
          </div>

          {error && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <p>{error}</p>
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#1E1B4B]/12 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1E1B4B]/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                    Référence Dossier Optique
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#1E1B4B]">
                    {record.reference_code || code.toUpperCase()}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusInfo.tone}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusInfo.label}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#1E1B4B]/75">{statusInfo.hint}</p>

              {statusInfo.step > 0 && (
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {[
                    "Enregistré",
                    "Confirmé",
                    "Atelier / Examen",
                    "Prêt / Livré",
                  ].map((label, index) => {
                    const active = index + 1 <= statusInfo.step;
                    return (
                      <div key={label} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            active ? "bg-[#2563EB]" : "bg-[#1E1B4B]/10"
                          }`}
                        />
                        <p
                          className={`text-[11px] font-medium ${
                            active ? "text-[#1E1B4B]" : "text-[#1E1B4B]/40"
                          }`}
                        >
                          {label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 grid gap-4 rounded-xl bg-[#F8FAFC] p-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 text-[#2563EB]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B]/50">
                      Patient
                    </p>
                    <p className="text-sm font-semibold text-[#1E1B4B]">
                      {record.customer_name || "Patient SOS Vision"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#2563EB]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B]/50">
                      Créneau prévu
                    </p>
                    <p className="text-sm font-semibold text-[#1E1B4B]">
                      {record.scheduled_date
                        ? `${record.scheduled_date}${
                            record.scheduled_time
                              ? ` à ${record.scheduled_time}`
                              : ""
                          }`
                        : "À confirmer"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileText className="mt-0.5 h-4 w-4 text-[#D97706]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B]/50">
                      Tarif indicatif
                    </p>
                    <p className="text-sm font-semibold text-[#1E1B4B]">
                      {typeof record.total_xaf === "number"
                        ? formatXaf(record.total_xaf)
                        : "Sur devis"}
                    </p>
                  </div>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl border border-[#1E1B4B]/10 px-4 py-3 text-xs text-[#1E1B4B]/80">
                  <span className="font-semibold text-[#1E1B4B]">
                    Prestation :{" "}
                  </span>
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
