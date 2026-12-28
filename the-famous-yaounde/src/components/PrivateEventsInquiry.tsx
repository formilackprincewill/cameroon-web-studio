"use client";

import { useState } from "react";
import {
  Building2,
  Car,
  CheckCircle2,
  Clock,
  Crown,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DIGITS,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const EVENT_TYPES = [
  "Dîner Diplomatique / Ambassade",
  "Gala Privé & Cocktail d'Entreprise",
  "Privatisation Complète de la Terrasse",
  "Privatisation Salon VIP & Cave à Vins",
  "Mariage Intime / Réception de Prestige",
];

export function PrivateEventsInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestEstimate, setGuestEstimate] = useState("45");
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
          guest_estimate: guestEstimate ? Number(guestEstimate) : undefined,
          preferred_date: preferredDate,
          message,
        }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !json.ok) {
        setError(
          json.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier vos champs."
        );
        return;
      }

      setSuccessMsg(
        json.message ||
          "Votre demande de privatisation a bien été transmise à notre direction."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Merci de réessayer ou d'écrire sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="privatisation"
      className="border-t border-[#D4AF37]/15 bg-[#0E0C0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 5 cols: Bastos Prestige Venue Details */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#1E1415] via-[#151110] to-[#110E0D] p-8 lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                <Crown className="h-3.5 w-3.5" />
                Galas &amp; Dîners Diplomatiques
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                Privatisez l&apos;Excellence au Cœur de Bastos
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75">
                Ambassades, conseils d&apos;administration, lancements de
                marques et réceptions privées : notre équipe dédiée conçoit des
                menus sur mesure, des accords grands crus et une scénographie
                d&apos;exception.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#D4AF37]/15 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#FAF7F2]">Adresse</p>
                    <p className="text-[#FAF7F2]/70">{BUSINESS_LOCATION}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#FAF7F2]">Horaires</p>
                    <p className="text-[#FAF7F2]/70">
                      Mardi à Dimanche · 12h00 – 01h30 (Déjeuner, Dîner &amp;
                      Lounge)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#FAF7F2]">
                      Accueil &amp; Sécurité
                    </p>
                    <p className="text-[#FAF7F2]/70">
                      Parking privé sécurisé avec service voiturier · Tenue chic
                      recommandée
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <div>
                    <p className="font-semibold text-[#FAF7F2]">Capacité</p>
                    <p className="text-[#FAF7F2]/70">
                      Salon VIP jusqu&apos;à 20 convives · Privatisation
                      complète jusqu&apos;à 180 convives
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#D4AF37]/15 pt-6">
              <a
                href={`tel:+${BUSINESS_PHONE_DIGITS}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
              <a
                href={buildWhatsAppLink(
                  `Bonjour ${BUSINESS_NAME}, je souhaite organiser un dîner privé ou une privatisation à Bastos.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#7A1E2E] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#8E2436]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" />
                WhatsApp Conciergerie
              </a>
            </div>
          </div>

          {/* Right 7 cols: Private Gala / Diplomatic Dinner Form */}
          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#151110] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-editorial text-2xl font-semibold text-[#FAF7F2] sm:text-3xl">
              Demande de Devis &amp; Privatisation
            </h3>
            <p className="mt-2 text-sm text-[#FAF7F2]/70">
              Décrivez votre réception ; notre Directeur de Salle vous proposera
              un menu dégustation personnalisé sous 24 heures.
            </p>

            {successMsg && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-4 text-sm text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <p>{successMsg}</p>
              </div>
            )}

            {error && (
              <div className="mt-6 rounded-2xl border border-red-400/40 bg-red-950/40 p-4 text-sm text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Nom / Institution *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Ex. Ambassade / Direction Générale"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    placeholder="+237 6 XX XX XX XX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    E-mail professionnel
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="contact@organisation.org"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-type"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Type d&apos;Événement *
                  </label>
                  <select
                    id="inq-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-guests"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Nombre de convives estimé
                  </label>
                  <input
                    id="inq-guests"
                    type="number"
                    min={10}
                    max={400}
                    value={guestEstimate}
                    onChange={(e) => setGuestEstimate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-date"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Date pressentie
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                >
                  Détails de votre réception *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  required
                  placeholder="Précisez vos attentes : menu dégustation, protocole diplomatique, accords vins & champagnes, sonorisation, décoration..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7A1E2E] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-lg shadow-[#7A1E2E]/25 transition-all hover:bg-[#912437] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#D4AF37]" />
                    Transmettre ma Demande de Privatisation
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
