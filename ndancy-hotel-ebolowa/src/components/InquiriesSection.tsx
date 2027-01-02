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

export default function InquiriesSection() {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_SUBJECTS[0]);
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
          data.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMsg(
        data.message ||
          "Votre demande a bien été transmise à la direction de Ndancy Hotel — Ebolowa."
      );
      setSenderName("");
      setSenderPhone("");
      setSenderEmail("");
      setOrganization("");
      setMessage("");
    } catch {
      setErrorMsg(
        `Erreur de connexion. Appelez ou écrivez sur WhatsApp au ${HOTEL_INFO.phoneDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="seminaires" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="rounded-3xl border border-[#0D2620]/10 bg-white p-6 shadow-lg shadow-[#0D2620]/5 sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
              Séminaires, Missions Officielles &amp; Longs Séjours
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0D2620] sm:text-4xl">
              Un devis sur mesure pour vos délégations à Ebolowa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/75">
              Tarifs préférentiels pour les administrations, ONG, entreprises,
              séminaires et séjours de longue durée. Réponse rapide de notre direction.
            </p>

            {successMsg ? (
              <div className="mt-8 rounded-2xl border border-emerald-800/20 bg-emerald-950/[0.04] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-800" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0D2620]">
                      Demande envoyée avec succès
                    </h3>
                    <p className="mt-1.5 text-sm text-[#1E293B]/80">{successMsg}</p>
                    <button
                      type="button"
                      onClick={() => setSuccessMsg(null)}
                      className="mt-4 rounded-full border border-[#0D2620]/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0D2620] hover:bg-[#FAF9F6]"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                    >
                      Nom &amp; Prénom *
                    </label>
                    <input
                      id="inq_name"
                      type="text"
                      required
                      placeholder="Ex. Mme Clarisse Essono"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="inq_phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inq_org"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                    >
                      Institution / Entreprise
                    </label>
                    <input
                      id="inq_org"
                      type="text"
                      placeholder="Ministère, ONG, Société..."
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq_email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                    >
                      E-mail professionnel
                    </label>
                    <input
                      id="inq_email"
                      type="email"
                      placeholder="contact@organisation.cm"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq_subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                  >
                    Objet de la demande *
                  </label>
                  <select
                    id="inq_subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                  >
                    Détails (dates, nombre de chambres ou participants) *
                  </label>
                  <textarea
                    id="inq_message"
                    required
                    rows={4}
                    placeholder="Précisez vos dates, le nombre de participants ou vos besoins de restauration et salle de réunion..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-800/20 bg-rose-50 px-4 py-3 text-sm text-rose-900"
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2620] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] transition hover:bg-[#163A31] disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#DFC394]" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#DFC394]" />
                      Transmettre ma demande
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Ebolowa Location & Concierge Card */}
          <aside className="flex flex-col justify-between rounded-3xl border border-[#0D2620]/12 bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0D2620]">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                Centre-Ville · Ebolowa
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold text-[#0D2620]">
                Au cœur de la capitale régionale du Sud
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1E293B]/75">
                Idéalement implanté en Centre-Ville d&apos;Ebolowa, Ndancy Hotel offre un
                accès immédiat aux services administratifs régionaux, aux banques, au
                Lac Municipal et aux grands axes vers Sangmélima, Kribi et Yaoundé.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0D2620]">
                      Adresse
                    </p>
                    <p className="mt-0.5 text-sm text-[#1E293B]/80">
                      {HOTEL_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0D2620]">
                      Horaires &amp; Réception
                    </p>
                    <p className="mt-0.5 text-sm text-[#1E293B]/80">
                      {HOTEL_INFO.hoursSummary}
                    </p>
                    <p className="mt-0.5 text-xs text-[#1E293B]/65">
                      Check-in : {HOTEL_INFO.checkInTime} · Check-out :{" "}
                      {HOTEL_INFO.checkOutTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#0D2620]/10 bg-white p-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0D2620]">
                      Repères à proximité
                    </p>
                    <p className="mt-0.5 text-sm text-[#1E293B]/80">
                      Lac Municipal d&apos;Ebolowa, Préfecture &amp; Gouvernorat du Sud,
                      agences bancaires et commerces du Centre-Ville.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-[#0D2620] p-5 text-[#FAF9F6]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC394]">
                Ligne Directe Réception
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">
                {HOTEL_INFO.phoneDisplay}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5 text-[#DFC394]" />
                  Appeler
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Bonjour la réception de Ndancy Hotel — Ebolowa, je souhaite obtenir des renseignements."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C59B5F] px-4 py-2.5 text-xs font-bold text-[#0D2620] transition hover:bg-[#DFC394]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
