"use client";

import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Crown,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_EMAIL, BUSINESS_LOCATION } from "@/lib/fleet";

export function CorporateWeddingSection() {
  const [inquiryType, setInquiryType] = useState<string>("compte_entreprise");
  const [companyOrEvent, setCompanyOrEvent] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiry_type: inquiryType,
          company_or_event: companyOrEvent,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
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
          "Votre demande a bien été transmise à notre direction commerciale."
      );
      setCompanyOrEvent("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur réseau. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="entreprises"
      className="bg-[#0D111A] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              Comptes Corporate &amp; Grands Événements
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[#E5E7EB] sm:text-5xl">
              Délégations, Directions &amp;{" "}
              <span className="italic text-[#E8C96D]">Mariages d&apos;Exception</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E5E7EB]/70">
              Vous organisez la venue d&apos;un conseil d&apos;administration à Douala, un
              convoi diplomatique ou un cortège de mariage sur mesure ? Notre bureau
              de Bonamoussadi élabore un dispositif dédié avec tarifs préférentiels.
            </p>

            <div className="mt-8 space-y-4">
              <div className="obsidian-panel flex items-start gap-3.5 rounded-sm p-4">
                <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                    Contrats Cadres &amp; Facturation Mensuelle
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/65">
                    Comptes dédiés pour banques, cabinets, groupes pétroliers, ONG et
                    hôtels de Douala avec bons de commande.
                  </p>
                </div>
              </div>

              <div className="obsidian-panel flex items-start gap-3.5 rounded-sm p-4">
                <Crown className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                    Cortèges Mariage Coordonnés
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E5E7EB]/65">
                    Flotte homogène noir ou blanc perle, chauffeurs en costume et
                    repérage d&apos;itinéraire avant le jour J.
                  </p>
                </div>
              </div>

              <div className="obsidian-panel flex items-start gap-3.5 rounded-sm p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]">
                    Siège Social — Bonamoussadi
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#E5E7EB]/70">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {BUSINESS_LOCATION}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#E8C96D]">
                    <Mail className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {BUSINESS_EMAIL}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right inquiry form */}
          <div className="obsidian-panel rounded-sm p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-editorial text-2xl font-semibold text-[#E5E7EB]">
              Demander un Devis Sur-Mesure
            </h3>
            <p className="mt-1 text-xs text-[#E5E7EB]/60">
              Réponse garantie par notre direction commerciale sous quelques heures.
            </p>

            {successMsg ? (
              <div className="mt-6 space-y-5 rounded-sm border border-emerald-500/35 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                      Demande Transmise
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E5E7EB]/85">
                      {successMsg}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccessMsg(null)}
                  className="rounded-sm border border-[#E5E7EB]/20 px-4 py-2 text-xs font-medium text-[#E5E7EB] hover:border-[#D4AF37]/50"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                    >
                      Nature du Besoin
                    </label>
                    <select
                      id="inquiry-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option value="compte_entreprise">
                        Compte Entreprise &amp; Facturation
                      </option>
                      <option value="flotte_mariage">
                        Cortège Mariage &amp; Cérémonie
                      </option>
                      <option value="delegation_vip">
                        Délégation Officielle / VIP
                      </option>
                      <option value="location_longue_duree">
                        Location Longue Durée / Expatriés
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="company-event"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                    >
                      Entreprise ou Événement
                    </label>
                    <input
                      id="company-event"
                      type="text"
                      placeholder="Nom de la société ou cérémonie"
                      value={companyOrEvent}
                      onChange={(e) => setCompanyOrEvent(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                    >
                      Nom &amp; Fonction *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Votre nom complet"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                  >
                    Adresse E-mail Professionnelle
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="contact@entreprise.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                  >
                    Détails du Dispositif Souhaité *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Indiquez vos dates, le nombre de véhicules souhaités (Berlines, Prado, Range Rover), transferts DLA ou trajets prévus..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0D14] transition hover:bg-[#E8C96D] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Transmettre ma Demande de Devis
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
