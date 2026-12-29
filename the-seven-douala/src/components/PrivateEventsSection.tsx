"use client";

import { useState } from "react";
import {
  PartyPopper,
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const EVENT_TYPES = [
  "Anniversaire & Carré VIP",
  "Afterwork d'Entreprise",
  "Privatisation Salon / Soirée Privée",
  "Dîner de Gala / Célébration",
  "Autre Demande Sur Mesure",
];

export function PrivateEventsSection() {
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [estimatedGuests, setEstimatedGuests] = useState(15);
  const [preferredDate, setPreferredDate] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: eventType,
          estimated_guests: estimatedGuests,
          preferred_date: preferredDate,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Impossible d'envoyer votre demande.");
        return;
      }

      setSuccessMsg(
        payload.message || "Votre demande a bien été transmise à notre équipe."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
      setPreferredDate("");
    } catch {
      setError("Erreur réseau. Contactez-nous directement sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="evenements"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B0A0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & Contact */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                Privatisation &amp; Conciergerie
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF8F5] sm:text-4xl">
                Anniversaires, Afterworks &amp; Soirées Privées
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B6AEA0]">
                Décoration personnalisée, gâteau signature, sélection de
                bouteilles prestige, DJ dédié ou menus de groupe : notre équipe
                orchestre vos moments forts à Bonamoussadi.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#D4AF37]/20 bg-[#131118] p-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Adresse
                  </p>
                  <p className="mt-0.5 text-sm text-[#FAF8F5]">
                    {BUSINESS_LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Téléphone &amp; WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#FAF8F5]">
                    {BUSINESS_PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Horaires d&apos;ouverture
                  </p>
                  <p className="mt-0.5 text-sm text-[#FAF8F5]">
                    Lundi – Jeudi : 12h00 – 01h00
                  </p>
                  <p className="text-sm text-[#B6AEA0]">
                    Vendredi – Dimanche : 12h00 – 03h00
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppLink(
                  "Bonjour The Seven ! Je souhaite organiser un événement privé / anniversaire / afterwork."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Discuter avec la Conciergerie WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Private Event Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#131118] p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <PartyPopper className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#FAF8F5]">
                    Demande de Devis Événement Privé
                  </h3>
                  <p className="text-xs text-[#B6AEA0]">
                    Réponse rapide de notre responsable événementiel
                  </p>
                </div>
              </div>

              {successMsg && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <span>{successMsg}</span>
                </div>
              )}

              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      Invités estimés
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={200}
                      value={estimatedGuests}
                      onChange={(e) =>
                        setEstimatedGuests(
                          Math.max(2, Number(e.target.value) || 2)
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      Votre nom *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Clarisse Mballa"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      placeholder="nom@entreprise.cm"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                    Parlez-nous de votre soirée *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ex. Anniversaire surprise pour 20 personnes avec carré VIP, plateaux braise, 2 bouteilles de champagne et décoration or..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37]/15 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#EBCF70] transition-all hover:bg-[#D4AF37] hover:text-[#0B0A0E] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer ma Demande d&apos;Événement
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
