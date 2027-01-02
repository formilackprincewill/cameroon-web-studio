"use client";

import { useState } from "react";
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  INQUIRY_EVENT_TYPES,
  buildWhatsAppUrl,
} from "@/lib/hotel-data";

export default function InquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState<string>(INQUIRY_EVENT_TYPES[0]);
  const [roomsNeeded, setRoomsNeeded] = useState<string>("5");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_type: eventType,
          rooms_needed: roomsNeeded ? Number(roomsNeeded) : undefined,
          preferred_date: preferredDate,
          message,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error ??
            "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMessage(
        payload.message ??
          "Votre demande a bien été transmise à la direction de l'Hôtel du Centre."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError("Erreur de connexion. Contactez-nous directement sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="groupes-affaires" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Group & Business Inquiry Form */}
          <div className="editorial-card rounded-3xl p-6 sm:p-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7F1D1D]">
              <Briefcase className="h-4 w-4 text-[#C59B5F]" />
              Devis Sur Mesure · Région de l&apos;Ouest
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#10213A]">
              Séjours d&apos;Affaires, Groupes &amp; Cérémonies de l&apos;Ouest
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5A6E]">
              Missions d&apos;entreprises, délégations ONG, cortèges de mariages
              ou funérailles traditionnelles dans la Mifi et les départements
              voisins : bénéficiez de tarifs dégressifs et d&apos;un accueil
              coordonné au Carrefour Total.
            </p>

            {successMessage && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="font-semibold">Demande bien reçue</p>
                  <p className="mt-1">{successMessage}</p>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq_name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    Nom / Entreprise / Famille *
                  </label>
                  <input
                    id="inq_name"
                    type="text"
                    required
                    placeholder="Ex. Cabinet Kamdem & Associés"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq_phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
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
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq_email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inq_email"
                    type="email"
                    placeholder="contact@organisation.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq_event"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    Motif du séjour *
                  </label>
                  <select
                    id="inq_event"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  >
                    {INQUIRY_EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq_rooms"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    Nombre de chambres estimé
                  </label>
                  <input
                    id="inq_rooms"
                    type="number"
                    min={1}
                    max={80}
                    value={roomsNeeded}
                    onChange={(e) => setRoomsNeeded(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq_date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                  >
                    Date souhaitée
                  </label>
                  <input
                    id="inq_date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq_message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                >
                  Détails de votre projet *
                </label>
                <textarea
                  id="inq_message"
                  rows={4}
                  required
                  placeholder="Précisez vos dates, besoins en petits-déjeuners, transferts vers Dschang/Foumban/Bandjoun ou facturation entreprise..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-3 text-sm text-[#10213A] placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#10213A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193052] disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi de votre demande...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer ma demande de devis
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: Carrefour Total Location Card */}
          <aside className="flex flex-col justify-between rounded-3xl bg-[#10213A] p-7 text-[#F9F8F5] shadow-xl shadow-[#10213A]/15 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                Adresse Stratégique
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                Carrefour Total, Bafoussam
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Installé au point névralgique du centre-ville de Bafoussam,
                l&apos;Hôtel du Centre vous place au croisement immédiat des
                banques, administrations, commerces et grands axes routiers de
                l&apos;Ouest.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/12 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="font-semibold text-white">Localisation</p>
                    <p className="mt-0.5 text-white/75">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="font-semibold text-white">
                      Horaires &amp; Réception
                    </p>
                    <p className="mt-0.5 text-white/75">{BUSINESS_HOURS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="font-semibold text-white">
                      Ligne Directe &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${BUSINESS_PHONE_E164}`}
                      className="mt-0.5 inline-block text-[#DFBE8C] hover:underline"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-white/12 bg-white/5 p-5">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBE8C]">
                  <Compass className="h-4 w-4 text-[#C59B5F]" />
                  Repères &amp; Accès Rapides
                </p>
                <ul className="mt-3 space-y-2 text-xs text-white/80">
                  <li className="flex justify-between">
                    <span>Carrefour Total / Banques &amp; Agences</span>
                    <span className="font-semibold text-white">Sur place</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Chefferie Supérieure de Bafoussam</span>
                    <span className="font-semibold text-white">10 min</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Aéroport de Bafoussam-Bamougoum</span>
                    <span className="font-semibold text-white">20 min</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Axes Bandjoun · Dschang · Foumban</span>
                    <span className="font-semibold text-white">Accès direct</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12">
              <a
                href={buildWhatsAppUrl(
                  `Bonjour ${BUSINESS_NAME}, je souhaite obtenir un devis ou des informations sur vos chambres au Carrefour Total.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C59B5F] px-5 py-3.5 text-sm font-semibold text-[#10213A] transition hover:bg-[#DFBE8C]"
              >
                <MessageCircle className="h-4 w-4" />
                Écrire à la Réception sur WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
