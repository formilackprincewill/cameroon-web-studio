"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const INQUIRY_TOPICS = [
  "Séjour Diplomatique / Ambassade",
  "Long Séjour (30 nuits et plus)",
  "Délégation Officielle / Conférence",
  "Privatisation Piscine, Lounge ou Spa",
  "Conciergerie & Transferts VIP",
];

export default function DiplomaticInquiry() {
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organization,
          topic,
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

      setSuccessMsg(payload.message);
      setOrganization("");
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Merci de réessayer ou d'écrire sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="diplomatie"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7835]">
              Protocole, Ambassades &amp; Longs Séjours
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0D2E26] sm:text-4xl">
              Conventions Diplomatiques &amp; Entreprises
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525860] sm:text-base">
              Idéalement située à Bastos-Golf à proximité immédiate du Palais
              Présidentiel et des représentations diplomatiques, la Résidence
              Massou propose des contrats mensuels, une facturation officielle
              et un accueil protocolaire discret.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2E26]/10 bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Localisation Stratégique
                  </p>
                  <p className="mt-1 text-sm text-[#525860]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2E26]/10 bg-white p-4">
                <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Sérénité &amp; Discrétion
                  </p>
                  <p className="mt-1 text-sm text-[#525860]">
                    Accès contrôlé 24h/24, groupe électrogène industriel,
                    forage d&apos;eau autonome et parking souterrain privé.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2E26]/10 bg-white p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Ligne Directe &amp; WhatsApp
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0D2E26]">
                    {PHONE_DISPLAY}
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      `Bonjour ${BUSINESS_NAME}, nous souhaitons un devis diplomatique / long séjour.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7835] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Écrire à la Direction sur WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#0D2E26]/10 bg-white p-6 luxury-shadow sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-3 border-b border-[#0D2E26]/10 pb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D2E26] text-[#C5A059]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#0D2E26]">
                Demande de Devis Diplomatique ou Long Séjour
              </h3>
              <p className="text-xs text-[#525860]">
                Réponse personnalisée sous 2 heures par notre direction.
              </p>
            </div>
          </div>

          {successMsg ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D2E26]" />
                <div>
                  <p className="font-editorial text-xl text-[#0D2E26]">
                    Demande transmise avec succès
                  </p>
                  <p className="mt-1.5 text-sm text-[#525860]">{successMsg}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMsg(null)}
                    className="mt-4 rounded-full bg-[#0D2E26] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F3]"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Objet de la demande
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  >
                    {INQUIRY_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Ambassade / Institution / Société
                  </label>
                  <input
                    type="text"
                    placeholder="Ex. Ambassade, ONU, Banque Mondiale..."
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Nom &amp; Titre *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Votre nom complet"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+237 6XX XX XX XX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                  E-mail professionnel (optionnel)
                </label>
                <input
                  type="email"
                  placeholder="contact@institution.org"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                  Détails de votre besoin *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Précisez la durée souhaitée, le nombre d'appartements, les dates estimées et vos exigences protocolaires..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2E26] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F3] transition-all hover:bg-[#164438] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Transmission en cours...
                  </>
                ) : (
                  "Transmettre à la Direction"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
