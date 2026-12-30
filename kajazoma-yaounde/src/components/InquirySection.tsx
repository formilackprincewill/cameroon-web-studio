"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Frame, Loader2, Send } from "lucide-react";
import { INQUIRY_TOPICS } from "@/lib/catalog";

export function InquirySection() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [estimatedGuests, setEstimatedGuests] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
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
          topic,
          preferred_date: preferredDate,
          estimated_guests: estimatedGuests,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Votre demande a bien été transmise à la direction artistique de Kajazoma."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPreferredDate("");
      setEstimatedGuests("");
      setMessage("");
    } catch {
      setError("Erreur réseau lors de l'envoi. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="privatisation"
      className="border-t border-[#171513]/10 bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C2592E]">
              Collectionneurs &amp; Événements Privés
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] text-[#171513] sm:text-5xl">
              Vernissages privés, acquisitions d&apos;œuvres &amp; réceptions
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5F5850]">
              La galerie Kajazoma accompagne les collectionneurs privés,
              ambassades, institutions culturelles et entreprises pour des
              acquisitions certifiées, des dîners diplomatiques et des
              privatisations sur mesure à Bastos.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#171513]/10 bg-white/80 p-6">
              <div className="flex items-start gap-3">
                <Frame className="mt-0.5 h-5 w-5 shrink-0 text-[#B8924A]" />
                <div>
                  <p className="font-editorial text-xl font-semibold text-[#171513]">
                    Accompagnement Collectionneurs
                  </p>
                  <p className="mt-1 text-sm text-[#5F5850]">
                    Catalogue privé, certificats d&apos;authenticité et mise en
                    relation directe avec les artistes contemporains exposés.
                  </p>
                </div>
              </div>
              <div className="border-t border-[#171513]/10 pt-4 text-sm text-[#5F5850]">
                Capacité privatisation : jusqu&apos;à{" "}
                <span className="font-semibold text-[#171513]">
                  120 invités en cocktail
                </span>{" "}
                (Salle Galerie + Terrasse Lounge).
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#171513]/12 bg-white p-6 shadow-sm sm:p-9">
              {successMessage ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#171513]">
                    Demande transmise avec succès
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#5F5850]">
                    {successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccessMessage(null)}
                    className="mt-2 inline-flex items-center rounded-full border border-[#171513]/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#171513] hover:bg-[#171513] hover:text-[#FAF7F2] cursor-pointer"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Nom ou Institution *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Ambassade / Cabinet / Nom"
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-topic"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Objet de la demande *
                      </label>
                      <select
                        id="inq-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        E-mail professionnel
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="contact@organisation.cm"
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-date"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Date souhaitée (optionnel)
                      </label>
                      <input
                        id="inq-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Nombre d&apos;invités estimé
                      </label>
                      <input
                        id="inq-guests"
                        type="text"
                        value={estimatedGuests}
                        onChange={(e) => setEstimatedGuests(e.target.value)}
                        placeholder="Ex. 40 personnes ou Acquisition"
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                    >
                      Votre projet ou œuvre recherchée *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Décrivez votre souhait : vernissage privé, dîner accord mets-vins, demande de catalogue d'œuvres ou privatisation..."
                      className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E] focus:bg-white"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171513] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#C2592E] disabled:opacity-60 sm:w-auto cursor-pointer"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {submitting
                      ? "Envoi en cours..."
                      : "Transmettre à la Direction"}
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
