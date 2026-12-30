"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const EVENT_TYPES = [
  "Anniversaire VIP",
  "Afterwork Entreprise / Corporate",
  "Privatisation Carré VIP",
  "Lancement de Marque / Cocktail",
  "Soirée Privée Sur-Mesure",
];

export function PrivateEventsInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState(15);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_type: eventType,
          guest_count: guestCount,
          preferred_date: preferredDate,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Impossible d'envoyer votre demande.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "Merci ! Notre conciergerie vous recontacte très rapidement."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Contactez-nous directement sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="prive" className="relative py-20 sm:py-24">
      <div className="crystal-glow-gold pointer-events-none absolute left-0 bottom-10 h-[380px] w-[380px] rounded-full blur-3xl opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Concierge & Bastos Location Card */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              <PartyPopper className="h-4 w-4" />
              Événements & Conciergerie
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Anniversaires, Afterworks & Privatisations
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              Organisez un anniversaire mémorable avec feux de Bengale et gâteau
              signature, un afterwork diplomatique ou la privatisation complète
              d&apos;un salon VIP au Carrefour Bastos.
            </p>

            <div className="crystal-surface mt-8 space-y-5 rounded-3xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#60A5FA]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                    Localisation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {BUSINESS_LOCATION}
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    Parking sécurisé & accueil voiturier en soirée
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                    Ligne Directe & WhatsApp VIP
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {PRIMARY_PHONE_DISPLAY}
                  </p>
                  <p className="text-sm font-medium text-[#CBD5E1]">
                    {SECONDARY_PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E2E8F0]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                    Horaires d&apos;Ouverture
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Lundi – Dimanche · 17h00 à 04h00
                  </p>
                  <p className="text-xs text-[#94A3B8]">
                    DJ Sets Live du Jeudi au Dimanche dès 21h30
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Bonsoir Crystal Lounge Bastos ! Je souhaite organiser un événement privé ou un anniversaire."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp Direct
                </a>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="crystal-surface rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-white">
                Demande de Devis Soirée Privée
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Partagez-nous vos envies : notre responsable événements vous
                propose une formule sur-mesure sous 2 heures.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                    <span className="text-sm font-bold">Demande envoyée !</span>
                  </div>
                  <p className="mt-2 text-sm text-[#E2E8F0]">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-4 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Votre nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nom & Prénom"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Nombre d&apos;invités estimé
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={200}
                      value={guestCount}
                      onChange={(e) =>
                        setGuestCount(Math.max(4, Number(e.target.value) || 4))
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="contact@entreprise.cm"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Détails de votre projet *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Précisez vos souhaits : budget bouteilles, buffet grillades, gâteau d'anniversaire, ambiance musicale, décoration..."
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200 sm:col-span-2">
                      {error}
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] transition hover:bg-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Envoyer ma Demande Privée
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
