"use client";

import { useState, type FormEvent } from "react";
import {
  Sparkles,
  Users,
  Music,
  Wine,
  CheckCircle2,
  AlertCircle,
  Send,
} from "lucide-react";
import { EVENT_TYPES } from "@/lib/catalog";

export default function InquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [guestCount, setGuestCount] = useState(15);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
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
          guest_count: Number(guestCount),
          preferred_date: preferredDate,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || "Impossible d'envoyer votre demande. Vérifiez vos champs."
        );
      } else {
        setSuccessMsg(data.message);
        setCustomerName("");
        setCustomerPhone("");
        setCustomerEmail("");
        setPreferredDate("");
        setMessage("");
      }
    } catch {
      setError("Erreur réseau. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="groupes"
      className="relative bg-[#FAF9F6] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Editorial Pitch */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
              <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
              Afterwork · Anniversaires · Privatisations
            </div>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
              Privatisez l&apos;énergie de Bonamoussadi.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#111111]/70">
              Afterwork d&apos;équipe, anniversaire VIP ou soirée privée ? Notre
              terrasse et notre carré lounge accueillent de 10 à 80 invités avec
              buffet grillades au feu de bois et bar à cocktails dédié.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Users,
                  title: "Carré VIP & Grandes Tablées",
                  desc: "Espaces dédiés de 10 à 80 personnes avec service continu.",
                },
                {
                  icon: Wine,
                  title: "Bar Cocktails & Seaux Glacés",
                  desc: "Open-bar sur mesure, cocktails signatures et bouteilles premium.",
                },
                {
                  icon: Music,
                  title: "Ambiance DJ & Sonorisation",
                  desc: "Playlist Afrobeats, Makossa & Lounge ou DJ résident sur demande.",
                },
              ].map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#111111]/10 bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EA580C]/10 text-[#EA580C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#111111]">
                        {perk.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#111111]/65">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-3xl border border-[#111111]/10 bg-[#111111] p-6 text-[#FAF9F6] shadow-2xl sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold text-[#FAF9F6]">
              Demander un devis groupe / soirée privée
            </h3>
            <p className="mt-1.5 text-sm text-[#FAF9F6]/65">
              Réponse garantie sous 2 heures par notre responsable événementiel.
            </p>

            {successMsg ? (
              <div className="mt-8 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                  <div>
                    <h4 className="font-display text-lg font-bold text-emerald-300">
                      Demande envoyée !
                    </h4>
                    <p className="mt-1 text-sm text-emerald-100/90">
                      {successMsg}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EA580C]"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Votre nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Clarisse Njoya"
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Invités *
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={250}
                      required
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="contact@entreprise.cm"
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    Parlez-nous de votre soirée *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Budget souhaité, choix de plateaux grillades, cocktails, décoration ou musique..."
                    className="w-full rounded-xl border border-white/15 bg-[#1B1917] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] disabled:opacity-60 ember-glow"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? "Envoi en cours..."
                    : "Envoyer ma demande événementielle"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
