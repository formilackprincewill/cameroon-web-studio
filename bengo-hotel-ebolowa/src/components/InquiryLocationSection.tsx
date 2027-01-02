"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

const INQUIRY_SUBJECTS = [
  "Séminaire & Salle de Conférence",
  "Mission Officielle / Délégation ONG",
  "Tarif Long Séjour (7+ nuits)",
  "Restauration, Banquet & Cocktail",
  "Autre demande institutionnelle",
];

export function InquiryLocationSection() {
  const [senderName, setSenderName] = useState("");
  const [organization, setOrganization] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_SUBJECTS[0]);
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
          sender_name: senderName,
          organization,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier vos informations."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Votre demande a bien été transmise à la direction de Bengo Hotel — Ebolowa."
      );
      setSenderName("");
      setOrganization("");
      setSenderPhone("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Erreur de connexion. Merci de contacter directement la réception au " +
          HOTEL_INFO.phonePrimary
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="seminaires" className="scroll-mt-20 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Corporate & Seminars Inquiry Form */}
          <div className="rounded-sm border border-cocoa/15 bg-white p-6 shadow-sm sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">
              <Building2 className="h-3.5 w-3.5 text-gold" />
              Entreprises, Institutions &amp; Groupes
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-pine sm:text-4xl">
              Séminaires, Missions Officielles &amp; Longs Séjours
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
              Bengo Hotel accueille les délégations ministérielles, ONG,
              entreprises et ateliers régionaux à Ebolowa. Demandez un devis
              personnalisé avec hébergement, salle de conférence et pauses-café.
            </p>

            {successMsg ? (
              <div className="mt-7 rounded-sm border border-emerald-800/25 bg-emerald-950/[0.04] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800" />
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-pine">
                      Demande envoyée avec succès
                    </h3>
                    <p className="mt-1 text-sm text-ink/80">{successMsg}</p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 text-xs font-semibold tracking-wider text-cocoa uppercase underline underline-offset-4 hover:text-pine"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_name"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Nom &amp; Prénom *
                    </label>
                    <input
                      id="inq_name"
                      type="text"
                      required
                      placeholder="Ex. Dr. Pauline Mvondo"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_org"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Institution / Société
                    </label>
                    <input
                      id="inq_org"
                      type="text"
                      placeholder="Ministère, ONG, Entreprise..."
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_phone"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="inq_phone"
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_email"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      E-mail professionnel
                    </label>
                    <input
                      id="inq_email"
                      type="email"
                      placeholder="contact@organisation.org"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq_subject"
                    className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                  >
                    Objet de la demande *
                  </label>
                  <select
                    id="inq_subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine focus:border-gold focus:bg-white focus:outline-none"
                  >
                    {INQUIRY_SUBJECTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq_message"
                    className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                  >
                    Détails de votre projet *
                  </label>
                  <textarea
                    id="inq_message"
                    required
                    rows={4}
                    placeholder="Indiquez vos dates souhaitées, le nombre de chambres ou de participants, et vos besoins en restauration / salle de conférence..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-sm border border-rose-800/30 bg-rose-950/5 px-4 py-3 text-sm text-rose-900">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-cocoa px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition hover:bg-pine disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5 text-gold" />
                  <span>
                    {submitting
                      ? "Envoi en cours..."
                      : "Transmettre ma Demande de Devis"}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Carrefour Elat Location Card */}
          <div
            id="acces"
            className="flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-sm border border-gold/35 bg-pine text-cream shadow-xl lg:col-span-5"
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src="/images/suite.jpg"
                alt="Bengo Hotel au Carrefour Elat, Ebolowa"
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/45 to-transparent" />
              <div className="absolute right-6 bottom-4 left-6">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-gold/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-pine uppercase">
                  <MapPin className="h-3 w-3" />
                  Carrefour Elat • Ebolowa
                </span>
                <h3 className="mt-2 font-editorial text-3xl font-semibold text-cream">
                  Votre Adresse au Sud
                </h3>
              </div>
            </div>

            <div className="flex-1 space-y-6 p-6 sm:p-8">
              <div className="space-y-4 text-sm text-cream/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-light uppercase">
                      Adresse Exacte
                    </p>
                    <p className="mt-0.5">{HOTEL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-light uppercase">
                      Points de Repère
                    </p>
                    <p className="mt-0.5 text-cream/80">
                      Accès rapide au Centre-Ville administratif d&apos;Ebolowa,
                      au Lac Municipal d&apos;Ebolowa et aux axes vers Yaoundé
                      et Kribi.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-light uppercase">
                      Réception &amp; Conciergerie
                    </p>
                    <p className="mt-0.5 font-medium text-cream">
                      {HOTEL_INFO.phonePrimary}
                    </p>
                    <p className="font-medium text-cream">
                      {HOTEL_INFO.phoneSecondary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-light uppercase">
                      Horaires &amp; Continuité
                    </p>
                    <p className="mt-0.5">{HOTEL_INFO.hoursLabel}</p>
                    <p className="text-xs text-cream/70">
                      Check-in dès {HOTEL_INFO.checkInTime} • Check-out jusqu&apos;à{" "}
                      {HOTEL_INFO.checkOutTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold-light uppercase">
                      Sérénité Garantie
                    </p>
                    <p className="mt-0.5 text-cream/80">
                      Parking clos et sécurisé 24h/24, groupe électrogène de
                      relais automatique et réserve d&apos;eau permanente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-gold/20 pt-6">
                <a
                  href={buildWhatsAppUrl(
                    "Bonjour Bengo Hotel Ebolowa, pouvez-vous m'envoyer la localisation exacte au Carrefour Elat ?"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold tracking-[0.15em] text-pine uppercase transition hover:bg-gold-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp
                </a>
                <a
                  href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/40 px-5 py-3 text-xs font-medium tracking-[0.14em] text-cream uppercase transition hover:border-gold hover:text-gold"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Appeler la Réception
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
