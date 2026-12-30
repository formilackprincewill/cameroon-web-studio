"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileSearch,
  HeartPulse,
  Loader2,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_SHORT_NAME,
  INQUIRY_TOPICS,
  PRIORITY_MODES,
  SAMPLE_TRACKING_CODE,
  TREATMENTS,
  TREATMENT_CATEGORIES,
  buildWhatsAppLink,
  formatXaf,
  getStatusLabelFr,
  getTreatmentById,
  type TreatmentCategoryId,
} from "@/lib/clinic-data";

interface BookingConfirmation {
  reference_code: string;
  treatment_name: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  status: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code: string;
  status: string;
  record_kind?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function statusBadgeStyle(status: string): string {
  switch (status) {
    case "confirmed":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "in_progress":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "ready":
      return "bg-sky-50 text-sky-800 border-sky-200";
    case "completed":
      return "bg-[#0C2340] text-white border-[#0C2340]";
    case "cancelled":
      return "bg-red-50 text-red-700 border-red-200";
    default:
      return "bg-[#FBF6EE] text-[#9A7136] border-[#E7D7BE]";
  }
}

function getStepIndex(status: string): number {
  switch (status) {
    case "pending":
      return 0;
    case "confirmed":
      return 1;
    case "in_progress":
      return 2;
    case "ready":
    case "completed":
      return 3;
    default:
      return 0;
  }
}

export function ClinicLanding() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Treatment tabs
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategoryId>("bilan");

