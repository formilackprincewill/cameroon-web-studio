"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  PackageCheck,
  Search,
  Sparkles,
} from "lucide-react";
import { DEMO_TRACKING_CODE, formatXaf } from "@/lib/catalog";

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

const STATUS_META: Record<
  string,
  { label: string; description: string; badgeClass: string; step: number }
> = {
  pending: {
    label: "En attente de confirmation",
    description:
      "Votre demande a bien été reçue par notre équipe Le Glacier Moderne.",
    badgeClass: "bg-[#F6EFE6] text-[#9A6A22] border-[#D4A359]/40",
    step: 1,
  },
  confirmed: {
    label: "Confirmée",
    description:
      "Votre commande ou table est confirmée dans le salon sélectionné.",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    step: 2,
  },
  in_progress: {
    label: "En préparation à l'atelier",
    description:
      "Nos glaciers et pâtissiers préparent actuellement votre commande.",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 3,
  },
  ready: {
    label: "Prête au comptoir / en route",
    description:
      "Votre commande est prête pour le retrait ou la livraison à Douala.",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    step: 4,
  },
  completed: {
    label: "Terminée & Livrée",
    description: "Merci pour votre visite chez Le Glacier Moderne !",
    badgeClass: "bg-[#2C1A12] text-[#FDFBF7] border-[#2C1A12]",
    step: 5,
  },
  cancelled: {
    label: "Annulée",
    description:
      "Cette demande a été annulée. Contactez-nous sur WhatsApp pour toute question.",
    badgeClass: "bg-red-50 text-red-800 border-red-200",
    step: 0,
  },
};

export function OrderTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

  async function lookupCode(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) return;
    setCode(clean);
    setLoading(true);
    setError(null);
    setRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(
          json.error ||
            `Aucune commande trouvée pour la référence « ${clean} ».`
        );
        return;
      }
      setRecord(json.record as LookupRecord);
    } catch {
      setError("Erreur de connexion lors de la vérification du statut.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookupCode(code);
  }

  const meta = record
    ? STATUS_META[record.status] ?? STATUS_META.pending
    : null;

  return (
    <section
      id="suivi"
      className="border-b border-[#2C1A12]/10 bg-[#FDFBF7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#B83B5E] uppercase">
            Suivi en Temps Réel
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#2C1A12] sm:text-5xl">
            Suivre ma commande ou réservation
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4E3428]">
            Saisissez votre référence{" "}
            <span className="font-mono font-semibold text-[#2C1A12]">
              LGM-2026-XXXX
            </span>{" "}
            pour connaître l&apos;avancement de votre gâteau glacé ou de votre
            table.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 rounded-3xl border border-[#2C1A12]/12 bg-[#F6EFE6]/70 p-4 sm:flex-row sm:p-5"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-[#4E3428]/60" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${DEMO_TRACKING_CODE}`}
              className="w-full rounded-full border border-[#2C1A12]/15 bg-[#FDFBF7] py-3 pl-11 pr-4 font-mono text-sm uppercase text-[#2C1A12] placeholder:font-sans placeholder:normal-case placeholder:text-[#4E3428]/50 focus:border-[#B83B5E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-7 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#B83B5E] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <PackageCheck className="h-4 w-4" />
            )}
            Vérifier
          </button>
        </form>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#4E3428]">
          <Sparkles className="h-3.5 w-3.5 text-[#D4A359]" />
          <span>Essayer avec une commande de démonstration :</span>
          <button
            type="button"
            onClick={() => void lookupCode(DEMO_TRACKING_CODE)}
            className="rounded-full border border-[#D4A359]/60 bg-[#F6EFE6] px-3 py-0.5 font-mono font-semibold text-[#2C1A12] transition-colors hover:bg-[#2C1A12] hover:text-[#FDFBF7]"
          >
            {DEMO_TRACKING_CODE}
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-800">
            {error}
          </div>
        )}

        {record && meta && (
          <div className="mt-8 rounded-3xl border border-[#D4A359]/45 bg-[#FDFBF7] p-6 shadow-lg shadow-[#2C1A12]/5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#2C1A12]/10 pb-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#B83B5E] uppercase">
                  Référence
                </p>
                <p className="mt-0.5 font-mono text-2xl font-bold text-[#2C1A12]">
                  {record.reference_code}
                </p>
                {record.customer_name && (
                  <p className="mt-1 text-sm text-[#4E3428]">
                    Client : <strong>{record.customer_name}</strong>
                  </p>
                )}
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold ${meta.badgeClass}`}
              >
                {record.status === "completed" ||
                record.status === "confirmed" ||
                record.status === "ready" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Clock className="h-3.5 w-3.5" />
                )}
                {meta.label}
              </span>
            </div>

            <p className="mt-4 text-sm text-[#4E3428]">{meta.description}</p>

            <div className="mt-5 grid gap-4 rounded-2xl bg-[#F6EFE6]/70 p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#4E3428]/70 uppercase">
                  Date & Créneau
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2C1A12]">
                  {record.scheduled_date || "—"}{" "}
                  {record.scheduled_time ? `à ${record.scheduled_time}` : ""}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#4E3428]/70 uppercase">
                  Type
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2C1A12]">
                  {record.record_kind === "reservation"
                    ? "Réservation de Table"
                    : "Commande Pâtisserie & Glaces"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#4E3428]/70 uppercase">
                  Montant Estimé
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2C1A12]">
                  {record.total_xaf && record.total_xaf > 0
                    ? formatXaf(record.total_xaf)
                    : "Sur place"}
                </p>
              </div>
            </div>

            {record.summary && (
              <div className="mt-4 text-xs text-[#4E3428]">
                <strong className="text-[#2C1A12]">Détail :</strong>{" "}
                {record.summary}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
