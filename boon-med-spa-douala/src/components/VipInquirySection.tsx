"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MapPin, Phone, Send } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TOPICS = [
  "Préparation Mariée & Cortège",
  "Abonnement & Cure VIP",
  "Consultation Dermatologique",
  "Coffret Cadeau & Privatisation",
] as const;

export function VipInquirySection() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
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
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          preferred_date: preferredDate,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Impossible d'envoyer votre demande.");
        return;
      }

      setSuccessMessage(
        payload.message || "Votre demande a bien été transmise à notre équipe."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="conciergerie"
      className="border-t border-[#1F1C1A]/8 bg-[#F2EDE6]/70 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C99A86]">
              Conciergerie Privée · Mariée &amp; VIP
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-medium text-[#1F1C1A] sm:text-5xl">
              Programmes sur-mesure &amp;{" "}
              <span className="italic text-[#233D38]">cures d&apos;exception</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B625C] sm:text-base">
              Vous préparez votre mariage à Douala, souhaitez un abonnement
              mensuel HydraFacial ou privatiser notre salon de détente pour un
              moment entre proches ? Écrivez directement à notre directrice de
              soins.
            </p>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-[#1F1C1A]/10 bg-white shadow-sm">
            <img
              src="/images/lounge.jpg"
              alt="Espace lounge et privatisation VIP BOON Med Spa Bonapriso"
              className="h-56 w-full object-cover"
            />
            <div className="space-y-3 p-6">
              <p className="flex items-start gap-2.5 text-sm text-[#1F1C1A]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A86]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <a
                href={buildWhatsAppLink(
                  "Bonjour BOON Med Spa, je souhaite échanger au sujet d'une cure VIP / privatisation."
                )}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-[#233D38] hover:underline"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C99A86]" />
                <span>{BUSINESS_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-[#1F1C1A]/10 bg-white p-6 shadow-sm sm:p-9 lg:col-span-7">
          {successMessage ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#233D38]/10 text-[#233D38]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-editorial text-3xl font-medium text-[#1F1C1A]">
                Demande transmise avec succès
              </h3>
              <p className="text-sm leading-relaxed text-[#6B625C]">
                {successMessage}
              </p>
              <button
                type="button"
                onClick={() => setSuccessMessage(null)}
                className="mt-2 rounded-full border border-[#233D38]/25 px-5 py-2.5 text-xs font-medium text-[#233D38] hover:bg-[#FAF8F5]"
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                  Objet de votre demande
                </label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        topic === item
                          ? "border-[#233D38] bg-[#233D38] text-[#FAF8F5]"
                          : "border-[#1F1C1A]/12 bg-[#FAF8F5]/70 text-[#1F1C1A] hover:border-[#233D38]/40"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="ex. Claire Essomba"
                    className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                    Période ou date envisagée
                  </label>
                  <input
                    type="text"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    placeholder="ex. Juin 2026 / Ce week-end"
                    className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                  Votre message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez vos attentes, nombre de personnes ou objectifs esthétiques..."
                  className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none focus:border-[#233D38] focus:bg-white"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#233D38] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] transition-colors hover:bg-[#182C28] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#C99A86]" />
                    Contacter la Conciergerie BOON
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
