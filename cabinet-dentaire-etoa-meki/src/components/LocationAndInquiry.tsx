"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_PHONE_LANDLINE,
  BUSINESS_PHONE_MOBILE,
  INQUIRY_TOPICS,
} from "@/lib/catalog";

export default function LocationAndInquiry() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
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
          message,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier les champs."
        );
        return;
      }

      setSuccess(
        payload.message ||
          "Votre demande a bien été transmise au secrétariat du cabinet."
      );
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setMessage("");
    } catch {
      setError(
        "Erreur de connexion. Contactez-nous directement au +237 6 99 99 71 63."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Clinic Access & Emergency Info */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Accès, Horaires &amp; Urgences
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#0F2D4A] sm:text-4xl">
              Nous trouver à Etoa-Meki, Yaoundé
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Situé sur un axe central facile d&apos;accès, juste en face du
              Supermarché Mahima, le cabinet dispose d&apos;un accueil dédié
              pour les consultations programmées et les urgences dentaires.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2D4A]">Adresse</p>
                  <p className="text-slate-600">{BUSINESS_ADDRESS}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2D4A]">
                    Téléphone &amp; WhatsApp
                  </p>
                  <p className="text-slate-600">
                    Mobile / WhatsApp :{" "}
                    <a
                      href="tel:+237699997163"
                      className="font-semibold text-[#0F2D4A] hover:text-[#0D9488]"
                    >
                      {BUSINESS_PHONE_MOBILE}
                    </a>
                  </p>
                  <p className="text-slate-600">
                    Ligne fixe :{" "}
                    <a
                      href="tel:+237222213920"
                      className="font-semibold text-[#0F2D4A] hover:text-[#0D9488]"
                    >
                      {BUSINESS_PHONE_LANDLINE}
                    </a>
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2D4A]">E-mail</p>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="text-slate-600 hover:text-[#0D9488]"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                <div>
                  <p className="font-semibold text-[#0F2D4A]">
                    Horaires d&apos;ouverture
                  </p>
                  <p className="text-slate-600">
                    Lundi – Vendredi : 08h00 – 18h00
                  </p>
                  <p className="text-slate-600">Samedi : 08h30 – 14h00</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
              <div>
                <p className="text-sm font-semibold text-[#0F2D4A]">
                  Douleur aiguë ou traumatisme dentaire ?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Appelez directement le{" "}
                  <a
                    href="tel:+237699997163"
                    className="font-semibold text-[#0F2D4A] underline"
                  >
                    {BUSINESS_PHONE_MOBILE}
                  </a>{" "}
                  ou envoyez votre demande ci-contre afin que nous vous
                  proposions un créneau d&apos;urgence dans la journée.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Emergency / Insurance / Quote Inquiry Form */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg shadow-slate-200/50 sm:p-8 lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Secrétariat Médical
          </p>
          <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2D4A]">
            Urgence, Assurance ou Demande de Devis
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Posez une question sur votre prise en charge assurance/mutuelle,
            demandez un devis prothétique ou signalez une urgence dentaire.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="inquiry_topic"
                className="block text-xs font-semibold text-[#0F2D4A]"
              >
                Objet de votre demande *
              </label>
              <select
                id="inquiry_topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
              >
                {INQUIRY_TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inq_name"
                  className="block text-xs font-semibold text-[#0F2D4A]"
                >
                  Nom complet *
                </label>
                <input
                  id="inq_name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Votre nom et prénom"
                  className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inq_phone"
                  className="block text-xs font-semibold text-[#0F2D4A]"
                >
                  Téléphone / WhatsApp *
                </label>
                <input
                  id="inq_phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+237 6XX XX XX XX"
                  className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inq_email"
                className="block text-xs font-semibold text-[#0F2D4A]"
              >
                Adresse e-mail (optionnel)
              </label>
              <input
                id="inq_email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="nom@exemple.cm"
                className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inq_message"
                className="block text-xs font-semibold text-[#0F2D4A]"
              >
                Votre message *
              </label>
              <textarea
                id="inq_message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Décrivez votre besoin (ex. nom de votre assurance, douleur, devis couronne ou détartrage familial)..."
                className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            {success && (
              <div className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-medium text-[#0F2D4A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B7C72] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Transmettre au secrétariat
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
