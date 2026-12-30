"use client";

import { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  FileSearch,
  Loader2,
  Search,
  User,
} from "lucide-react";
import { DEMO_LOOKUP_CODE, formatXaf } from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_META: Record<
  string,
  { label: string; step: number; badgeClass: string; description: string }
> = {
  pending: {
    label: "En attente de confirmation",
    step: 1,
    badgeClass: "bg-amber-light text-amber-shell border-amber-shell/25",
    description:
      "Votre dossier a bien été réceptionné par notre équipe à Bonamoussadi.",
  },
  confirmed: {
    label: "Confirmé",
    step: 2,
    badgeClass: "bg-blue-50 text-sapphire border-sapphire/25",
    description:
      "Votre créneau optique ou commande de verres est validé par nos opticiens.",
  },
  in_progress: {
    label: "En montage / Préparation",
    step: 3,
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    description:
      "Vos verres sont en cours de taillage, centrage et contrôle qualité en atelier.",
  },
  completed: {
    label: "Prêt / Retrait disponible",
    step: 4,
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    description:
      "Votre équipement optique est prêt ! Vous pouvez passer en boutique pour l'ajustage final.",
  },
  cancelled: {
    label: "Annulé",
    step: 0,
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    description:
      "Ce dossier a été annulé. Contactez-nous si vous souhaitez reprogrammer.",
  },
};

const TIMELINE_STEPS = [
  { step: 1, label: "Réceptionné" },
  { step: 2, label: "Confirmé" },
  { step: 3, label: "Atelier & Montage" },
  { step: 4, label: "Prêt en Boutique" },
];

export function OrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function runLookup(targetCode: string) {
    const cleaned = targetCode.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg(`Veuillez entrer un code de suivi (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }

    setCode(cleaned);
    setLoading(true);
    setErrorMsg(null);
    setRecord(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await response.json();

      if (!response.ok || !payload.ok || !payload.record) {
        setErrorMsg(
          payload.error ||
            `Aucun dossier trouvé pour le code « ${cleaned} ».`
        );
        return;
      }

      setRecord(payload.record as LookupRecord);
    } catch {
      setErrorMsg(
        "Impossible de joindre le service de suivi pour le moment."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(code);
  }

  const statusKey = (record?.status || "pending").toLowerCase();
  const statusInfo = STATUS_META[statusKey] ?? STATUS_META.pending;

  return (
    <section
      id="suivi"
      className="scroll-mt-20 border-t border-obsidian/10 bg-white py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sapphire">
            <FileSearch className="h-3.5 w-3.5" />
            Suivi en Temps Réel
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
            Suivez votre Examen ou Montage de Lunettes
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-obsidian/70 sm:text-base">
            Saisissez votre référence BOM pour vérifier l&apos;état de votre
            rendez-vous, de vos verres correcteurs ou de votre commande solaire.
          </p>
        </div>

        <div className="mt-9 rounded-3xl border border-obsidian/10 bg-porcelain p-6 shadow-sm sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian/45" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                aria-label="Code de référence dossier BOM"
                className="w-full rounded-xl border border-obsidian/15 bg-white py-3.5 pl-11 pr-4 font-mono text-sm font-medium uppercase tracking-wider text-obsidian placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-obsidian/40 focus:border-sapphire focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-obsidian px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Recherche...
                </>
              ) : (
                "Consulter le Dossier"
              )}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-obsidian/65">
            <span>Besoin de tester le suivi ?</span>
            <button
              type="button"
              onClick={() => void runLookup(DEMO_LOOKUP_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-shell/30 bg-amber-light/60 px-3.5 py-1 font-semibold text-amber-shell transition-colors hover:bg-amber-light"
            >
              Essayer le dossier démo : {DEMO_LOOKUP_CODE}
            </button>
          </div>

          {errorMsg && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}

          {record && (
            <div className="mt-7 rounded-2xl border border-obsidian/10 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-obsidian/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-obsidian/50">
                    Référence Dossier
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tracking-wider text-obsidian">
                    {record.reference_code || code}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${statusInfo.badgeClass}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {statusInfo.label}
                </span>
              </div>

              <p className="mt-4 text-sm text-obsidian/75">
                {statusInfo.description}
              </p>

              {statusInfo.step > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {TIMELINE_STEPS.map((s) => {
                    const reached = statusInfo.step >= s.step;
                    return (
                      <div
                        key={s.step}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold ${
                          reached
                            ? "border-sapphire/30 bg-sapphire/10 text-sapphire"
                            : "border-obsidian/10 bg-porcelain text-obsidian/45"
                        }`}
                      >
                        <span className="block text-[10px] uppercase opacity-70">
                          Étape {s.step}
                        </span>
                        {s.label}
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="mt-6 grid gap-4 border-t border-obsidian/10 pt-5 text-sm sm:grid-cols-2">
                {record.customer_name && (
                  <div className="flex items-start gap-2.5">
                    <User className="mt-0.5 h-4 w-4 text-sapphire" />
                    <div>
                      <dt className="text-xs text-obsidian/55">Patient</dt>
                      <dd className="font-semibold text-obsidian">
                        {record.customer_name}
                      </dd>
                    </div>
                  </div>
                )}
                {record.summary && (
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-shell" />
                    <div>
                      <dt className="text-xs text-obsidian/55">Prestation</dt>
                      <dd className="font-semibold text-obsidian">
                        {record.summary}
                      </dd>
                    </div>
                  </div>
                )}
                {(record.scheduled_date || record.scheduled_time) && (
                  <div className="flex items-start gap-2.5">
                    <Calendar className="mt-0.5 h-4 w-4 text-sapphire" />
                    <div>
                      <dt className="text-xs text-obsidian/55">Date &amp; Heure</dt>
                      <dd className="font-semibold text-obsidian">
                        {[record.scheduled_date, record.scheduled_time]
                          .filter(Boolean)
                          .join(" · ")}
                      </dd>
                    </div>
                  </div>
                )}
                {typeof record.total_xaf === "number" && (
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 text-amber-shell" />
                    <div>
                      <dt className="text-xs text-obsidian/55">Montant indicatif</dt>
                      <dd className="font-semibold text-sapphire">
                        {formatXaf(record.total_xaf)}
                      </dd>
                    </div>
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
