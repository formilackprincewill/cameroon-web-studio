"use client";

import { useState, type FormEvent } from "react";
import {
  PartyPopper,
  MapPin,
  PhoneCall,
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
  "Anniversaire VIP",
  "Afterwork Corporate / Entreprise",
  "Soirée Privée & Privatisation",
  "Lancement de Marque / Showcase",
  "Autre Demande Conciergerie",
];

export function InquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [expectedDate, setExpectedDate] = useState("");
  const [expectedGuests, setExpectedGuests] = useState("15");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_type: eventType,
          expected_date: expectedDate,
          expected_guests: expectedGuests ? Number(expectedGuests) : undefined,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Merci ! Notre conciergerie vous répondra sous peu."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setExpectedDate("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur de connexion. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="evenements"
      className="relative border-t border-white/10 bg-[#09090D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Concierge Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-[#161620] via-[#12121A] to-[#1D0B14] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#EAB308]">
                <PartyPopper className="h-3.5 w-3.5" />
                Événements &amp; Privatisation
              </div>

              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#FAF9F6] sm:text-4xl">
                Anniversaires, Afterworks Corporate &amp; Salons Privés.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/75">
                Décoration personnalisée, menus grillades sur mesure, sélection
                champagne et DJ dédié : notre équipe événementielle orchestre
                vos moments marquants à Bonamoussadi.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                      Nous Trouver
                    </p>
                    <p className="mt-1 text-sm text-[#FAF9F6]">
                      {BUSINESS_LOCATION}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                      Ligne Directe &amp; WhatsApp
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#FAF9F6]">
                      {BUSINESS_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                      Horaires
                    </p>
                    <p className="mt-1 text-sm text-[#FAF9F6]/80">
                      Mardi – Dimanche · 17h00 jusqu&apos;à l&apos;aube
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(
                "Bonjour Opiom Lounge Bonamoussadi, je souhaite organiser un événement privé / afterwork."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-[#EAB308]/50 bg-[#EAB308]/10 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#EAB308] transition-all hover:bg-[#EAB308] hover:text-[#09090D]"
            >
              <MessageCircle className="h-4 w-4" />
              Discuter avec la Conciergerie
            </a>
          </div>

          {/* Right Form */}
          <div className="rounded-3xl border border-white/10 bg-[#12121A] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#FAF9F6] sm:text-2xl">
              Demande de Devis &amp; Privatisation
            </h3>
            <p className="mt-1.5 text-sm text-[#FAF9F6]/65">
              Décrivez votre événement et recevez une proposition sur mesure sous
              24 heures.
            </p>

            {errorMsg && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#9F1239] bg-[#9F1239]/20 p-4 text-sm text-[#FAF9F6]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fb7185]" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#EAB308]/50 bg-[#EAB308]/15 p-4 text-sm text-[#FAF9F6]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Nom / Entreprise *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex : Clarisse Ndongo"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Type d&apos;événement
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Date envisagée
                  </label>
                  <input
                    type="date"
                    value={expectedDate}
                    onChange={(e) => setExpectedDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Invités estimés
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={expectedGuests}
                    onChange={(e) => setExpectedGuests(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                  E-mail (optionnel)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="contact@entreprise.cm"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                  Détails de votre projet *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez vos envies (bouteilles, buffets grillades, décoration, musique, budget estimé...)"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9F1239] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF9F6] transition-all hover:bg-[#be123c] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer ma Demande Événement
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
