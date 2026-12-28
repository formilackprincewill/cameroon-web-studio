"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Send,
} from "lucide-react";
import {
  BUSINESS_CITY,
  BUSINESS_DISTRICT,
  INQUIRY_TOPICS,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function CorporateInquirySection() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0].value);
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [estimatedDate, setEstimatedDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: customerName,
          company_name: companyName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          estimated_date: estimatedDate,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Merci ! Notre équipe à Makepe vous répondra très rapidement."
      );
      setCustomerName("");
      setCompanyName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEstimatedDate("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur réseau. Veuillez réessayer ou nous écrire sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="entreprises" className="bg-[#F3EFE6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column: Location, Corporate & Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7C5A34]">
                Entreprises, Séminaires &amp; Conciergerie
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#111827] sm:text-5xl">
                Séminaires, transferts aéroport &amp; longs séjours.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                Vous organisez une journée d&apos;étude à Douala, un séjour
                d&apos;équipe longue durée ou un accueil VIP dès l&apos;aéroport
                de Douala (DLA) ? Notre équipe dédiée prépare votre devis sur
                mesure.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#7C5A34]/15 bg-[#FAF8F4] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C59B5F]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7C5A34]">
                    Localisation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                    {BUSINESS_DISTRICT}
                  </p>
                  <p className="text-xs text-[#4B5563]">{BUSINESS_CITY}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C59B5F]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7C5A34]">
                    Réception &amp; WhatsApp 24/7
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                    <a
                      href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                      className="hover:text-[#7C5A34]"
                    >
                      {PRIMARY_PHONE_DISPLAY}
                    </a>
                  </p>
                  <p className="text-sm font-medium text-[#374151]">
                    <a
                      href={`tel:${SECONDARY_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                      className="hover:text-[#7C5A34]"
                    >
                      {SECONDARY_PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#C59B5F]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7C5A34]">
                    Horaires
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111827]">
                    Accueil &amp; Sécurité 24h/24 · 7j/7
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    Restaurant &amp; Lounge ouverts tous les jours de 6h30 à
                    23h00
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Bonjour Hotel Zetta Douala, je souhaite obtenir des informations sur vos chambres et services corporate à Makepe."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#1f2937]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                  <span>Écrire à la conciergerie WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#7C5A34]/15 bg-white p-4">
                <Building2 className="h-5 w-5 text-[#C59B5F]" />
                <p className="mt-2 text-xs font-semibold text-[#111827]">
                  Conventions Entreprises
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#6B7280]">
                  Tarifs préférentiels pour séjours mensuels et missions
                  professionnelles.
                </p>
              </div>
              <div className="rounded-2xl border border-[#7C5A34]/15 bg-white p-4">
                <Plane className="h-5 w-5 text-[#C59B5F]" />
                <p className="mt-2 text-xs font-semibold text-[#111827]">
                  Navette Aéroport DLA
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#6B7280]">
                  Chauffeur privé climatisé avec accueil nominatif dès votre
                  vol.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#7C5A34]/15 bg-white p-6 shadow-xl shadow-[#111827]/5 sm:p-8">
              <h3 className="font-editorial text-2xl font-semibold text-[#111827] sm:text-3xl">
                Demande de devis ou transfert sur mesure
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Réponse rapide par téléphone, WhatsApp ou e-mail par notre
                équipe de Makepe.
              </p>

              {successMsg ? (
                <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <h4 className="font-semibold text-emerald-950">
                        Demande transmise avec succès
                      </h4>
                      <p className="mt-1 text-sm text-emerald-900/85">
                        {successMsg}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="rounded-full bg-[#111827] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4]"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                    >
                      Objet de votre demande *
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm font-medium text-[#111827] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="Ex. Clarisse Njoya"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Entreprise / Organisation
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        placeholder="Optionnel"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        E-mail professionnel
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        placeholder="contact@entreprise.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-date"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                    >
                      Date souhaitée (optionnel)
                    </label>
                    <input
                      id="inquiry-date"
                      type="date"
                      value={estimatedDate}
                      onChange={(e) => setEstimatedDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                    >
                      Votre besoin (participants, numéro de vol, durée du séjour…) *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      placeholder="Décrivez votre besoin afin que notre équipe vous prépare une proposition adaptée..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C59B5F] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#111827] transition-all hover:bg-[#d6af74] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Envoyer ma demande</span>
                      </>
                    )}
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
