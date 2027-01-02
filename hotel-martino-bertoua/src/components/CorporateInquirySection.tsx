"use client";

import { FormEvent, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const INQUIRY_TYPES = [
  "Séminaire & Salle de Réunion VIP",
  "Mission Institutionnelle & ONG",
  "Long Séjour Corporate (7+ nuits)",
  "Banquet, Cocktail & Restauration",
  "Autre Demande Direction",
];

export default function CorporateInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          organization,
          inquiry_type: inquiryType,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ??
            "Impossible d'envoyer votre demande pour le moment."
        );
      } else {
        setSuccessMessage(
          payload.message ??
            "Votre demande a bien été transmise à la direction."
        );
        setCustomerName("");
        setCustomerPhone("");
        setCustomerEmail("");
        setOrganization("");
        setMessage("");
      }
    } catch {
      setError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="seminaires" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Location & Corporate info */}
          <div id="contact" className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Affaires, Délégations &amp; Accès
            </p>
            <h2 className="font-serif-display mt-3 text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
              Séminaires, Missions Institutionnelles &amp; Longs Séjours
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Stratégiquement implanté sur la{" "}
              <strong className="text-emerald-deep">Route Nationale N10</strong>{" "}
              au quartier Koume-Bonis à Bertoua, l&apos;Hôtel Martino accueille
              vos ateliers régionaux, missions d&apos;entreprises forestières et
              minières, ONG et délégations officielles avec devis sur mesure et
              facturation conforme.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-sm border border-emerald-deep/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-emerald-deep text-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mahogany/80">
                    Adresse
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-emerald-deep">
                    {HOTEL_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-sm border border-emerald-deep/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-emerald-deep text-gold">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mahogany/80">
                    Réception &amp; Réservations Directes
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm font-semibold text-emerald-deep">
                    <a
                      href={HOTEL_INFO.phonePrimaryHref}
                      className="hover:text-gold-dark"
                    >
                      {HOTEL_INFO.phonePrimary} (Appels &amp; WhatsApp)
                    </a>
                    <a
                      href={HOTEL_INFO.phoneSecondaryHref}
                      className="hover:text-gold-dark"
                    >
                      {HOTEL_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-sm border border-emerald-deep/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-emerald-deep text-gold">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mahogany/80">
                    Horaires d&apos;Ouverture
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-emerald-deep">
                    {HOTEL_INFO.hours}
                  </p>
                  <p className="text-xs text-muted">{HOTEL_INFO.meetingHours}</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={`${HOTEL_INFO.whatsappUrl}?text=${encodeURIComponent(
                  "Bonjour Hôtel Martino, je souhaite un devis pour un séminaire ou un séjour de groupe à Bertoua."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-emerald-deep bg-emerald-deep px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-emerald-forest sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                <span>Discuter sur WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Corporate Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-emerald-deep/10 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3 border-b border-emerald-deep/10 pb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-sand text-mahogany">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif-display text-2xl font-semibold text-emerald-deep">
                    Demander un Devis Corporate ou Groupe
                  </h3>
                  <p className="text-xs text-muted">
                    Réponse rapide de notre direction commerciale à Bertoua
                  </p>
                </div>
              </div>

              {successMessage && (
                <div className="mt-6 flex items-start gap-3 rounded-sm border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-semibold">Demande envoyée avec succès</p>
                    <p className="mt-0.5 text-emerald-800">{successMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    Nom &amp; Prénom *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex : Clarisse Mballa"
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-org"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    Entreprise / Institution / ONG
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Ex : Ministère, ONG, Entreprise…"
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    E-mail Professionnel
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="contact@organisation.org"
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inq-type"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    Objet de la Demande
                  </label>
                  <select
                    id="inq-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm font-medium text-ink focus:border-gold focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                  >
                    Détails de Votre Projet (Dates, Participants, Besoins) *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ex : Atelier de 3 jours pour 25 participants avec Salle de Réunion VIP, pauses-café, déjeuners et 12 chambres…"
                    className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="sm:col-span-2 rounded-sm border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                    {error}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-mahogany px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-emerald-deep disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold" />
                        <span>Envoi en cours…</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-gold" />
                        <span>Envoyer Ma Demande de Devis</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
