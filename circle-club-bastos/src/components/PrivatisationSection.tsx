"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  EVENT_TYPES,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function PrivatisationSection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState<string>("30");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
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
          event_type: eventType,
          guest_count: guestCount ? Number(guestCount) : undefined,
          preferred_date: preferredDate,
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier les champs."
        );
        return;
      }

      setSuccessMessage(payload.message);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setError(
        "Erreur de connexion. Contactez directement notre conciergerie sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="privatisation" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Privatisation & Corporate After-Work Inquiry Form */}
          <div className="velvet-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#E5A93B]">
              <Sparkles className="h-3.5 w-3.5" />
              Privatisation &amp; Événements Sur-Mesure
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold text-[#F9F6F0] sm:text-5xl">
              Privatisation Rooftop, Anniversaires &amp; Corporate After-Work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F9F6F0]/70">
              Offrez à vos invités un coucher de soleil d&apos;exception au cœur
              de Bastos. Menus afro-fusion dédiés, bar à cocktails privatif, DJ
              résident et service conciergerie sur mesure.
            </p>

            {successMessage ? (
              <div className="mt-6 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-200">
                      Demande envoyée avec succès
                    </p>
                    <p className="mt-1 text-sm text-[#F9F6F0]/80">
                      {successMessage}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccessMessage(null)}
                  className="mt-4 rounded-xl border border-[#F9F6F0]/15 px-4 py-2 text-xs font-semibold text-[#F9F6F0] hover:border-[#E5A93B]/45"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Nom / Entreprise *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Direction Commerciale / Mireille N."
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Invités estimés
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={300}
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                    Email professionnel ou personnel (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="contact@entreprise.cm"
                    className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                    Détails de votre événement *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez votre ambiance souhaitée, budget indicatif, besoins traiteur/champagne ou sonorisation DJ..."
                    className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E5A93B] to-[#C2410C] px-6 py-3.5 text-sm font-bold text-[#0A0D14] transition hover:brightness-110 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Demander un Devis Privatisation
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Bastos Location & Concierge Details */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="velvet-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E5A93B]">
                Nous Rejoindre à Yaoundé
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold text-[#F9F6F0]">
                Au cœur du Quartier Bastos
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F9F6F0]/70">
                Idéalement situé dans le quartier diplomatique et résidentiel de
                Bastos, juste derrière le Laboratoire Meka, avec accès rapide et
                parking sécurisé.
              </p>

              <div className="mt-6 space-y-5 border-t border-[#F9F6F0]/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5A93B]/30 bg-[#E5A93B]/10 text-[#E5A93B]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F9F6F0]/55">
                      Adresse
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F9F6F0]">
                      {BUSINESS_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5A93B]/30 bg-[#E5A93B]/10 text-[#E5A93B]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F9F6F0]/55">
                      Horaires d&apos;ouverture
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F9F6F0]">
                      {BUSINESS_HOURS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5A93B]/30 bg-[#E5A93B]/10 text-[#E5A93B]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F9F6F0]/55">
                      Conciergerie &amp; Réservations
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {BUSINESS_PHONES.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="text-sm font-semibold text-[#F9F6F0] transition hover:text-[#E5A93B]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#F9F6F0]/10 pt-6">
                <a
                  href={buildWhatsAppLink(
                    `Bonjour ${BUSINESS_NAME}, je souhaite des informations pour une réservation ou privatisation à Bastos.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp Conciergerie
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5A93B]/20 bg-gradient-to-br from-[#151A24] to-[#0A0D14] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5A93B]">
                Dress Code &amp; Esprit
              </p>
              <p className="font-display mt-2 text-2xl font-semibold text-[#F9F6F0]">
                Chic &amp; Décontracté au Crépuscule
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#F9F6F0]/70">
                Dès 17h00, le rooftop s&apos;anime autour de nos cocktails
                signature, grillades braisées et DJ sets soigneusement curatés.
                Réservation conseillée les vendredis, samedis et dimanches.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
