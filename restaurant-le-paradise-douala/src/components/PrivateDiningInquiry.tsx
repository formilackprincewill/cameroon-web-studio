"use client";

import { useState, FormEvent } from "react";
import { MapPin, Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Privatisation & Salon VIP",
  "Service Traiteur & Cocktail",
  "Déjeuner / Dîner Corporate",
  "Demande Particulière",
];

export function PrivateDiningInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [eventDate, setEventDate] = useState("");
  const [guestEstimate, setGuestEstimate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          topic,
          event_date: eventDate,
          guest_estimate: guestEstimate,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Impossible d'envoyer votre message.");
        return;
      }

      setSuccess(
        json.message ||
          "Merci ! Notre équipe événementielle vous répondra très rapidement."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setGuestEstimate("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="privatisation" className="bg-[#FAF7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Location & Concierge Info */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
              Privatisation &amp; Traiteur
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#102A24] sm:text-4xl">
              Organisez Votre Réception à Bonapriso
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A6560] sm:text-base">
              Dîners de direction, réceptions diplomatiques, anniversaires sur
              mesure ou prestations traiteur à Douala : notre équipe compose un
              menu et une scénographie à votre image.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#102A24]/12 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102A24] text-[#C89B3C]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24]">
                    Adresse
                  </p>
                  <p className="mt-1 text-sm text-[#5A6560]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102A24] text-[#C89B3C]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24]">
                    Téléphone &amp; WhatsApp
                  </p>
                  <p className="mt-1 text-sm text-[#5A6560]">{PRIMARY_PHONE}</p>
                  <p className="text-sm text-[#5A6560]">{SECONDARY_PHONE}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#102A24] text-[#C89B3C]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24]">
                    Horaires
                  </p>
                  <p className="mt-1 text-sm text-[#5A6560]">
                    Lundi – Dimanche · 11h30 à 23h30
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Bonjour Restaurant Le Paradise, je souhaite un devis pour une privatisation ou un service traiteur à Douala."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#102A24] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#102A24] transition-colors hover:bg-[#102A24] hover:text-[#FAF7F2]"
                >
                  Discuter sur WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Private Dining & Catering Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#102A24]/12 bg-white p-6 shadow-xl sm:p-10">
              <h3 className="font-editorial text-2xl font-semibold text-[#102A24]">
                Demande de Devis Privé &amp; Traiteur
              </h3>
              <p className="mt-1 text-sm text-[#5A6560]">
                Décrivez votre projet — réponse sous quelques heures par notre
                responsable événements.
              </p>

              {success ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-semibold">Demande transmise avec succès</p>
                      <p className="mt-1 text-sm">{success}</p>
                      <button
                        type="button"
                        onClick={() => setSuccess(null)}
                        className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800 underline"
                      >
                        Envoyer une autre demande
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        Nom &amp; Société *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Jean-Paul Ndiaye"
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        Objet de la Demande
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      >
                        {INQUIRY_TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        E-mail (Optionnel)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="contact@entreprise.cm"
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        Date Souhaitée
                      </label>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                        Nombre d&apos;Invités Estimé
                      </label>
                      <input
                        type="text"
                        value={guestEstimate}
                        onChange={(e) => setGuestEstimate(e.target.value)}
                        placeholder="Ex. 35 personnes"
                        className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                      Votre Message &amp; Souhaits *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Précisez le type de menu souhaité, l'ambiance, les vins ou tout besoin spécifique..."
                      className="mt-1.5 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm outline-none focus:border-[#C89B3C] focus:bg-white"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C89B3C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24] shadow-md transition-colors hover:bg-[#DFBA67] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Envoi en cours..." : "Envoyer Ma Demande"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
