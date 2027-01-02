"use client";

import { useState } from "react";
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
import {
  buildWhatsAppUrl,
  HOTEL_INFO,
  INQUIRY_SUBJECTS,
} from "@/lib/hotel-data";

export function InquirySection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_SUBJECTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_phone: senderPhone,
          sender_email: senderEmail,
          organization,
          subject,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Impossible d'envoyer votre demande actuellement."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Votre demande a bien été enregistrée. La direction vous répondra sous peu."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setErrorMsg(
        `Erreur de connexion. Appelez directement la réception au ${HOTEL_INFO.phonePrimary}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="missions"
      className="border-t border-[#132238]/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Colonne gauche : Infos & Localisation Nkolbikon */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
              Séminaires, Missions &amp; Longs Séjours
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#132238] sm:text-5xl">
              Votre partenaire hôtelier dans l&apos;Est-Cameroun
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#132238]/75 sm:text-base">
              Vous organisez un atelier régional, une mission humanitaire ou un
              déplacement d&apos;entreprise à Bertoua ? Hotel Massoh propose des
              devis proforma rapides, la privatisation de salle de réunion et
              des tarifs dégressifs longs séjours.
            </p>

            {/* Carte Localisation Nkolbikon */}
            <div className="mt-8 rounded-3xl border border-[#132238]/10 bg-[#FAF8F4] p-6 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#132238] text-[#C59B5F]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E4631]">
                    Adresse officielle
                  </p>
                  <p className="font-editorial text-xl font-semibold text-[#132238]">
                    {HOTEL_INFO.district}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-sm text-[#132238]/75">
                {HOTEL_INFO.address}
              </p>

              <div className="mt-5 space-y-3 border-t border-[#132238]/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="font-semibold text-[#132238]">
                      {HOTEL_INFO.hours}
                    </p>
                    <p className="text-xs text-[#132238]/65">
                      Check-in {HOTEL_INFO.checkInTime} · Check-out{" "}
                      {HOTEL_INFO.checkOutTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={HOTEL_INFO.phonePrimaryHref}
                      className="font-semibold text-[#132238] transition-colors hover:text-[#1E4631]"
                    >
                      {HOTEL_INFO.phonePrimary}
                    </a>
                    <a
                      href={HOTEL_INFO.phoneSecondaryHref}
                      className="font-semibold text-[#132238] transition-colors hover:text-[#1E4631]"
                    >
                      {HOTEL_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <p className="text-xs leading-relaxed text-[#132238]/70">
                    Accès rapide aux administrations régionales de Bertoua,
                    axes routiers vers Yaoundé, Batouri et Garoua-Boulaï.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={buildWhatsAppUrl(
                    `Bonjour Hotel Massoh Bertoua, je souhaite un devis pour une mission / un séminaire à Bertoua.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E4631] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-all hover:bg-[#132238]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                  Demander un devis sur WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Colonne droite : Formulaire */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#132238]/10 bg-[#FAF8F4] p-6 shadow-sm sm:p-8">
              <h3 className="font-editorial text-3xl font-semibold text-[#132238]">
                Demande de Devis — Missions, Groupes &amp; Séminaires
              </h3>
              <p className="mt-1.5 text-sm text-[#132238]/70">
                Indiquez vos dates, le nombre de participants et vos besoins
                (salle de réunion, restauration, facturation proforma).
              </p>

              {successMsg ? (
                <div className="mt-6 rounded-2xl border border-[#1E4631]/25 bg-[#1E4631]/8 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1E4631]" />
                    <div>
                      <p className="font-semibold text-[#1E4631]">
                        Demande transmise avec succès
                      </p>
                      <p className="mt-1 text-sm text-[#132238]/80">
                        {successMsg}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSuccessMsg(null)}
                        className="mt-4 rounded-full bg-[#132238] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4]"
                      >
                        Envoyer une autre demande
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        placeholder="Ex. Dr. Mireille Atangana"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        E-mail professionnel (optionnel)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        placeholder="contact@organisation.org"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-org"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        ONG / Entreprise / Institution
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        placeholder="Ex. Programme Est-Cameroun"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                    >
                      Objet de la demande *
                    </label>
                    <select
                      id="inq-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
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
                      htmlFor="inq-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                    >
                      Détails de votre projet ou séjour *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      placeholder="Précisez vos dates, nombre de chambres, pauses-café, salle de réunion ou demande de tarif mensuel..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#132238] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] shadow-md transition-all hover:bg-[#1E4631] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#C59B5F]" />
                        Envoyer ma demande à la direction
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
