"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  EVENT_TOPICS,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function EventsInquiry() {
  const [eventType, setEventType] = useState<string>(EVENT_TOPICS[0]);
  const [eventDate, setEventDate] = useState("");
  const [expectedGuests, setExpectedGuests] = useState(50);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: eventType,
          event_date: eventDate,
          expected_guests: expectedGuests,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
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

      setSuccessMessage(
        payload.message ||
          "Votre demande a bien été transmise à notre équipe Événements."
      );
      setMessage("");
      setEventDate("");
    } catch {
      setError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappDirect = buildWhatsAppLink(
    "Bonjour Makepe Palace Hotel, je souhaite organiser un événement / séminaire au bord de la piscine."
  );

  return (
    <section
      id="evenements"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0D9488]">
            Événements, Séminaires &amp; Mariages
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0E294B] sm:text-4xl">
            Célébrez au bord de la piscine ou réunissez vos équipes.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#0E294B]/75">
            De la journée d&apos;étude d&apos;entreprise au cocktail de mariage
            sous les étoiles de Makepe, notre équipe conçoit votre formule
            traiteur, salle équipée et hébergement de groupe sur mesure.
          </p>

          <div className="mt-8 space-y-4 rounded-3xl border border-[#0E294B]/12 bg-[#0E294B] p-6 text-[#FAF7F2]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0D9488]/20 px-3 py-1 text-xs font-semibold text-[#D4A045]">
              <Sparkles className="h-3.5 w-3.5" />
              Accès &amp; Contact Direct
            </div>

            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-white">Adresse</p>
                  <p className="text-[#FAF7F2]/75">{BUSINESS_LOCATION}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A045]" />
                <div>
                  <p className="font-semibold text-white">
                    Téléphone &amp; WhatsApp
                  </p>
                  <p className="text-[#FAF7F2]/75">{BUSINESS_PHONE_DISPLAY}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-white">Horaires</p>
                  <p className="text-[#FAF7F2]/75">
                    Réception 24h/24 · Restaurant &amp; Piscine 07h00 – 23h30
                  </p>
                </div>
              </div>
            </div>

            <a
              href={whatsappDirect}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A045] px-5 py-3 text-sm font-semibold text-[#081A31] transition-colors hover:bg-[#e3b157]"
            >
              <MessageCircle className="h-4 w-4" />
              Discuter avec notre coordinateur
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#0E294B]/12 bg-white p-6 shadow-xl shadow-[#0E294B]/5 sm:p-8">
            <h3 className="font-editorial text-2xl font-semibold text-[#0E294B]">
              Demander un devis sur mesure
            </h3>
            <p className="mt-1 text-sm text-[#0E294B]/70">
              Réponse personnalisée sous quelques heures par téléphone ou
              WhatsApp.
            </p>

            {successMessage ? (
              <div className="mt-6 space-y-4 rounded-2xl border border-[#0D9488]/30 bg-[#E6F6F4] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" />
                  <div>
                    <p className="font-semibold text-[#0E294B]">
                      Demande envoyée avec succès
                    </p>
                    <p className="mt-1 text-sm text-[#0E294B]/80">
                      {successMessage}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccessMessage(null)}
                  className="rounded-full bg-[#0E294B] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2]"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="event_type"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                  >
                    Type d&apos;événement *
                  </label>
                  <select
                    id="event_type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                  >
                    {EVENT_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="event_date"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Date souhaitée
                    </label>
                    <input
                      id="event_date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="expected_guests"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Nombre d&apos;invités estimé
                    </label>
                    <input
                      id="expected_guests"
                      type="number"
                      min={1}
                      max={1000}
                      value={expectedGuests}
                      onChange={(e) => setExpectedGuests(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Nom ou Société *
                    </label>
                    <input
                      id="inq_name"
                      type="text"
                      required
                      placeholder="Ex. Direction Commerciale / Mme Ndi"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="inq_phone"
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq_email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inq_email"
                    type="email"
                    placeholder="contact@entreprise.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq_message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                  >
                    Détails de votre projet *
                  </label>
                  <textarea
                    id="inq_message"
                    rows={3}
                    required
                    placeholder="Précisez vos besoins : privatisation piscine, pauses-café, buffet gastronomique, nombre de chambres..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                </div>

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b7e74] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer ma demande d&apos;événement
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
