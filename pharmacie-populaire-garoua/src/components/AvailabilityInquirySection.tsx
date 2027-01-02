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
  ShieldPlus,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  PHONE_LANDLINE,
  PHONE_MOBILE_2,
  PHONE_WHATSAPP,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TOPICS = [
  "Vérification de disponibilité d'un médicament",
  "Prise en charge Mutuelle / Assurance Santé",
  "Conseil posologique & pharmacien",
  "Pharmacie de garde & urgences",
  "Commande spéciale / Parapharmacie",
];

export default function AvailabilityInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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
          topic,
          insurance_provider: insuranceProvider,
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
          "Votre demande a bien été transmise à notre équipe officinale."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur réseau. Veuillez réessayer ou appeler l'officine.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="disponibilite" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#064E3B]/12 bg-white p-6 shadow-lg sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0D9488]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
                <ShieldPlus className="h-3.5 w-3.5" />
                <span>Disponibilité &amp; Mutuelles</span>
              </div>
              <h2 className="font-editorial mt-4 text-3xl font-semibold text-[#064E3B]">
                Vérifier un Médicament ou une Prise en Charge Mutuelle
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0F241D]/75">
                Besoin de confirmer la disponibilité d&apos;une spécialité
                pharmaceutique avant de vous déplacer ou de vérifier votre
                mutuelle ? Notre équipe vous répond rapidement.
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-[#0D9488]/25 bg-[#0D9488]/8 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" />
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#064E3B]">
                        Demande bien transmise
                      </h3>
                      <p className="mt-1 text-sm text-[#0F241D]/80">
                        {successMsg}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSuccessMsg(null)}
                        className="mt-4 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#043629]"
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
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Votre nom *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Oumarou Hamadou"
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 99 ..."
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Objet de la demande *
                      </label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      >
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Mutuelle / Assurance (optionnel)
                      </label>
                      <input
                        type="text"
                        value={insuranceProvider}
                        onChange={(e) => setInsuranceProvider(e.target.value)}
                        placeholder="Ex. AXA, Allianz, Saham, Activa..."
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nom@exemple.cm"
                      className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                      Médicament(s) recherché(s) ou question *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Indiquez le nom exact du médicament, le dosage souhaité ou votre question pour nos pharmaciens..."
                      className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#043629] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#C59B5F]" />
                        Envoyer à l&apos;Officine
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Quartier Présidentiel Location & Phones Card */}
          <div id="localisation" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#064E3B]/12 bg-[#064E3B] p-6 text-white shadow-xl sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EAD8]">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                  <span>Garoua · Région du Nord</span>
                </span>

                <h3 className="font-editorial mt-4 text-2xl font-semibold sm:text-3xl">
                  Nous Trouver au Quartier Présidentiel
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Idéalement située à proximité de la{" "}
                  <strong className="text-[#F3EAD8]">
                    Gare Routière Danay Express
                  </strong>
                  , notre officine vous accueille avec un accès rapide, un
                  espace conseil confidentiel et une chaîne du froid certifiée.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F3EAD8]">
                          Adresse Officine
                        </p>
                        <p className="mt-1 text-sm text-white/90">
                          {BUSINESS_ADDRESS}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F3EAD8]">
                          Horaires &amp; Gardes
                        </p>
                        <p className="mt-1 text-sm text-white/90">
                          {BUSINESS_HOURS}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                      <div className="w-full">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#F3EAD8]">
                          Lignes Directes &amp; Urgences
                        </p>
                        <div className="mt-2 space-y-1.5 text-sm">
                          <a
                            href={`tel:${PHONE_WHATSAPP.replace(/\s+/g, "")}`}
                            className="flex items-center justify-between text-white hover:text-[#F3EAD8]"
                          >
                            <span>{PHONE_WHATSAPP}</span>
                            <span className="rounded-full bg-[#0D9488] px-2 py-0.5 text-[10px] font-semibold">
                              WhatsApp
                            </span>
                          </a>
                          <a
                            href={`tel:${PHONE_MOBILE_2.replace(/\s+/g, "")}`}
                            className="block text-white/90 hover:text-[#F3EAD8]"
                          >
                            {PHONE_MOBILE_2}
                          </a>
                          <a
                            href={`tel:${PHONE_LANDLINE.replace(/\s+/g, "")}`}
                            className="block text-white/80 hover:text-[#F3EAD8]"
                          >
                            Fixe : {PHONE_LANDLINE}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4">
                <a
                  href={buildWhatsAppLink(
                    `Bonjour ${BUSINESS_NAME}, je souhaite vérifier la disponibilité d'un médicament au Quartier Présidentiel.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B5F] px-5 py-3.5 text-sm font-semibold text-[#064E3B] shadow-sm transition hover:bg-[#d2aa70]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp ({PHONE_WHATSAPP})
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
