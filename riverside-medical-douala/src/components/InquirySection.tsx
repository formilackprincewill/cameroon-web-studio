"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  HOURS_CONSULTATIONS,
  HOURS_EMERGENCY,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const TOPICS = [
  "Prise en charge Assurance / Mutuelle",
  "Convention Santé Entreprise",
  "Demande de Devis / Hospitalisation",
  "Information Médicale & Orientation",
] as const;

export function InquirySection() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          organization,
          message,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(
          payload.error || "Impossible d'envoyer votre message pour le moment."
        );
        return;
      }

      setSuccessMessage(payload.message);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setError("Erreur réseau. Veuillez réessayer ou appeler notre accueil.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="assurances"
      className="scroll-mt-24 border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Location & Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7490]/25 bg-[#ECFEFF] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490]">
              <Building2 className="h-3.5 w-3.5" />
              Assurances, Corporate & Localisation
            </span>

            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Votre Clinique de Proximité à Bonamoussadi
            </h2>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Notre bureau des admissions accompagne les patients assurés, les
              directions des ressources humaines et les familles de Douala pour
              toute demande de prise en charge, convention entreprise ou devis
              d&apos;hospitalisation.
            </p>

            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0E7490]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Adresse de la Clinique
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#0F172A]">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF7F0] text-[#9A7234]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Horaires d&apos;Ouverture
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                    {HOURS_EMERGENCY}
                  </p>
                  <p className="text-sm text-slate-600">{HOURS_CONSULTATIONS}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#E2C290]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Lignes Directes & Urgences
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    <a
                      href="tel:+237696756194"
                      className="text-sm font-bold text-[#0F172A] transition hover:text-[#0E7490]"
                    >
                      {PHONE_PRIMARY} (Mobile & WhatsApp)
                    </a>
                    <a
                      href="tel:+237233478732"
                      className="text-sm font-semibold text-slate-600 transition hover:text-[#0E7490]"
                    >
                      {PHONE_SECONDARY} (Standard Fixe)
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <a
                  href={buildWhatsAppLink(
                    "Bonjour Clinique Riverside Medical Center (Bonamoussadi), je souhaite un renseignement médical."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire au Secrétariat sur WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490]">
              <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
              Bureau des Assurances & Relations Patients
            </div>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#0F172A]">
              Demande de Prise en Charge, Convention ou Devis
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Réponse rapide par notre équipe administrative et médicale à
              Bonamoussadi.
            </p>

            {successMessage ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                  <div>
                    <h4 className="font-semibold text-emerald-900">
                      Demande transmise avec succès
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-800">
                      {successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="mt-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200 transition hover:bg-emerald-100"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="inq-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Objet de votre demande
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Nom & Prénom *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Votre nom complet"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Téléphone *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="contact@entreprise.cm"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-org"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Assurance / Entreprise (optionnel)
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Ex. Activa, Allianz, Entreprise..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Votre message / Détails de la demande *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Précisez le type de couverture santé, le nombre de collaborateurs pour une visite corporate ou le devis souhaité..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:bg-white focus:ring-2 focus:ring-[#0E7490]/15"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E7490] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Envoi en cours..." : "Transmettre ma Demande"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
