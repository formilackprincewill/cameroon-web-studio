"use client";

import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Globe2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_NAME,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  buildWhatsAppLink,
} from "@/lib/catalog";
import { INQUIRY_TOPICS } from "@/lib/validation";

export function CorporateInquirySection() {
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(
    "Relocation Corporate"
  );
  const [preferredDistrict, setPreferredDistrict] = useState("bonapriso");
  const [companyOrOrigin, setCompanyOrOrigin] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          preferred_district: preferredDistrict,
          company_or_origin: companyOrOrigin,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          message,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier vos champs."
        );
        return;
      }

      setSuccessMsg(payload.message);
      setCompanyOrOrigin("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Contactez-nous directement sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="entreprises"
      className="bg-[#0F172A] py-20 text-[#FAF9F6] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Editorial Pitch & Direct Contacts */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                Relocation Corporate · Séjours Mensuels · Diaspora
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Un devis sur mesure pour vos séjours longue durée à Douala.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Nous accompagnons les directions RH, consultants internationaux,
                ONG et familles de la diaspora avec des tarifs mensuels
                dégressifs, facturation société et accueil personnalisé dès
                l&apos;aéroport.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Comptes Entreprises & Facturation
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      Contrats mensuels flexibles à Bali, Bonapriso ou Akwa avec
                      facture pro-forma et interlocuteur dédié.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Accueil Diaspora Camerounaise
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      Réservez depuis Paris, Bruxelles, Montréal ou Londres avec
                      visite vidéo WhatsApp en direct avant votre vol.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#C59B5F]/30 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C59B5F]">
                Ligne Directe Conciergerie Douala
              </p>
              <div className="mt-3 space-y-2 text-sm">
                <a
                  href={`tel:${PHONE_PRIMARY.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 font-semibold text-white hover:text-[#C59B5F]"
                >
                  <Phone className="h-4 w-4 text-[#C59B5F]" />
                  {PHONE_PRIMARY}
                </a>
                <a
                  href={`tel:${PHONE_SECONDARY.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 font-semibold text-white hover:text-[#C59B5F]"
                >
                  <Phone className="h-4 w-4 text-[#C59B5F]" />
                  {PHONE_SECONDARY}
                </a>
                <p className="flex items-center gap-2.5 pt-1 text-xs text-white/65">
                  <MapPin className="h-4 w-4 text-[#C59B5F]" />
                  Bali (Rue Prince Bell) · Bonapriso · Akwa, Douala
                </p>
              </div>
              <a
                href={buildWhatsAppLink(
                  `Bonjour ${BUSINESS_NAME}, je souhaite un devis pour un séjour mensuel / corporate à Douala.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F6E56] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0C5A46]"
              >
                <MessageCircle className="h-4 w-4" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-3xl border border-white/10 bg-[#FAF9F6] p-6 text-[#0F172A] shadow-2xl sm:p-8 lg:col-span-7">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
              Demande Corporate, Mensuelle ou Diaspora
            </h3>
            <p className="mt-1.5 text-sm text-[#0F172A]/70">
              Précisez vos dates, durée et quartier souhaité. Réponse garantie
              sous 2 heures.
            </p>

            {successMsg && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#0F6E56]/25 bg-[#0F6E56]/10 p-4 text-sm text-[#0F172A]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6E56]" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-topic"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Objet de la demande
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) =>
                      setTopic(e.target.value as (typeof INQUIRY_TOPICS)[number])
                    }
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-district"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Quartier privilégié
                  </label>
                  <select
                    id="inq-district"
                    value={preferredDistrict}
                    onChange={(e) => setPreferredDistrict(e.target.value)}
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:outline-none"
                  >
                    <option value="bonapriso">Bonapriso</option>
                    <option value="bali">Bali (Rue Prince Bell)</option>
                    <option value="akwa">Akwa</option>
                    <option value="indifferent">Indifférent / Conseillez-moi</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Ex. Claire Mbarga"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-org"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Entreprise ou Ville de résidence
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    placeholder="Ex. Bolloré / Paris, France"
                    value={companyOrOrigin}
                    onChange={(e) => setCompanyOrOrigin(e.target.value)}
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    placeholder="+237 6 XX XX XX XX / +33 ..."
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                  >
                    Adresse e-mail
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="contact@entreprise.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                >
                  Détails de votre séjour ou besoin *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  required
                  placeholder="Ex. Nous recherchons un appartement 2 chambres à Bonapriso pour 2 mois à compter du 15 juillet avec navette aéroport et facture société..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#0F172A]/15 bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-4 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#1E293B] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#C59B5F]" />
                    Envoyer ma demande de devis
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
