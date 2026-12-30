"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_PHONES,
  MUTUELLES_PARTENAIRES,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function PrescriptionInquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<string>("Devis Ordonnance");
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [prescriptionDetails, setPrescriptionDetails] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          topic,
          insurance_provider: insuranceProvider,
          prescription_details: prescriptionDetails,
          message,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier les champs."
        );
        return;
      }

      setSuccessMsg(
        payload.message ||
          "Votre demande de devis ordonnance / mutuelle a bien été enregistrée."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPrescriptionDetails("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Erreur réseau lors de l'envoi. Vous pouvez nous écrire directement sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="ordonnance"
      className="scroll-mt-20 border-t border-obsidian/10 bg-porcelain py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Ordonnance & Mutuelle / Assurance Quote Form */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-shell">
                <FileText className="h-3.5 w-3.5" />
                Ordonnance &amp; Prise en Charge Mutuelles
              </p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
                Demandez un Devis Ordonnance ou Assurance
              </h2>
              <p className="text-sm leading-relaxed text-obsidian/70 sm:text-base">
                Vous avez une ordonnance ophtalmologique ou une carte mutuelle ?
                Transmettez-nous vos indications pour recevoir un devis précis
                (verres unifocaux, progressifs, photochromiques ou solaires à la
                vue) sous 24h ouvrées.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-7 rounded-3xl border border-obsidian/10 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    Nom &amp; Prénom *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Ex. Jean-Marc Mbappé"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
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
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    Objet de la demande *
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                  >
                    <option value="Devis Ordonnance">Devis Ordonnance</option>
                    <option value="Prise en Charge Mutuelle / Assurance">
                      Prise en Charge Mutuelle / Assurance
                    </option>
                    <option value="Disponibilité Monture & Solaires">
                      Disponibilité Monture &amp; Solaires
                    </option>
                    <option value="Conseil Verres & Lentilles">
                      Conseil Verres &amp; Lentilles
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-insurance"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    Mutuelle / Assureur (si applicable)
                  </label>
                  <select
                    id="inq-insurance"
                    value={insuranceProvider}
                    onChange={(e) => setInsuranceProvider(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                  >
                    <option value="">Aucune / Paiement direct</option>
                    {MUTUELLES_PARTENAIRES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="nom@exemple.cm"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-rx"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    Correction OD / OG (optionnel)
                  </label>
                  <input
                    id="inq-rx"
                    type="text"
                    placeholder="Ex. OD -1.50 / OG -1.25 Add +2.00"
                    value={prescriptionDetails}
                    onChange={(e) => setPrescriptionDetails(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                  >
                    Votre demande détaillée *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Décrivez le type de verres souhaités (anti-lumière bleue, Transitions, progressifs), votre plafond mutuelle ou vos questions..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-obsidian px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sapphire disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? "Envoi en cours..."
                  : "Envoyer ma Demande de Devis"}
              </button>
            </form>
          </div>

          {/* Right: Bonamoussadi Location Card & Direct Phones */}
          <div id="boutique" className="scroll-mt-24 space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-obsidian/15 bg-obsidian p-7 text-porcelain shadow-lg sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                <MapPin className="h-3.5 w-3.5" />
                Boutique Bonamoussadi · Douala
              </span>

              <h3 className="mt-4 font-editorial text-2xl font-semibold text-white">
                Nous rendre visite à Bely Optique Médicale
              </h3>

              <div className="mt-6 space-y-4 border-t border-porcelain/15 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-porcelain/55">
                      Adresse exacte
                    </p>
                    <p className="mt-1 leading-relaxed text-porcelain/90">
                      {BUSINESS_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-porcelain/55">
                      Horaires d&apos;ouverture
                    </p>
                    <p className="mt-1 text-porcelain/90">{BUSINESS_HOURS}</p>
                    <p className="text-xs text-porcelain/55">
                      Fermé le dimanche · Accueil avec ou sans rendez-vous
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-porcelain/15 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-porcelain/55">
                  Lignes Directes Boutique
                </p>
                {BUSINESS_PHONES.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex items-center justify-between rounded-xl border border-porcelain/15 bg-white/5 px-4 py-3 text-sm transition-colors hover:border-amber-400/50 hover:bg-white/10"
                  >
                    <span className="flex items-center gap-2.5 font-semibold text-white">
                      <Phone className="h-4 w-4 text-amber-400" />
                      {phone.display}
                    </span>
                    <span className="text-[11px] text-porcelain/60">
                      {phone.label}
                    </span>
                  </a>
                ))}
              </div>

              <a
                href={buildWhatsAppLink(
                  "Bonjour Bely Optique Médicale (BOM) ! Je souhaite vous envoyer une photo de mon ordonnance pour un devis."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                Envoyer une Ordonnance sur WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-obsidian/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-sapphire" />
                <h4 className="font-editorial text-lg font-semibold text-obsidian">
                  Mutuelles &amp; Assurances Acceptées
                </h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-obsidian/65">
                Nous préparons vos devis pro-forma et dossiers de remboursement
                pour les compagnies partenaires au Cameroun :
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MUTUELLES_PARTENAIRES.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-obsidian/10 bg-porcelain px-3 py-1 text-[11px] font-medium text-obsidian/80"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
