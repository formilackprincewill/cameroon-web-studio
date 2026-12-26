"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  PartyPopper,
  Phone,
  Send,
} from "lucide-react";
import {
  BRANCHES,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  type BranchId,
} from "@/lib/catalog";

const EVENT_TYPES = [
  "Anniversaire & Gâteau Glacé Sur Mesure",
  "Mariage & Buffet de Desserts",
  "Pause Café & Cocktail Entreprise",
  "Bar à Glaces Mobile à Douala",
  "Autre Événement Privé",
];

export function EventsInquiry() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [branch, setBranch] = useState<BranchId>("bonapriso");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [guestEstimate, setGuestEstimate] = useState("40 personnes");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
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
          branch,
          event_type: eventType,
          guest_estimate: guestEstimate,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(
          json.error ||
            "Impossible d'envoyer votre demande. Vérifiez les informations."
        );
        return;
      }

      setSuccessMessage(
        json.message ||
          "Merci ! Notre équipe Traiteur & Événements vous contactera très rapidement."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError("Erreur de connexion au serveur. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="evenements" className="bg-[#F6EFE6]/70 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#B83B5E] uppercase">
            <PartyPopper className="h-4 w-4" />
            Traiteur Glacé & Événements
          </div>
          <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#2C1A12] sm:text-5xl">
            Sublimez vos réceptions à Douala.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4E3428]">
            Mariages, anniversaires, cocktails d&apos;entreprise ou baptêmes :
            notre atelier prépare vos pièces montées glacées, buffets de
            mignardises et bars à glaces artisanales avec service dédié.
          </p>

          <div className="mt-8 space-y-3 rounded-2xl border border-[#2C1A12]/10 bg-[#FDFBF7] p-5">
            <p className="text-xs font-semibold tracking-wider text-[#B83B5E] uppercase">
              Service Client & Devis Rapide
            </p>
            <div className="flex items-center gap-3 text-sm text-[#2C1A12]">
              <Phone className="h-4 w-4 text-[#D4A359]" />
              <span>
                {PRIMARY_PHONE} / {SECONDARY_PHONE}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#2C1A12]">
              <Mail className="h-4 w-4 text-[#D4A359]" />
              <span>Akwa · Bonapriso · Bonamoussadi, Douala</span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#2C1A12]/10 bg-[#FDFBF7] p-6 shadow-sm sm:p-8">
            {successMessage ? (
              <div className="space-y-4 py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-editorial text-3xl font-semibold text-[#2C1A12]">
                  Demande transmise !
                </h3>
                <p className="mx-auto max-w-md text-sm text-[#4E3428]">
                  {successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setSuccessMessage(null)}
                  className="inline-flex rounded-full border border-[#2C1A12]/20 px-5 py-2 text-xs font-semibold text-[#2C1A12] hover:bg-[#F6EFE6]"
                >
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-editorial text-2xl font-semibold text-[#2C1A12]">
                  Demander un devis Traiteur / Événement
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                      Nom ou Entreprise *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Cabinet Douala Conseil"
                      className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                      Salon de référence
                    </label>
                    <select
                      value={branch}
                      onChange={(e) => setBranch(e.target.value as BranchId)}
                      className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                    >
                      {BRANCHES.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                      Nombre d&apos;invités
                    </label>
                    <input
                      type="text"
                      value={guestEstimate}
                      onChange={(e) => setGuestEstimate(e.target.value)}
                      placeholder="Ex. 60 personnes"
                      className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="contact@exemple.cm"
                    className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] focus:border-[#B83B5E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#2C1A12]">
                    Votre projet & date souhaitée *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Parlez-nous de la date, du lieu à Douala, des parfums souhaités ou du format de gâteau glacé…"
                    className="w-full rounded-xl border border-[#2C1A12]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#2C1A12] placeholder:text-[#4E3428]/45 focus:border-[#B83B5E] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2C1A12] px-6 py-3.5 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#B83B5E] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer ma Demande Événement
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
