"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Loader2,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import {
  DEMO_LOOKUP_CODE,
  STATUS_LABELS,
  formatXaf,
} from "@/lib/catalog";

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  record_kind?: string;
}

function getStatusBadgeClass(status?: string): string {
  switch (status) {
    case "confirmed":
      return "border-emerald-500/40 bg-emerald-500/15 text-emerald-300";
    case "completed":
      return "border-sky-500/40 bg-sky-500/15 text-sky-300";
    case "cancelled":
      return "border-red-500/40 bg-red-500/15 text-red-300";
    default:
      return "border-[#EAB308]/45 bg-[#EAB308]/15 text-[#EAB308]";
  }
}

export default function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<LookupRecord | null>(null);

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
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Aucune réservation trouvée pour ce code.");
        return;
      }

      setRecord(data.record);
    } catch {
      setError("Erreur réseau lors de la vérification du code.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    lookupCode(code);
  }

  return (
    <section
      id="suivi"
      className="border-t border-[#FAF7F2]/10 bg-[#1F241D]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/35 bg-[#D97706]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
            <Search className="h-3.5 w-3.5" />
            Suivi en Direct
          </div>
          <h2 className="font-display mt-4 text-4xl font-semibold text-[#FAF7F2] sm:text-5xl">
            Vérifier votre Réservation ou Commande
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
            Saisissez votre code de référence{" "}
            <span className="font-mono text-[#EAB308]">LKY-2027-XXXX</span> pour
            consulter le statut de votre table ou de vos grillades en temps
            réel.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#FAF7F2]/12 bg-[#131712] p-6 shadow-2xl shadow-black/40 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
              className="flex-1 rounded-xl border border-[#FAF7F2]/15 bg-[#1F241D] px-4 py-3.5 font-mono text-sm uppercase tracking-wider text-[#FAF7F2] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#FAF7F2]/40 focus:border-[#EAB308] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#131712] transition-all hover:brightness-110 disabled:opacity-55"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Rechercher
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF7F2]/60">
            <span>Vous souhaitez tester le suivi en direct ?</span>
            <button
              type="button"
              onClick={() => lookupCode(DEMO_LOOKUP_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#EAB308] transition-colors hover:bg-[#EAB308]/20"
            >
              <Sparkles className="h-3 w-3" />
              Tester le code démo : {DEMO_LOOKUP_CODE}
            </button>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-500/40 bg-red-950/35 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}

          {record && (
            <div className="mt-6 rounded-2xl border border-[#EAB308]/30 bg-[#1F241D] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF7F2]/10 pb-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#FAF7F2]/55">
                    Référence
                  </span>
                  <p className="font-mono text-xl font-bold text-[#EAB308]">
                    {record.reference_code || code}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${getStatusBadgeClass(
                    record.status
                  )}`}
                >
                  {STATUS_LABELS[record.status || "pending"] ||
                    record.status ||
                    "En attente"}
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 text-[#D97706]" />
                  <div>
                    <span className="block text-xs text-[#FAF7F2]/55">
                      Client
                    </span>
                    <span className="font-medium text-[#FAF7F2]">
                      {record.customer_name || "Client Le Koumbou"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 text-[#D97706]" />
                  <div>
                    <span className="block text-xs text-[#FAF7F2]/55">
                      Date
                    </span>
                    <span className="font-medium text-[#FAF7F2]">
                      {record.scheduled_date || "—"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 text-[#D97706]" />
                  <div>
                    <span className="block text-xs text-[#FAF7F2]/55">
                      Heure
                    </span>
                    <span className="font-medium text-[#FAF7F2]">
                      {record.scheduled_time || "—"}
                    </span>
                  </div>
                </div>
              </div>

              {record.summary && (
                <div className="mt-4 rounded-xl bg-[#131712]/80 p-3.5 text-sm text-[#FAF7F2]/85">
                  <span className="block text-xs text-[#FAF7F2]/50">
                    Détails de la réservation
                  </span>
                  <p className="mt-1">{record.summary}</p>
                </div>
              )}

              {typeof record.total_xaf === "number" && record.total_xaf > 0 && (
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-[#FAF7F2]/65">Montant estimé</span>
                  <span className="text-base font-bold text-[#EAB308]">
                    {formatXaf(record.total_xaf)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
