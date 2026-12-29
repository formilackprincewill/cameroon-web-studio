"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  INQUIRY_TOPICS,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
} from "@/lib/catalog";

export function EventsInquiry() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0].value);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          event_date: eventDate,
          guest_count: guestCount ? Number(guestCount) : 0,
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
          "Merci ! Notre équipe vous recontactera très rapidement."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setEventDate("");
      setGuestCount("");
      setMessage("");
    } catch {
      setErrorMsg("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="evenements"
      className="border-t border-[#0B4F6C]/10 bg-[#F2EDE3]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Location & Events Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D49A3A]">
              Événements, Excursions & Accès
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Mariages sur la plage, séminaires & découvertes de Kribi.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#111827]/75">
              Vous organisez une réception face à l&apos;océan, une retraite
              d&apos;équipe ou une excursion privée aux Chutes de la Lobé ?
              Notre équipe dédiée à Mpalla conçoit votre programme sur mesure.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0B4F6C]/12 bg-[#FAF8F4] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F6C]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    Adresse de la Résidence
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#111827]/70">
                    {BUSINESS_LOCATION} — Front de mer, à 10 min du centre-ville
                    de Kribi et à 20 min des Chutes de la Lobé.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0B4F6C]/12 bg-[#FAF8F4] p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B4F6C]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    Réception & Conciergerie 7j/7
                  </p>
                  <p className="mt-0.5 text-xs text-[#111827]/75">
                    <a
                      href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                      className="font-semibold text-[#0B4F6C] hover:underline"
                    >
                      {PRIMARY_PHONE}
                    </a>{" "}
                    /{" "}
                    <a
                      href={`tel:${SECONDARY_PHONE.replace(/\s+/g, "")}`}
                      className="font-semibold text-[#0B4F6C] hover:underline"
                    >
                      {SECONDARY_PHONE}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#0B4F6C]/12 bg-[#FAF8F4] p-4">
                <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#D49A3A]" />
                <div>
                  <p className="text-sm font-semibold text-[#111827]">
                    Excursions & Transferts
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#111827]/70">
                    Transferts privés depuis Douala / Yaoundé, sorties pirogue
                    sur la rivière Lobé et dîners privés sur la plage.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="rounded-3xl border border-[#0B4F6C]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]">
              <Sparkles className="h-4 w-4 text-[#D49A3A]" />
              <span>Demande de Devis ou d&apos;Information</span>
            </div>

            {successMsg && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="inq-topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                >
                  Objet de votre demande
                </label>
                <select
                  id="inq-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm font-medium text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                >
                  {INQUIRY_TOPICS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Votre nom"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    placeholder="+237 6 XX XX XX XX"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                  >
                    E-mail
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="vous@exemple.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                  >
                    Date envisagée
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-guests"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                  >
                    Nb. d&apos;invités
                  </label>
                  <input
                    id="inq-guests"
                    type="number"
                    min={0}
                    max={500}
                    placeholder="Ex. 40"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                >
                  Détails de votre projet *
                </label>
                <textarea
                  id="inq-message"
                  required
                  rows={4}
                  placeholder="Parlez-nous de votre mariage sur la plage, séminaire ou excursion à Kribi..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-[#FAF8F4] px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4F6C] px-7 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#07384D] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Envoi en cours…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-[#F4D28E]" />
                    <span>Envoyer ma demande à la conciergerie</span>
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
