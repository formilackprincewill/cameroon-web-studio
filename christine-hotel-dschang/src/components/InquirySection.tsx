"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Landmark,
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
  EVENT_INQUIRY_TYPES,
  buildWhatsAppUrl,
} from "@/lib/hotel-data";

export function InquirySection() {
  const [eventType, setEventType] = useState<string>(EVENT_INQUIRY_TYPES[0]);
  const [roomsNeeded, setRoomsNeeded] = useState<string>("5");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: eventType,
          rooms_needed: roomsNeeded ? Number(roomsNeeded) : undefined,
          preferred_date: preferredDate,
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

      setSuccessMsg(
        payload.message ||
          "Votre demande a bien été enregistrée. Notre équipe vous recontacte rapidement."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
      setPreferredDate("");
    } catch {
      setError("Erreur réseau. Merci de réessayer ou d'écrire sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="groupes-contact"
      className="py-20 lg:py-28 bg-[#F9F8F5] border-t border-[#14213D]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-10 shadow-lg border border-[#14213D]/10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A3412] mb-3">
              <span className="h-px w-8 bg-[#C59B5F]" />
              Groupes & Événements
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D] leading-tight">
              Colloques Universitaires, Séjours Familiaux & Cérémonies de l&apos;Ouest
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#14213D]/75 leading-relaxed">
              Vous organisez un colloque à l&apos;Université de Dschang, un regroupement
              familial ou des obsèques / cérémonies traditionnelles dans la Menoua ?
              Demandez un tarif groupe sur mesure avec restauration et blocs de chambres.
            </p>

            {successMsg ? (
              <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-emerald-950">
                      Demande transmise à la Direction
                    </h3>
                    <p className="mt-1 text-sm text-emerald-900/85">
                      {successMsg}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccessMsg(null)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#9A3412] hover:underline cursor-pointer"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="event_type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                    >
                      Type de séjour / événement *
                    </label>
                    <select
                      id="event_type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                    >
                      {EVENT_INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="rooms_needed"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                      >
                        Chambres
                      </label>
                      <input
                        id="rooms_needed"
                        type="number"
                        min={1}
                        max={60}
                        value={roomsNeeded}
                        onChange={(e) => setRoomsNeeded(e.target.value)}
                        className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="preferred_date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                      >
                        Date souhaitée
                      </label>
                      <input
                        id="preferred_date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq_name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                    >
                      Nom ou Organisation *
                    </label>
                    <input
                      id="inq_name"
                      type="text"
                      required
                      placeholder="Ex. Famille Dongmo / Faculté des Sciences"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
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
                      className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq_email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                  >
                    Adresse e-mail (optionnel)
                  </label>
                  <input
                    id="inq_email"
                    type="email"
                    placeholder="contact@organisation.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq_message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]/75 mb-1.5"
                  >
                    Détails de votre projet *
                  </label>
                  <textarea
                    id="inq_message"
                    rows={4}
                    required
                    placeholder="Précisez la durée du séjour, les besoins en restauration (petits-déjeuners, dîners de groupe), navettes ou horaires d'arrivée..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl bg-[#F9F8F5] border border-[#14213D]/15 px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#9A3412] resize-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-800">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9A3412] hover:bg-[#7C280C] disabled:opacity-60 text-white font-semibold px-6 py-3.5 text-sm transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer ma demande de devis groupe
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Foto-Fialah Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#14213D] text-[#F9F8F5] p-7 sm:p-8 shadow-xl border border-[#C59B5F]/25">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#C59B5F]/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#DFC394]">
                <MapPin className="h-3.5 w-3.5" />
                Quartier Foto-Fialah · Dschang
              </div>

              <h3 className="font-display text-3xl font-semibold text-white mt-4">
                Au cœur des Hauts-Plateaux de l&apos;Ouest
              </h3>
              <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                Situé dans l&apos;un des quartiers les plus paisibles et verdoyants
                de Dschang, {BUSINESS_NAME} vous place à quelques minutes des sites
                emblématiques de la ville climatique.
              </p>

              <div className="mt-6 space-y-4 text-sm border-t border-white/10 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#C59B5F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#DFC394]">
                      Adresse
                    </p>
                    <p className="text-white/90 mt-0.5">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#C59B5F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#DFC394]">
                      Horaires & Accueil
                    </p>
                    <p className="text-white/90 mt-0.5">{BUSINESS_HOURS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#C59B5F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#DFC394]">
                      Réception & WhatsApp Direct
                    </p>
                    <a
                      href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                      className="text-white font-semibold hover:text-[#DFC394] transition-colors mt-0.5 inline-block"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#0E182E] border border-white/10 p-4 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DFC394] flex items-center gap-2">
                  <Landmark className="h-4 w-4" />
                  Repères à proximité immédiate
                </p>
                <ul className="space-y-1.5 text-xs text-white/80">
                  <li className="flex justify-between">
                    <span>Centre Climatique de Dschang</span>
                    <span className="text-[#DFC394]">~4 min</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Université de Dschang (Campus)</span>
                    <span className="text-[#DFC394]">~6 min</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Lac Municipal & Musée des Civilisations</span>
                    <span className="text-[#DFC394]">~7 min</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Centre-ville & Marché de Dschang</span>
                    <span className="text-[#DFC394]">~8 min</span>
                  </li>
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Bonjour ${BUSINESS_NAME}, pouvez-vous m'envoyer l'itinéraire vers le quartier Foto-Fialah ?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C59B5F] hover:bg-[#b58a4d] text-[#14213D] font-semibold py-3 px-4 text-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Demander l&apos;itinéraire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
