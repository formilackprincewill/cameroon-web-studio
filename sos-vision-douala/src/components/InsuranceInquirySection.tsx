"use client";

import { useState, type FormEvent } from "react";
import {
  FileCheck2,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_PHONES,
  INSURANCE_PARTNERS,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Devis sur Ordonnance Ophtalmologique",
  "Prise en Charge Assurance / Mutuelle",
  "Renouvellement Lentilles de Contact",
  "Conseil Verres Progressifs ou Photochromiques",
  "Ajustage & Réparation Atelier",
];

export default function InsuranceInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [prescriptionDetails, setPrescriptionDetails] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          topic,
          insurance_provider: insuranceProvider,
          prescription_details: prescriptionDetails,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier les champs."
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Votre demande a bien été transmise à nos opticiens de Bonamoussadi."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setPrescriptionDetails("");
      setMessage("");
    } catch {
      setError(
        "Erreur de connexion. Vous pouvez aussi nous joindre directement par téléphone ou WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="devis-assurance" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="rounded-3xl border border-[#1E1B4B]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/25 bg-[#FEF3C7]/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#92400E]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#D97706]" />
              Ordonnance, Assurance &amp; Devis Optique
            </span>
            <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[#1E1B4B]">
              Obtenez un devis optique ou vérifiez votre prise en charge
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1E1B4B]/70">
              Transmettez-nous les références de votre ordonnance ou le nom de
              votre compagnie d&apos;assurance. Nos opticiens préparent votre
              estimation personnalisée sous 2 heures ouvrées.
            </p>

            {successMessage ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                  <div>
                    <h3 className="text-base font-semibold text-emerald-950">
                      Demande envoyée avec succès
                    </h3>
                    <p className="mt-1 text-sm text-emerald-900/80">
                      {successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-4 inline-flex items-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-emerald-900 shadow-xs hover:bg-emerald-100"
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
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Jean-Paul Kamga"
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Objet de votre demande *
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-insurance"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Compagnie d&apos;assurance / Mutuelle
                    </label>
                    <select
                      id="inquiry-insurance"
                      value={insuranceProvider}
                      onChange={(e) => setInsuranceProvider(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    >
                      <option value="">Aucune / Paiement direct</option>
                      {INSURANCE_PARTNERS.map((partner) => (
                        <option key={partner} value={partner}>
                          {partner}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Adresse e-mail (optionnel)
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="vous@exemple.cm"
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-rx"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Correction connue (OD / OG)
                    </label>
                    <input
                      id="inquiry-rx"
                      type="text"
                      value={prescriptionDetails}
                      onChange={(e) => setPrescriptionDetails(e.target.value)}
                      placeholder="Ex. OD -1.50 / OG -1.25 Add +1.50"
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-[#1E1B4B]"
                  >
                    Détails de votre besoin *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez le type de verres souhaités (anti-reflet, photochromiques, progressifs), votre budget ou toute question sur la prise en charge assurance..."
                    className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#312E81] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Envoyer ma Demande de Devis</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Bonamoussadi Location & 3 Phones */}
          <div
            id="localisation"
            className="flex flex-col justify-between rounded-3xl bg-[#1E1B4B] p-7 text-white shadow-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#FEF3C7]">
                <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                Bonamoussadi · Douala
              </span>

              <h3 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-white">
                Nous rendre visite au Centre SOS Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Idéalement situé au cœur de Bonamoussadi, notre cabinet optique
                et médical vous accueille avec ou sans rendez-vous pour vos
                bilans visuels, essayages et ajustages express.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                      Adresse
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {BUSINESS_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                      Horaires d&apos;ouverture
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {BUSINESS_HOURS}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/55">
                    <Phone className="h-4 w-4 text-[#D97706]" />
                    <span>Nos 3 lignes directes</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {BUSINESS_PHONES.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-colors hover:border-[#2563EB] hover:bg-white/10"
                      >
                        <span className="text-xs text-white/70">
                          {phone.label}
                        </span>
                        <span className="font-mono text-sm font-semibold text-white">
                          {phone.display}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60">
                <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                <span>Assurances &amp; Mutuelles acceptées</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {INSURANCE_PARTNERS.map((partner) => (
                  <span
                    key={partner}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/85"
                  >
                    {partner}
                  </span>
                ))}
              </div>

              <a
                href={buildWhatsAppLink(
                  "Bonjour SOS Vision Bonamoussadi, je souhaite envoyer une photo de mon ordonnance pour un devis optique."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Envoyer mon ordonnance sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
