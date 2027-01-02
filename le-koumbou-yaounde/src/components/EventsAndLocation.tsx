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
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_PRIMARY,
  BUSINESS_PHONE_SECONDARY,
  EVENT_TOPICS,
  OPENING_HOURS,
  buildWhatsAppLink,
} from "@/lib/catalog";

export default function EventsAndLocation() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TOPICS[0]);
  const [eventDate, setEventDate] = useState("");
  const [guestEstimate, setGuestEstimate] = useState("");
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
          event_date: eventDate,
          guest_estimate: guestEstimate,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMsg(payload.message);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setGuestEstimate("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Veuillez réessayer ou nous écrire sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="privatisation"
      className="border-t border-[#FAF7F2]/10 bg-[#131712] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="rounded-3xl border border-[#FAF7F2]/12 bg-[#1F241D] p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/35 bg-[#D97706]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
              <PartyPopper className="h-3.5 w-3.5" />
              Privatisation, Anniversaires &amp; Traiteur
            </div>
            <h2 className="font-display mt-4 text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
              Organisez votre Événement chez Le Koumbou
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/75">
              Anniversaire sous l&apos;Allée en Bambou, dîner d&apos;entreprise,
              buffet camerounais ou commande traiteur à Yaoundé : décrivez votre
              projet pour recevoir un devis sur mesure.
            </p>

            {successMsg ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-950/35 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#FAF7F2]">
                      Demande envoyée avec succès
                    </h3>
                    <p className="mt-1.5 text-sm text-[#FAF7F2]/80">
                      {successMsg}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 rounded-full border border-[#FAF7F2]/20 bg-[#131712] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:border-[#EAB308]"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                    >
                      {EVENT_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Nombre d&apos;invités
                    </label>
                    <input
                      type="text"
                      value={guestEstimate}
                      onChange={(e) => setGuestEstimate(e.target.value)}
                      placeholder="Ex. 25 pers."
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="vous@exemple.cm"
                    className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                    Votre message &amp; besoins (menus, boissons, décoration) *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ex. Soirée d'anniversaire pour 20 personnes avec plateaux de bars braisés, Poulet DG et cocktails..."
                    className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-500/40 bg-red-950/35 px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#131712] transition-all hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer ma Demande
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Location & Contact Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D97706]/25 bg-gradient-to-b from-[#1F241D] to-[#131712] p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
                <MapPin className="h-3.5 w-3.5" />
                Nous Trouver à Odza
              </span>
              <h3 className="font-display mt-4 text-3xl font-semibold text-[#FAF7F2]">
                Le Koumbou — Odza
              </h3>
              <p className="mt-2 text-sm text-[#FAF7F2]/75">
                Un havre de convivialité à l&apos;ombre de l&apos;Allée en
                Bambou, facile d&apos;accès depuis l&apos;axe Odza – Aéroport de
                Nsimalen.
              </p>

              <div className="mt-6 space-y-5 border-t border-[#FAF7F2]/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#EAB308]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]/55">
                      Adresse
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]">
                      {BUSINESS_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#EAB308]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]/55">
                      Horaires d&apos;Ouverture
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]">
                      {OPENING_HOURS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#EAB308]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]/55">
                      Téléphones &amp; Commandes
                    </p>
                    <div className="mt-1 flex flex-col gap-1 text-sm font-medium text-[#FAF7F2]">
                      <a
                        href={`tel:${BUSINESS_PHONE_PRIMARY.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-[#EAB308]"
                      >
                        {BUSINESS_PHONE_PRIMARY}
                      </a>
                      <a
                        href={`tel:${BUSINESS_PHONE_SECONDARY.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-[#EAB308]"
                      >
                        {BUSINESS_PHONE_SECONDARY}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#FAF7F2]/10 pt-6">
              <a
                href={buildWhatsAppLink(
                  "Bonjour Le Koumbou (Odza) ! Je souhaite obtenir des informations pour une réservation ou un événement."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B8A4B] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#177841]"
              >
                <MessageCircle className="h-4 w-4" />
                Discuter sur WhatsApp
              </a>
              <p className="text-center text-xs text-[#FAF7F2]/50">
                Repère : Petit Marché Odza · Allée en Bambou proche d&apos;Orange
                Money
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