  // Booking form state
  const [treatmentId, setTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [priorityMode, setPriorityMode] = useState<
    "standard" | "diplomatic" | "urgent"
  >("standard");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState(APPOINTMENT_TIME_SLOTS[1]);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] =
    useState<BookingConfirmation | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Inquiry form state
  const [inquiryTopic, setInquiryTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [inquiryOrg, setInquiryOrg] = useState("");
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const visibleTreatments = useMemo(
    () => TREATMENTS.filter((t) => t.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () =>
      TREATMENT_CATEGORIES.find((c) => c.id === activeCategory) ??
      TREATMENT_CATEGORIES[0],
    [activeCategory]
  );

  const selectedTreatment = useMemo(
    () => getTreatmentById(treatmentId) ?? TREATMENTS[0],
    [treatmentId]
  );

  function handleSelectTreatmentForBooking(id: string) {
    setTreatmentId(id);
    if (id === "urgence-dentaire-bastos") {
      setPriorityMode("urgent");
    }
    setBookingResult(null);
    const el = document.getElementById("rendez-vous");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          treatment_id: treatmentId,
          priority_mode: priorityMode,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          insurance_provider: insuranceProvider,
          notes: bookingNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setBookingError(
          data.error || "Impossible d'enregistrer votre rendez-vous."
        );
        return;
      }

      setBookingResult({
        reference_code: data.reference_code,
        treatment_name: data.treatment_name,
        total_xaf: data.total_xaf,
        summary: data.summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        status: data.status,
        whatsapp_url: data.whatsapp_url,
      });
      setLookupCode(data.reference_code);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setBookingNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function performLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) return;
    setLookupCode(clean);
    setLookupLoading(true);
    setLookupError(null);
    setLookupRecord(null);

    try {
      const res = await fetch(`/api/lookup?code=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLookupError(data.error || "Dossier introuvable.");
        return;
      }
      setLookupRecord(data.record);
    } catch {
      setLookupError("Impossible de consulter le serveur de suivi.");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(lookupCode);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquiryLoading(true);
    setInquiryError(null);
    setInquirySuccess(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: inquiryTopic,
          organization: inquiryOrg,
          customer_name: inquiryName,
          customer_phone: inquiryPhone,
          customer_email: inquiryEmail,
          message: inquiryMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setInquiryError(
          data.error || "Impossible de transmettre votre message."
        );
        return;
      }

      setInquirySuccess(
        data.message ||
          "Votre demande a bien été transmise à notre secrétariat médical."
      );
      setInquiryOrg("");
      setInquiryName("");
      setInquiryPhone("");
      setInquiryEmail("");
      setInquiryMessage("");
    } catch {
      setInquiryError(
        "Erreur de connexion. Merci de nous joindre par téléphone ou WhatsApp."
      );
    } finally {
      setInquiryLoading(false);
    }
  }

  function copyReference(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => null);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  const directWhatsApp = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite prendre rendez-vous ou obtenir un renseignement clinique à Bastos.`
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0C2340]">
      {/* Diplomatic Top Bar */}
      <div className="border-b border-[#0C2340]/10 bg-[#0C2340] text-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
              Carrefour Hôtel Azur (à côté de l&apos;Ambassade de Chine), Bastos,
              Yaoundé
            </span>
            <span className="hidden items-center gap-1.5 text-white/75 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
              Lun – Sam : 08h00 – 18h30 · Urgences sur appel
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#C59B5F]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
              {BUSINESS_PHONE_DISPLAY}
            </a>
            <Link
              href="/admin"
              className="hidden items-center gap-1 text-white/70 transition hover:text-white sm:inline-flex"
            >
              <Lock className="h-3 w-3" />
              Portail Staff
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E4EAF1] bg-[#FAFBFD]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C2340] text-white shadow-sm ring-1 ring-[#C59B5F]/40">
              <Stethoscope className="h-5 w-5 text-[#0D9488]" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold leading-tight tracking-tight text-[#0C2340]">
                {BUSINESS_SHORT_NAME}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#64748B]">
                Cabinet Dentaire · Bastos
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#334155] lg:flex">
            <a href="#soins" className="transition hover:text-[#0D9488]">
              Soins & Tarifs
            </a>
            <a href="#rendez-vous" className="transition hover:text-[#0D9488]">
              Rendez-vous
            </a>
            <a href="#suivi" className="transition hover:text-[#0D9488]">
              Suivi Dossier
            </a>
            <a href="#assurances" className="transition hover:text-[#0D9488]">
              Assurances & Urgences
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#64748B] transition hover:text-[#0C2340]"
            >
              <Lock className="h-3.5 w-3.5" />
              Espace Staff
            </Link>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-white px-4 py-2 text-sm font-semibold text-[#0C2340] transition hover:border-[#0D9488] hover:bg-[#F0FDFA]"
            >
              <MessageCircle className="h-4 w-4 text-[#0D9488]" />
              WhatsApp
            </a>
            <a
              href="#rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-[#0C2340] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#13335C]"
            >
              Prendre RDV
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4EAF1] bg-white text-[#0C2340] lg:hidden"
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="border-t border-[#E4EAF1] bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#0C2340]">
              <a
                href="#soins"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#FAFBFD]"
              >
                Soins & Tarifs Indicatifs
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#FAFBFD]"
              >
                Prendre Rendez-vous en Ligne
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#FAFBFD]"
              >
                Suivi de Dossier ({SAMPLE_TRACKING_CODE})
              </a>
              <a
                href="#assurances"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#FAFBFD]"
              >
                Conventions Diplomatiques & Urgences
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileNavOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-[#64748B] hover:bg-[#FAFBFD]"
              >
                <Lock className="h-4 w-4" />
                Portail Staff Clinique
              </Link>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#E4EAF1] pt-3">
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#0D9488]/30 bg-[#F0FDFA] px-3 py-2.5 text-sm font-semibold text-[#0D9488]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="#rendez-vous"
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0C2340] px-3 py-2.5 text-sm font-semibold text-white"
                >
                  Prendre RDV
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Clinical Hero */}
      <section className="relative overflow-hidden border-b border-[#E4EAF1] bg-gradient-to-b from-[#FAFBFD] via-white to-[#F4F8FB]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0D9488]/6 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#C59B5F]/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#FBF6EE] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#8C6429]">
              <Award className="h-3.5 w-3.5 text-[#C59B5F]" />
              Quartier Diplomatique de Bastos · Yaoundé
            </div>

            <h1 className="font-editorial text-4xl font-medium leading-[1.08] tracking-tight text-[#0C2340] sm:text-5xl lg:text-[3.45rem]">
              L&apos;excellence bucco-dentaire au cœur de{" "}
              <span className="italic text-[#0D9488]">Bastos</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Situé au{" "}
              <strong className="font-semibold text-[#0C2340]">
                Carrefour Hôtel Azur, à côté de l&apos;Ambassade de Chine
              </strong>
              , le {BUSINESS_NAME} associe protocoles de stérilisation de niveau
              hospitalier, dentisterie esthétique, implantologie de précision et
              prise de rendez-vous en ligne 24h/24.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#rendez-vous"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0C2340] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0C2340]/15 transition hover:bg-[#13335C]"
              >
                Réserver une consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#soins"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0C2340] transition hover:border-[#0C2340]"
              >
                Consulter les soins & tarifs
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E4EAF1] pt-7">
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#0C2340] sm:text-3xl">
                  Classe B
                </p>
                <p className="mt-1 text-xs leading-snug text-[#64748B]">
                  Stérilisation autoclave norme européenne
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#0D9488] sm:text-3xl">
                  24h/24
                </p>
                <p className="mt-1 text-xs leading-snug text-[#64748B]">
                  Réservation & suivi de dossier en ligne
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#0C2340] sm:text-3xl">
                  Bastos
                </p>
                <p className="mt-1 text-xs leading-snug text-[#64748B]">
                  À côté de l&apos;Ambassade de Chine
                </p>
              </div>
            </div>
          </div>

          {/* Right Clinical Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-[#E4EAF1] bg-white p-2.5 shadow-2xl shadow-[#0C2340]/10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0C2340]">
                  <img
                    src="/images/hero.jpg"
                    alt="Cabinet Dentaire La Référence Plus à Bastos, Yaoundé — Fauteuil clinique moderne et environnement stérile"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/75 via-[#0C2340]/10 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                    <div className="rounded-2xl border border-white/20 bg-[#0C2340]/85 px-4 py-3 text-white backdrop-blur-md">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C59B5F]">
                        Plateau Technique Certifié
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        Implantologie · Esthétique · Radiographie Numérique
                      </p>
                    </div>

                    <a
                      href="#suivi"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0B7C72]"
                    >
                      <FileSearch className="h-3.5 w-3.5" />
                      Suivre mon dossier
                    </a>
                  </div>
                </div>
              </div>

              {/* Floating Diplomatic Assurance Seal */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#E4EAF1] bg-white px-5 py-4 shadow-sm sm:mx-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0C2340]">
                      Accueil Diplomatique, Familles & Assurances
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Devis transparents en FCFA · Confidentialité médicale
                      absolue
                    </p>
                  </div>
                </div>
                <span className="hidden shrink-0 rounded-full border border-[#0D9488]/30 bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0D9488] sm:inline-flex">
                  Ouvert Lun–Sam
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Standards Strip */}
      <section className="border-b border-[#E4EAF1] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0C2340] text-[#C59B5F]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="font-editorial text-lg font-semibold text-[#0C2340]">
                Asepsie & Stérilisation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Chaîne de stérilisation tracée par autoclave Classe B et
                consommables stériles à usage unique pour chaque patient.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488]/12 text-[#0D9488]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="font-editorial text-lg font-semibold text-[#0C2340]">
                Esthétique & Sourire
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Blanchiment médical LED, facettes céramiques E-max et couronnes
                zircone sans métal pour un rendu naturel.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#9A7136]">
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="font-editorial text-lg font-semibold text-[#0C2340]">
                Conventions & Assurances
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Facturation normalisée pour missions diplomatiques,
                organisations internationales, entreprises et mutuelles santé.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0C2340]/8 text-[#0C2340]">
                <HeartPulse className="h-5 w-5" />
              </div>
              <h2 className="font-editorial text-lg font-semibold text-[#0C2340]">
                Soins Sans Douleur
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Anesthésie locale douce, écoute attentive et prise en charge
                rapide des urgences dentaires à Yaoundé.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Dental Treatments & Guide Fees */}
      <section id="soins" className="scroll-mt-20 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
                Nomenclature & Tarifs Indicatifs
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0C2340] sm:text-4xl">
                Nos pôles de soins dentaires
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Des honoraires clairs exprimés en FCFA. Un devis détaillé et
                personnalisé vous est systématiquement remis avant tout acte
                complexe.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#E4EAF1] bg-white px-4 py-2 text-xs font-medium text-[#475569] md:self-auto">
              <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
              Devis écrit avant traitement · Reçus assurances
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div
            role="tablist"
            aria-label="Catégories de soins dentaires"
            className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {TREATMENT_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-2xl border px-4 py-3.5 text-left transition ${
                    active
                      ? "border-[#0C2340] bg-[#0C2340] text-white shadow-md shadow-[#0C2340]/15"
                      : "border-[#E4EAF1] bg-white text-[#334155] hover:border-[#0D9488]/50 hover:bg-[#F8FAFC]"
                  }`}
                >
                  <p className="text-sm font-semibold">{cat.label}</p>
                  <p
                    className={`mt-0.5 text-xs ${
                      active ? "text-white/75" : "text-[#64748B]"
                    }`}
                  >
                    {
                      TREATMENTS.filter((t) => t.category === cat.id).length
                    }{" "}
                    actes clés
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Category Intro */}
          <div className="mt-6 rounded-2xl border border-[#0D9488]/20 bg-[#F0FDFA]/70 px-5 py-3.5 text-sm text-[#0F514C]">
            <strong className="font-semibold text-[#0C2340]">
              {activeCategoryMeta.label} :
            </strong>{" "}
            {activeCategoryMeta.subtitle}
          </div>

          {/* Treatment Cards Grid */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {visibleTreatments.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4EAF1] bg-white p-6 shadow-sm transition hover:border-[#0D9488]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.badge && (
                        <span className="rounded-full border border-[#C59B5F]/40 bg-[#FBF6EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#8C6429]">
                          {item.badge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                        <Clock className="h-3 w-3" />
                        {item.duration}
                      </span>
                    </div>
                    <div className="text-right">
                      {item.priceNote && (
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                          {item.priceNote}
                        </p>
                      )}
                      <p className="font-editorial text-xl font-semibold text-[#0C2340]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-3 font-editorial text-xl font-medium text-[#0C2340]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F1F5F9] pt-4">
                  <span className="text-xs text-[#64748B]">
                    Tarif indicatif clinique
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectTreatmentForBooking(item.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] transition hover:text-[#0C2340]"
                  >
                    Prendre RDV pour ce soin
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Appointment Booking Section */}
      <section
        id="rendez-vous"
        className="scroll-mt-20 border-y border-[#E4EAF1] bg-[#0C2340] py-16 text-white lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Clinical Info Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                Réservation en Ligne 24h/24
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Planifiez votre rendez-vous à Bastos
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Votre demande est enregistrée directement dans notre agenda
                clinique avec un numéro de dossier unique{" "}
                <span className="font-mono font-semibold text-[#C59B5F]">
                  CRP-2026-XXXX
                </span>
                . Notre secrétariat confirme votre créneau rapidement par
                téléphone ou WhatsApp.
              </p>

              {/* Selected Treatment Summary Card */}
              <div className="mt-7 rounded-2xl border border-white/15 bg-white/6 p-5 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  Soin sélectionné
                </p>
                <p className="mt-1.5 font-editorial text-xl font-medium text-white">
                  {selectedTreatment.name}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-sm">
                  <span className="text-white/70">
                    Durée estimée : {selectedTreatment.duration}
                  </span>
                  <span className="font-editorial text-lg font-semibold text-[#C59B5F]">
                    {selectedTreatment.priceNote
                      ? `${selectedTreatment.priceNote} `
                      : ""}
                    {formatXaf(selectedTreatment.priceXaf)}
                  </span>
                </div>
              </div>

              {/* Practical Clinic Highlights */}
              <ul className="mt-7 space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>
                    Accès facile & stationnement sécurisé au Carrefour Hôtel
                    Azur, à côté de l&apos;Ambassade de Chine.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>
                    Créneaux prioritaires réservés aux urgences douloureuses et
                    au corps diplomatique.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>
                    Aucun prépaiement requis en ligne : règlement au cabinet ou
                    via prise en charge assurance.
                  </span>
                </li>
              </ul>
            </div>

            {/* Right Booking Form / Confirmation Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-white p-6 text-[#0C2340] shadow-2xl sm:p-8">
                {bookingResult ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                        <Check className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                          Demande enregistrée avec succès
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-medium text-[#0C2340]">
                          Votre rendez-vous est en attente de confirmation
                        </h3>
                        <p className="mt-1 text-sm text-[#475569]">
                          Conservez précieusement votre code dossier pour suivre
                          la validation en temps réel.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4EAF1] pb-4">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                            Code Dossier Patient
                          </p>
                          <p className="mt-0.5 font-mono text-2xl font-bold tracking-wide text-[#0C2340]">
                            {bookingResult.reference_code}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            copyReference(bookingResult.reference_code)
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0C2340] transition hover:border-[#0C2340]"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                              Copié
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copier le code
                            </>
                          )}
                        </button>
                      </div>

                      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-[#64748B]">Soin</dt>
                          <dd className="font-semibold text-[#0C2340]">
                            {bookingResult.treatment_name}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#64748B]">
                            Date & Heure souhaitées
                          </dt>
                          <dd className="font-semibold text-[#0C2340]">
                            {bookingResult.scheduled_date} à{" "}
                            {bookingResult.scheduled_time}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#64748B]">
                            Tarif indicatif
                          </dt>
                          <dd className="font-semibold text-[#0D9488]">
                            {formatXaf(bookingResult.total_xaf)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#64748B]">Statut</dt>
                          <dd className="font-semibold text-[#9A7136]">
                            {getStatusLabelFr(bookingResult.status)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={bookingResult.whatsapp_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B7C72]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Confirmer sur WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          performLookup(bookingResult.reference_code);
                          document
                            .getElementById("suivi")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0C2340] px-5 py-3 text-sm font-semibold text-[#0C2340] transition hover:bg-[#0C2340] hover:text-white"
                      >
                        <FileSearch className="h-4 w-4" />
                        Voir le suivi
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingResult(null)}
                        className="w-full text-center text-xs font-medium text-[#64748B] underline-offset-4 hover:underline sm:w-auto"
                      >
                        Nouveau rendez-vous
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#E4EAF1] pb-4">
                      <div>
                        <h3 className="font-editorial text-2xl font-medium text-[#0C2340]">
                          Formulaire de Rendez-vous
                        </h3>
                        <p className="text-xs text-[#64748B]">
                          Tous les champs marqués * sont obligatoires
                        </p>
                      </div>
                      <Calendar className="h-5 w-5 text-[#0D9488]" />
                    </div>

                    {/* Priority Selector */}
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                        Type d&apos;accueil
                      </label>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {PRIORITY_MODES.map((mode) => {
                          const selected = priorityMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setPriorityMode(mode.id)}
                              className={`rounded-xl border px-3 py-2.5 text-left transition ${
                                selected
                                  ? "border-[#0D9488] bg-[#F0FDFA] text-[#0C2340]"
                                  : "border-[#E4EAF1] bg-[#FAFBFD] text-[#475569] hover:border-[#CBD5E1]"
                              }`}
                            >
                              <p className="text-xs font-semibold">
                                {mode.label}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#64748B]">
                                {mode.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Treatment Select */}
                    <div>
                      <label
                        htmlFor="treatment-select"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Acte / Motif de consultation *
                      </label>
                      <select
                        id="treatment-select"
                        value={treatmentId}
                        onChange={(e) => setTreatmentId(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-3 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {TREATMENT_CATEGORIES.map((cat) => (
                          <optgroup key={cat.id} label={cat.label}>
                            {TREATMENTS.filter(
                              (t) => t.category === cat.id
                            ).map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.name} — {formatXaf(t.priceXaf)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    {/* Date & Time */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          Date souhaitée *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          Créneau horaire *
                        </label>
                        <select
                          id="booking-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        >
                          {APPOINTMENT_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Patient Name & Phone */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="patient-name"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          Nom et Prénom *
                        </label>
                        <input
                          id="patient-name"
                          type="text"
                          required
                          placeholder="Ex. Dr. Claire Mbarga"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patient-phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          id="patient-phone"
                          type="tel"
                          required
                          placeholder="+237 6XX XX XX XX"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        />
                      </div>
                    </div>

                    {/* Email & Insurance */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="patient-email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          E-mail (optionnel)
                        </label>
                        <input
                          id="patient-email"
                          type="email"
                          placeholder="nom@domaine.cm"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patient-insurance"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                        >
                          Assurance / Mutuelle (optionnel)
                        </label>
                        <input
                          id="patient-insurance"
                          type="text"
                          placeholder="Ex. AXA, Allianz, Activa, Ambassade..."
                          value={insuranceProvider}
                          onChange={(e) => setInsuranceProvider(e.target.value)}
                          className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label
                        htmlFor="patient-notes"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Symptômes ou précisions cliniques (optionnel)
                      </label>
                      <textarea
                        id="patient-notes"
                        rows={2}
                        placeholder="Sensibilité au froid, préférence de langue, allergies connues..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    {bookingError && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{bookingError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C2340] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#13335C] disabled:opacity-60"
                    >
                      {bookingLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enregistrement en cours...
                        </>
                      ) : (
                        <>
                          Confirmer ma demande de rendez-vous
                          <ArrowRight className="h-4 w-4" />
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

      {/* Live Appointment Status Tracker */}
      <section id="suivi" className="scroll-mt-20 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Suivi Dossier Patient en Direct
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0C2340] sm:text-4xl">
              Vérifier le statut de votre rendez-vous
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#475569] sm:text-base">
              Saisissez votre code dossier{" "}
              <span className="font-mono font-semibold text-[#0C2340]">
                CRP-2026-XXXX
              </span>{" "}
              pour consulter instantanément la confirmation de votre créneau ou
              l&apos;avancement de votre prothèse.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-[#E4EAF1] bg-white p-6 shadow-sm sm:p-8">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder={`Ex. ${SAMPLE_TRACKING_CODE}`}
                aria-label="Code de référence du rendez-vous"
                className="flex-1 rounded-full border border-[#CBD5E1] bg-[#FAFBFD] px-5 py-3 font-mono text-sm uppercase tracking-wider text-[#0C2340] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C2340] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#13335C] disabled:opacity-60"
              >
                {lookupLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Recherche...
                  </>
                ) : (
                  <>
                    <FileSearch className="h-4 w-4" />
                    Consulter
                  </>
                )}
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#64748B] sm:justify-start">
              <span>Exemple de démonstration :</span>
              <button
                type="button"
                onClick={() => performLookup(SAMPLE_TRACKING_CODE)}
                className="rounded-full border border-[#0D9488]/30 bg-[#F0FDFA] px-3 py-1 font-mono font-semibold text-[#0D9488] transition hover:bg-[#0D9488] hover:text-white"
              >
                {SAMPLE_TRACKING_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{lookupError}</span>
              </div>
            )}

            {lookupRecord && (
              <div className="mt-6 rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4EAF1] pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">
                      Référence Dossier
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-bold text-[#0C2340]">
                      {lookupRecord.reference_code}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${statusBadgeStyle(
                      lookupRecord.status
                    )}`}
                  >
                    {getStatusLabelFr(lookupRecord.status)}
                  </span>
                </div>

                {/* 4-step clinical progress bar */}
                {lookupRecord.status !== "cancelled" && (
                  <div className="mt-5 grid grid-cols-4 gap-2">
                    {[
                      "Enregistré",
                      "Confirmé",
                      "En soin",
                      "Finalisé",
                    ].map((stepLabel, idx) => {
                      const activeIdx = getStepIndex(lookupRecord.status);
                      const completed = idx <= activeIdx;
                      return (
                        <div key={stepLabel} className="text-center">
                          <div
                            className={`mx-auto h-1.5 w-full rounded-full ${
                              completed ? "bg-[#0D9488]" : "bg-[#E2E8F0]"
                            }`}
                          />
                          <p
                            className={`mt-2 text-[11px] font-medium ${
                              completed ? "text-[#0C2340]" : "text-[#94A3B8]"
                            }`}
                          >
                            {stepLabel}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  {lookupRecord.customer_name && (
                    <div>
                      <dt className="text-xs text-[#64748B]">Patient</dt>
                      <dd className="font-semibold text-[#0C2340]">
                        {lookupRecord.customer_name}
                      </dd>
                    </div>
                  )}
                  {(lookupRecord.scheduled_date ||
                    lookupRecord.scheduled_time) && (
                    <div>
                      <dt className="text-xs text-[#64748B]">
                        Date & Créneau
                      </dt>
                      <dd className="font-semibold text-[#0C2340]">
                        {lookupRecord.scheduled_date || "—"}{" "}
                        {lookupRecord.scheduled_time
                          ? `à ${lookupRecord.scheduled_time}`
                          : ""}
                      </dd>
                    </div>
                  )}
                  {lookupRecord.summary && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748B]">
                        Détail du soin
                      </dt>
                      <dd className="font-medium text-[#0C2340]">
                        {lookupRecord.summary}
                      </dd>
                    </div>
                  )}
                  {typeof lookupRecord.total_xaf === "number" && (
                    <div>
                      <dt className="text-xs text-[#64748B]">
                        Montant indicatif
                      </dt>
                      <dd className="font-semibold text-[#0D9488]">
                        {formatXaf(lookupRecord.total_xaf)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Diplomatic / Corporate Insurance / Urgent Care Inquiry Section */}
      <section
        id="assurances"
        className="scroll-mt-20 border-t border-[#E4EAF1] bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                Service Institutionnel & Urgences
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0C2340] sm:text-4xl">
                Conventions diplomatiques, assurances & urgences dentaires
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                Notre cellule dédiée accompagne les ambassades, organisations
                internationales, directions des ressources humaines et assurés
                privés pour toute demande de prise en charge, devis implantaire
                ou urgence médicale immédiate.
              </p>

              <div className="mt-7 space-y-4">
                <div className="rounded-2xl border border-[#E4EAF1] bg-[#FAFBFD] p-5">
                  <div className="flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-[#0D9488]" />
                    <h3 className="font-semibold text-[#0C2340]">
                      Ambassades & Entreprises
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Factures normalisées, bilans annuels pour personnel
                    expatrié et créneaux confidentiels à Bastos.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C59B5F]/35 bg-[#FBF6EE] p-5">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#8C6429]" />
                    <h3 className="font-semibold text-[#0C2340]">
                      Ligne Urgences & WhatsApp Direct
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm text-[#475569]">
                    Douleur aiguë, traumatisme ou abcès ? Appelez directement le{" "}
                    <a
                      href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                      className="font-semibold text-[#0C2340] underline decoration-[#C59B5F]"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E4EAF1] bg-[#FAFBFD] p-6 sm:p-8">
                <h3 className="font-editorial text-2xl font-medium text-[#0C2340]">
                  Contacter le secrétariat médical
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Réponse rapide par téléphone, e-mail ou WhatsApp
                </p>

                <form
                  onSubmit={handleInquirySubmit}
                  className="mt-6 space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Objet de la demande *
                      </label>
                      <select
                        id="inquiry-topic"
                        value={inquiryTopic}
                        onChange={(e) => setInquiryTopic(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-org"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Organisation / Assurance (optionnel)
                      </label>
                      <input
                        id="inquiry-org"
                        type="text"
                        placeholder="Ambassade, ONU, Entreprise, Assureur..."
                        value={inquiryOrg}
                        onChange={(e) => setInquiryOrg(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="Votre nom"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        placeholder="contact@domaine.cm"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#475569]"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      required
                      placeholder="Précisez votre demande de convention, de prise en charge assurance ou la nature de votre urgence dentaire..."
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>

                  {inquiryError && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{inquiryError}</span>
                    </div>
                  )}

                  {inquirySuccess && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{inquirySuccess}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inquiryLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D9488] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0B7C72] disabled:opacity-60"
                  >
                    {inquiryLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Transmettre au secrétariat
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="border-t border-[#0C2340]/10 bg-[#07172B] text-white/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#0D9488] ring-1 ring-[#C59B5F]/40">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-white">
                    {BUSINESS_NAME}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#C59B5F]">
                    Bastos · Yaoundé, Cameroun
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                Excellence clinique, stérilisation hospitalière et esthétique du
                sourire au cœur du quartier diplomatique de Bastos.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
                Adresse & Coordonnées
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{BUSINESS_LOCATION}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <a
                    href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {BUSINESS_PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>Lundi – Samedi : 08h00 – 18h30</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
                Accès Rapide
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                <li>
                  <a href="#soins" className="hover:text-white">
                    Soins & Tarifs Indicatifs (FCFA)
                  </a>
                </li>
                <li>
                  <a href="#rendez-vous" className="hover:text-white">
                    Prendre Rendez-vous en Ligne
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    Suivi Dossier Patient
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#C59B5F] hover:text-white"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Portail Staff & Praticiens
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <p>Carrefour Hôtel Azur, Bastos · Yaoundé, Cameroun</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
