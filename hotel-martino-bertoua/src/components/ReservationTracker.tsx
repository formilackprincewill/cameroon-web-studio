"use client";

import { FormEvent, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Loader2,
  Search,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import {
  HOTEL_INFO,
  formatStatusLabel,
  formatXAF,
  getStatusBadgeClass,
} from "@/lib/hotel-data";

interface LookupBookingRecord {
  reference_code?: string;
  customer_name?: string;
  customer_phone?: string;
  service_name?: string;
  scheduled_date?: string;
  party_size?: number;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
  metadata?: {
    check_in?: string;
    check_out?: string;
    nights?: number;
    include_breakfast?: boolean;
    include_vip_meeting?: boolean;
  } | null;
}

export default function ReservationTracker() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booking, setBooking] = useState<LookupBookingRecord | null>(null);

  async function runLookup(targetCode: string) {
    const clean = targetCode.trim().toUpperCase();
    if (!clean) {
      setError("Veuillez saisir votre code de réservation (ex. HMB-2027-8301).");
      return;
    }

    setLoading(true);
    setError(null);
    setBooking(null);

    try {
      const res = await fetch(`/api/lookup?code=${encodeURIComponent(clean)}`);
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setError(payload.error ?? "Réservation introuvable.");
      } else {
        setBooking(payload.booking);
      }
    } catch {
      setError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(code);
  }

  function handleDemoLookup() {
    setCode(HOTEL_INFO.demoCode);
    void runLookup(HOTEL_INFO.demoCode);
  }

  return (
    <section
      id="suivi"
      className="border-y border-emerald-deep/10 bg-emerald-deep py-20 text-cream"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Suivi en Temps Réel
          </p>
          <h2 className="font-serif-display mt-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            Vérifier l&apos;État de Votre Réservation
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream/75 sm:text-base">
            Saisissez votre référence reçue lors de votre réservation directe
            pour consulter instantanément son statut auprès de notre réception
            ouverte 24h/24.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-2xl rounded-sm border border-gold/30 bg-emerald-forest/70 p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Ex : HMB-2027-8301"
                aria-label="Code de réservation"
                className="w-full rounded-sm border border-cream/20 bg-emerald-deep/90 py-3 pr-4 pl-10 text-sm font-medium tracking-wider text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-emerald-deep transition-colors hover:bg-gold-dark hover:text-cream disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Recherche…</span>
                </>
              ) : (
                <span>Consulter</span>
              )}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-cream/70">
            <span>Besoin d&apos;essayer le suivi en direct ?</span>
            <button
              type="button"
              onClick={handleDemoLookup}
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold/40 bg-emerald-deep/60 px-3 py-1.5 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-emerald-deep"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tester la démo : {HOTEL_INFO.demoCode}</span>
            </button>
          </div>
        </form>

        {error && (
          <div className="mx-auto mt-6 max-w-2xl rounded-sm border border-rose-400/40 bg-rose-950/50 px-4 py-3 text-center text-sm text-rose-100">
            {error}
          </div>
        )}

        {booking && (
          <div className="mx-auto mt-8 max-w-2xl rounded-sm border border-gold/40 bg-cream p-6 text-ink shadow-xl sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-deep/10 pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-mahogany/75">
                  <CheckCircle2 className="h-4 w-4 text-emerald-deep" />
                  <span>Dossier de Réservation</span>
                </div>
                <p className="font-serif-display mt-1 text-2xl font-semibold text-emerald-deep">
                  {booking.reference_code ?? code}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadgeClass(
                  booking.status
                )}`}
              >
                {formatStatusLabel(booking.status)}
              </span>
            </div>

            <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-sm bg-sand/60 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <User className="h-3.5 w-3.5 text-gold-dark" />
                  Client
                </p>
                <p className="mt-1 font-semibold text-emerald-deep">
                  {booking.customer_name ?? "—"}
                </p>
                {booking.customer_phone && (
                  <p className="text-xs text-muted">{booking.customer_phone}</p>
                )}
              </div>

              <div className="rounded-sm bg-sand/60 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                  Séjour
                </p>
                <p className="mt-1 font-semibold text-emerald-deep">
                  {booking.metadata?.check_in ?? booking.scheduled_date ?? "—"}
                  {booking.metadata?.check_out
                    ? ` → ${booking.metadata.check_out}`
                    : ""}
                </p>
                {booking.metadata?.nights && (
                  <p className="text-xs text-muted">
                    {booking.metadata.nights}{" "}
                    {booking.metadata.nights > 1 ? "nuits" : "nuit"}
                  </p>
                )}
              </div>

              <div className="rounded-sm bg-sand/60 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                  <Users className="h-3.5 w-3.5 text-gold-dark" />
                  Hébergement
                </p>
                <p className="mt-1 font-semibold text-emerald-deep">
                  {booking.service_name ?? "Chambre Hôtel Martino"}
                </p>
                {booking.party_size && (
                  <p className="text-xs text-muted">
                    {booking.party_size}{" "}
                    {booking.party_size > 1 ? "personnes" : "personne"}
                  </p>
                )}
              </div>

              <div className="rounded-sm bg-emerald-deep p-3.5 text-cream">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Montant Total Estimé
                </p>
                <p className="font-serif-display mt-1 text-xl font-semibold text-cream">
                  {formatXAF(booking.amount_xaf ?? 0)}
                </p>
                <p className="text-[11px] text-cream/70">
                  Règlement sur place à la réception
                </p>
              </div>
            </div>

            {(booking.metadata?.include_breakfast ||
              booking.metadata?.include_vip_meeting) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {booking.metadata.include_breakfast && (
                  <span className="rounded-sm border border-gold/40 bg-sand px-2.5 py-1 text-xs font-medium text-mahogany">
                    + Petit-Déjeuner Buffet inclus
                  </span>
                )}
                {booking.metadata.include_vip_meeting && (
                  <span className="rounded-sm border border-gold/40 bg-sand px-2.5 py-1 text-xs font-medium text-mahogany">
                    + Accès Salle Réunion VIP inclus
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
