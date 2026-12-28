"use client";

import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  PhoneCall,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/fleet";

export function CorporateInquiry() {
  const [inquiryType, setInquiryType] = useState<
    "lld_entreprise" | "flotte_mariage" | "protocole_aeroport" | "autre"
  >("lld_entreprise");
  const [companyOrEvent, setCompanyOrEvent] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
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
          inquiry_type: inquiryType,
          company_or_event: companyOrEvent.trim(),
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          message: message.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMsg(payload.message);
      setCompanyOrEvent("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur réseau. Veuillez réessayer ou nous appeler.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="entreprises" className="bg-[#070A10] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C69C6D]">
              Contrats Entreprises &amp; Mariages
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Flottes Sur-Mesure &amp; Location Longue Durée (LLD)
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              Vous représentez une entreprise, une mission diplomatique, une ONG
              ou organisez un mariage d&apos;exception à Douala ? Notre direction
              de Bonapriso conçoit des offres dédiées avec tarifs préférentiels
              et chauffeurs attitrés.
            </p>

            <div className="obsidian-card mt-8 space-y-5 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C69C6D]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Agence Principale Bonapriso
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#C69C6D]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Ligne Directe &amp; WhatsApp VIP
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      "Bonjour Gracia's Auto, je souhaite un devis LLD entreprise ou cortège mariage."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-xs text-[#DBB78D] hover:underline"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C69C6D]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Disponibilité Permanente
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    Agence ouverte Lun–Sam 07h30–19h30 · Transferts Aéroport DLA
                    &amp; astreinte chauffeurs 24h/24, 7j/7.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#C69C6D]" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Facturation &amp; Conformité B2B
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    Devis pro-forma sous 2h, factures normalisées, contrats
                    mensuels avec véhicule relais garanti.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="obsidian-card space-y-5 rounded-2xl p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Demander un Devis Personnalisé
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Réponse rapide de notre équipe commerciale de Bonapriso.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry_type"
                    className="text-xs font-medium text-[#E2E8F0]"
                  >
                    Type de besoin *
                  </label>
                  <select
                    id="inquiry_type"
                    value={inquiryType}
                    onChange={(e) =>
                      setInquiryType(
                        e.target.value as
                          | "lld_entreprise"
                          | "flotte_mariage"
                          | "protocole_aeroport"
                          | "autre"
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C69C6D]"
                  >
                    <option value="lld_entreprise">
                      Location Longue Durée (LLD) Entreprise / ONG
                    </option>
                    <option value="flotte_mariage">
                      Cortège Mariage &amp; Cérémonie Prestige
                    </option>
                    <option value="protocole_aeroport">
                      Protocole Aéroport DLA &amp; Délégation VIP
                    </option>
                    <option value="autre">Autre demande mobilité</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="company_or_event"
                    className="text-xs font-medium text-[#E2E8F0]"
                  >
                    Société ou Événement (optionnel)
                  </label>
                  <input
                    id="company_or_event"
                    type="text"
                    placeholder="Ex. Groupe Industriel / Mariage 18 Juillet"
                    value={companyOrEvent}
                    onChange={(e) => setCompanyOrEvent(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="inq_name"
                    className="text-xs font-medium text-[#E2E8F0]"
                  >
                    Nom &amp; Prénom *
                  </label>
                  <input
                    id="inq_name"
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq_phone"
                    className="text-xs font-medium text-[#E2E8F0]"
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
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq_email"
                    className="text-xs font-medium text-[#E2E8F0]"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inq_email"
                    type="email"
                    placeholder="contact@entreprise.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq_message"
                  className="text-xs font-medium text-[#E2E8F0]"
                >
                  Détails de votre projet (nombre de véhicules, durée, dates) *
                </label>
                <textarea
                  id="inq_message"
                  required
                  rows={4}
                  placeholder="Décrivez vos besoins : ex. 3 Prado TXL avec chauffeurs pour une délégation de 5 jours à Douala et Kribi..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-3 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69C6D] px-6 py-3.5 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#DBB78D] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer la demande de devis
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
