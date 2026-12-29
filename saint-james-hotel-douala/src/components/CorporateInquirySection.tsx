"use client";

import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
} from "@/lib/hotel";
import { INQUIRY_TOPICS } from "@/lib/validation";

export default function CorporateInquirySection() {
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    INQUIRY_TOPICS[0]
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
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
          customer_phone: customerPhone,
          customer_email: customerEmail,
          company_name: companyName,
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
        payload.message || "Votre demande a bien été transmise à notre équipe."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setCompanyName("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur réseau. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="affaires" className="bg-ivory-soft/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Location & Corporate Services */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-bronze">
                Affaires, Séminaires &amp; Navettes
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-royal sm:text-5xl">
                Un accompagnement sur mesure à Douala
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-royal/75 sm:text-base">
                Organisez vos journées d&apos;étude, accueillez vos cadres en
                mission longue durée ou planifiez un transfert privé depuis
                l&apos;Aéroport International de Douala.
              </p>
            </div>

            <div className="rounded-3xl border border-gold/30 bg-royal p-7 text-ivory">
              <h3 className="font-serif text-2xl font-semibold text-gold-light">
                Nous situer à Bonamoussadi
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-ivory/85">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="block text-ivory">Adresse</strong>
                    {BUSINESS_ADDRESS}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="block text-ivory">
                      Accès &amp; Proximité
                    </strong>
                    À 20 min de l&apos;Aéroport de Douala · Accès rapide vers
                    Makepe, Kotto, Akwa et Bonanjo.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <strong className="block text-ivory">
                      Ligne Directe &amp; WhatsApp
                    </strong>
                    <a
                      href={`tel:+${BUSINESS_PHONE_E164}`}
                      className="text-gold-light hover:underline"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-gold/25 bg-ivory p-5">
              <div className="flex items-center gap-2.5 text-bronze">
                <Briefcase className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Tarifs Corporate &amp; Expatriés
                </span>
              </div>
              <p className="mt-2 text-sm text-royal/75">
                Conditions préférentielles dès 7 nuits consécutives, facturation
                entreprise avec TVA et service blanchisserie inclus sur devis.
              </p>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-gold/30 bg-white p-6 shadow-sm sm:p-9">
              <h3 className="font-serif text-2xl font-semibold text-royal sm:text-3xl">
                Demande de devis ou transfert privé
              </h3>
              <p className="mt-1.5 text-sm text-royal/70">
                Réponse garantie sous 2 heures par notre service conciergerie.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <h4 className="font-serif text-2xl font-semibold text-royal">
                        Demande transmise
                      </h4>
                      <p className="mt-1 text-sm text-royal/80">{successMsg}</p>
                      <button
                        type="button"
                        onClick={() => setSuccessMsg(null)}
                        className="mt-4 rounded-full bg-royal px-5 py-2 text-xs font-semibold uppercase tracking-wider text-ivory"
                      >
                        Envoyer une autre demande
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                    >
                      Objet de votre demande
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) =>
                        setTopic(
                          e.target.value as (typeof INQUIRY_TOPICS)[number]
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-3 text-sm font-medium text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="Ex. Claire Mbarga"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-2.5 text-sm text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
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
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-2.5 text-sm text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        E-mail professionnel (facultatif)
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        placeholder="contact@societe.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-2.5 text-sm text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        Entreprise / Organisation (facultatif)
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        placeholder="Ex. Groupe Atlantique Douala"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-2.5 text-sm text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                    >
                      Détails de votre projet *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      placeholder="Indiquez vos dates souhaitées, le nombre de participants ou le numéro de vol pour un transfert aéroport..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-royal/20 bg-ivory/40 px-4 py-2.5 text-sm text-royal focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/30"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-royal-soft disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-gold" />
                        Envoyer ma demande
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
