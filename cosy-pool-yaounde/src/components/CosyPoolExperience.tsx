"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  GlassWater,
  KeyRound,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  Sparkles,
  Sun,
  Sunset,
  Trash2,
  Users,
  UtensilsCrossed,
  Waves,
  X,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SAMPLE_REFERENCE_CODE,
  SEATING_SPACES,
  TIME_SLOTS,
  buildWhatsAppLink,
  formatXaf,
  getMenuItemById,
  type MenuCategoryId,
  type SeatingSpace,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const OCCASIONS = [
  "Déjeuner au bord de l'eau",
  "Dîner romantique aux chandelles",
  "Sunset Cocktails & Tapas",
  "Brunch du dimanche",
  "Anniversaire intime",
  "Déjeuner d'affaires",
];

const EVENT_TYPES = [
  "Pool Party Privée",
  "Anniversaire & Dîner Privé",
  "Cocktail d'Entreprise / Afterwork",
  "Réception Diplomatique ou Familiale",
  "Brunch Privatisé",
];

const STATUS_BADGE: Record<
  string,
  { label: string; classes: string; hint: string }
> = {
  pending: {
    label: "En attente de confirmation",
    classes: "bg-amber-50 text-amber-900 border-amber-200",
    hint: "Notre concierge vérifie la disponibilité de votre espace au bord du bassin.",
  },
  confirmed: {
    label: "Confirmée",
    classes: "bg-emerald-50 text-emerald-900 border-emerald-200",
    hint: "Votre table ou cabana vous attend. Au plaisir de vous accueillir à Bastos.",
  },
  completed: {
    label: "Terminée",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
    hint: "Merci pour votre visite chez Cosy Pool Restaurant & Lounge.",
  },
  cancelled: {
    label: "Annulée",
    classes: "bg-rose-50 text-rose-800 border-rose-200",
    hint: "Cette réservation a été annulée. Contactez-nous sur WhatsApp pour replanifier.",
  },
};

function getDefaultBookingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export default function CosyPoolExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("tapas");

  // Pre-selected menu items linked to booking form
  const [preselected, setPreselected] = useState<Record<string, number>>({});

  // Booking form state
  const [seatingSpace, setSeatingSpace] =
    useState<SeatingSpace["id"]>("poolside_table");
  const [scheduledDate, setScheduledDate] = useState<string>(
    getDefaultBookingDate
  );
  const [scheduledTime, setScheduledTime] = useState<string>("19:00");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [occasion, setOccasion] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [bookingNotes, setBookingNotes] = useState<string>("");
  const [bookingLoading, setBookingLoading] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] =
    useState<BookingConfirmation | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Live tracker state
  const [lookupCode, setLookupCode] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState<boolean>(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Private event inquiry form state
  const [inqName, setInqName] = useState<string>("");
  const [inqPhone, setInqPhone] = useState<string>("");
  const [inqEmail, setInqEmail] = useState<string>("");
  const [inqEventType, setInqEventType] = useState<string>(EVENT_TYPES[0]);
  const [inqDate, setInqDate] = useState<string>("");
  const [inqGuests, setInqGuests] = useState<string>("30 à 50 invités");
  const [inqMessage, setInqMessage] = useState<string>("");
  const [inqLoading, setInqLoading] = useState<boolean>(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const visibleMenuItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const preselectedList = useMemo(() => {
    return Object.entries(preselected)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = getMenuItemById(id);
        return item ? { item, quantity } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [preselected]);

  const preselectedTotalXaf = useMemo(
    () =>
      preselectedList.reduce(
        (sum, entry) => sum + entry.item.priceXaf * entry.quantity,
        0
      ),
    [preselectedList]
  );

  const selectedSpaceObj = useMemo(
    () => SEATING_SPACES.find((s) => s.id === seatingSpace) ?? SEATING_SPACES[0],
    [seatingSpace]
  );

  const estimatedTotalXaf =
    preselectedTotalXaf > 0
      ? preselectedTotalXaf
      : selectedSpaceObj.depositHintXaf * guestCount;

  function adjustItemQuantity(itemId: string, delta: number) {
    setPreselected((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: Math.min(20, nextQty) };
    });
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);
    setBookingLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          seating_space: seatingSpace,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          occasion,
          preselected_items: preselectedList.map((entry) => ({
            id: entry.item.id,
            quantity: entry.quantity,
          })),
          notes: bookingNotes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setBookingError(
          payload.error ||
            "Impossible de valider votre réservation. Vérifiez les champs."
        );
        return;
      }

      setBookingResult({
        reference_code: payload.reference_code,
        status: payload.status,
        total_xaf: payload.total_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });
      setPreselected({});
      setBookingNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    setLookupCode(clean);
    setLookupError(null);
    setLookupRecord(null);

    if (!clean) {
      setLookupError("Veuillez saisir votre code de réservation.");
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucune réservation trouvée pour ce code."
        );
        return;
      }
      setLookupRecord(payload.record);
    } catch {
      setLookupError("Impossible de contacter le serveur pour le moment.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          event_type: inqEventType,
          preferred_date: inqDate,
          guest_estimate: inqGuests,
          message: inqMessage,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setInqError(
          payload.error || "Veuillez vérifier les informations saisies."
        );
        return;
      }
      setInqSuccess(
        payload.message ||
          "Votre demande de privatisation a bien été transmise à notre équipe."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqDate("");
      setInqMessage("");
    } catch {
      setInqError(
        "Erreur réseau lors de l'envoi. Vous pouvez aussi nous écrire sur WhatsApp."
      );
    } finally {
      setInqLoading(false);
    }
  }

  function handleCopyCode(code: string) {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  }

  function jumpToTracker(code: string) {
    const el = document.getElementById("suivi");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    runLookup(code);
  }

  const conciergeWhatsApp = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME} ! Je souhaite obtenir des informations sur vos tables au bord de la piscine à Bastos.`
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      {/* Sticky Navigation */}
      <header className="glass-panel sticky top-0 z-40 border-b border-[#0E4D5C]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#accueil" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4D5C] text-[#FAF9F6] shadow-sm transition-transform group-hover:scale-105">
              <Waves className="h-5 w-5 text-[#C88A4B]" />
            </span>
            <div className="leading-tight">
              <span className="font-editorial block text-2xl font-semibold tracking-tight text-[#0F172A]">
                Cosy Pool
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#0E4D5C]">
                Bastos · Yaoundé
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#0F172A]/80 md:flex">
            <a href="#esprit" className="transition hover:text-[#0E4D5C]">
              L&apos;Esprit
            </a>
            <a href="#carte" className="transition hover:text-[#0E4D5C]">
              La Carte
            </a>
            <a href="#reserver" className="transition hover:text-[#0E4D5C]">
              Réserver
            </a>
            <a href="#suivi" className="transition hover:text-[#0E4D5C]">
              Suivi
            </a>
            <a href="#privatisation" className="transition hover:text-[#0E4D5C]">
              Privatisation
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0E4D5C]/20 px-3.5 py-2 text-xs font-medium text-[#0E4D5C] transition hover:border-[#0E4D5C] hover:bg-[#0E4D5C]/5"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Équipe
            </Link>
            <a
              href="#reserver"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E4D5C] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-sm transition hover:bg-[#093540]"
            >
              Réserver une table
              {preselectedList.length > 0 && (
                <span className="rounded-full bg-[#C88A4B] px-2 py-0.5 text-xs font-semibold text-[#0F172A]">
                  {preselectedList.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              )}
            </a>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0E4D5C]/20 text-[#0E4D5C] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#0E4D5C]/10 bg-[#FAF9F6] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-3.5 text-base font-medium text-[#0F172A]">
              {[
                { href: "#esprit", label: "L'Esprit de la Villa" },
                { href: "#carte", label: "La Carte & Formules" },
                { href: "#reserver", label: "Réserver au Bord de l'Eau" },
                { href: "#suivi", label: "Suivre ma Réservation" },
                { href: "#privatisation", label: "Privatisation & Pool Party" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-[#0E4D5C]/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center gap-3 border-t border-[#0E4D5C]/10 pt-4">
                <a
                  href="#reserver"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-full bg-[#0E4D5C] px-4 py-3 text-center text-sm font-semibold text-[#FAF9F6]"
                >
                  Réserver maintenant
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full border border-[#0E4D5C]/25 px-4 py-3 text-sm font-medium text-[#0E4D5C]"
                >
                  Équipe
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="accueil"
        className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-[#0F172A]"
      >
        <img
          src="/images/hero.jpg"
          alt="Piscine extérieure illuminée et tables dressées de Cosy Pool Restaurant & Lounge à Bastos, Yaoundé"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-[#0E4D5C]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/75 via-transparent to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/25 bg-[#0F172A]/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF9F6] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#C88A4B]" />
              Villa Privée &amp; Piscine · Bastos, Yaoundé
            </div>

            <h1 className="font-editorial text-5xl font-medium leading-[1.06] tracking-tight text-[#FAF9F6] sm:text-6xl lg:text-7xl">
              L&apos;art de dîner au bord de l&apos;eau,{" "}
              <span className="italic text-[#DFA76D]">
                loin du tumulte de la ville.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF9F6]/85 sm:text-lg">
              Niché dans une villa confidentielle de Bastos,{" "}
              <strong className="font-semibold text-[#FAF9F6]">
                Cosy Pool Restaurant &amp; Lounge
              </strong>{" "}
              vous accueille autour de sa piscine extérieure pour vos brunchs
              ensoleillés, cocktails au coucher du soleil et dîners aux
              chandelles.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#reserver"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C88A4B] px-7 py-3.5 text-sm font-semibold text-[#0F172A] shadow-lg shadow-[#0F172A]/30 transition hover:bg-[#DFA76D]"
              >
                Réserver au bord de la piscine
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#carte"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/35 bg-[#FAF9F6]/10 px-6 py-3.5 text-sm font-medium text-[#FAF9F6] backdrop-blur-md transition hover:bg-[#FAF9F6]/20"
              >
                Découvrir la carte
              </a>
            </div>
          </div>

          {/* Editorial Info Strip */}
          <div className="mt-14 grid gap-4 border-t border-[#FAF9F6]/15 pt-7 sm:grid-cols-3">
            <div className="glass-dark rounded-2xl border border-[#FAF9F6]/12 px-5 py-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFA76D]">
                Cadre Confidentiel
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAF9F6]">
                Piscine extérieure, transats &amp; cabanas lounge à Bastos
              </p>
            </div>
            <div className="glass-dark rounded-2xl border border-[#FAF9F6]/12 px-5 py-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFA76D]">
                Horaires d&apos;Ouverture
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAF9F6]">
                Mardi – Dimanche · 10h00 à 23h30 (Brunch Dimanche)
              </p>
            </div>
            <div className="glass-dark rounded-2xl border border-[#FAF9F6]/12 px-5 py-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFA76D]">
                Conciergerie Directe
              </p>
              <a
                href={conciergeWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#FAF9F6] hover:text-[#DFA76D]"
              >
                <Phone className="h-3.5 w-3.5 text-[#DFA76D]" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* L'Esprit de la Villa — Three Rhythms */}
      <section id="esprit" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E4D5C]">
              L&apos;Esprit Cosy Pool
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#0F172A] sm:text-5xl">
              Trois atmosphères au fil du soleil de Yaoundé
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0F172A]/70">
            Que vous veniez savourer un brunch pieds dans l&apos;eau, partager
            des tapas au coucher du soleil ou célébrer un moment rare sous les
            étoiles, la villa s&apos;adapte à votre rythme.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Sun,
              time: "10h00 — 15h30",
              title: "Matinée Piscine & Brunch",
              text: "Transats ombragés, serviettes fraîches, jus pressés minute et assiettes ensoleillées au bord du bassin turquoise.",
              cta: "Réserver un brunch",
              space: "sunday_brunch" as const,
            },
            {
              icon: Sunset,
              time: "16h30 — 19h30",
              title: "Golden Hour & Sunset Cocktails",
              text: "Lumière dorée sur l'eau, playlist afro-chill et lounge, planches de tapas chauds et cocktails signature infusés aux agrumes.",
              cta: "Réserver une cabana",
              space: "cabana_lounge" as const,
            },
            {
              icon: Sparkles,
              time: "19h30 — 23h30",
              title: "Dîner aux Chandelles",
              text: "Reflets sur la piscine illuminée, poissons braisés de Kribi, filet de bœuf au poivre blanc de Penja et vins frais.",
              cta: "Réserver pour dîner",
              space: "poolside_table" as const,
            },
          ].map((moment) => {
            const Icon = moment.icon;
            return (
              <div
                key={moment.title}
                className="group flex flex-col justify-between rounded-3xl border border-[#0E4D5C]/12 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C88A4B]/50 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0E4D5C]/8 text-[#0E4D5C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-medium tracking-wider text-[#C88A4B]">
                      {moment.time}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-6 text-2xl font-semibold text-[#0F172A]">
                    {moment.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70">
                    {moment.text}
                  </p>
                </div>
                <a
                  href="#reserver"
                  onClick={() => setSeatingSpace(moment.space)}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0E4D5C] transition group-hover:text-[#C88A4B]"
                >
                  {moment.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Menu & Poolside Packages */}
      <section
        id="carte"
        className="border-y border-[#0E4D5C]/10 bg-[#F2EFE9]/70 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E4D5C]">
                La Carte &amp; Formules Poolside
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#0F172A] sm:text-5xl">
                Cuisine fraîche du marché, grillades &amp; élixirs d&apos;été
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#0F172A]/75">
                Explorez nos quatre univers culinaires. Vous pouvez{" "}
                <strong className="font-semibold text-[#0E4D5C]">
                  pré-sélectionner vos plats ou formules poolside
                </strong>{" "}
                pour les joindre directement à votre réservation de table.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#0E4D5C]/15 shadow-lg">
                <img
                  src="/images/dining.jpg"
                  alt="Assiettes gastronomiques et cocktails signature servis au bord de la piscine chez Cosy Pool"
                  className="h-60 w-full object-cover sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-[#FAF9F6]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#DFA76D]">
                      Produits Frais du Jour
                    </p>
                    <p className="font-editorial text-xl font-medium">
                      Gambas de Kribi, poivre de Penja &amp; agrumes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-12 flex flex-wrap gap-2.5">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#0E4D5C] text-[#FAF9F6] shadow-sm"
                      : "border border-[#0E4D5C]/15 bg-white text-[#0F172A]/80 hover:border-[#0E4D5C]/40 hover:text-[#0E4D5C]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <p className="mt-4 text-sm text-[#0F172A]/70">
              {activeCategoryMeta.subtitle}
            </p>
          )}

          {/* Menu Items Grid */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleMenuItems.map((item) => {
              const qty = preselected[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition ${
                    qty > 0
                      ? "border-[#0E4D5C] ring-1 ring-[#0E4D5C]/20"
                      : "border-[#0E4D5C]/10 hover:border-[#C88A4B]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                            {item.name}
                          </h3>
                          {item.tag && (
                            <span className="rounded-full bg-[#C88A4B]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#9A632B]">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/70">
                          {item.description}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-base font-bold text-[#0E4D5C]">
                          {formatXaf(item.priceXaf)}
                        </p>
                        {item.unitLabel && (
                          <p className="text-[11px] text-[#0F172A]/55">
                            {item.unitLabel}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0E4D5C]/8 pt-4">
                    <span className="text-xs text-[#0F172A]/55">
                      {qty > 0
                        ? `Pré-sélectionné (${qty})`
                        : "Ajouter à ma réservation"}
                    </span>
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => adjustItemQuantity(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0E4D5C]/25 px-3.5 py-1.5 text-xs font-semibold text-[#0E4D5C] transition hover:bg-[#0E4D5C] hover:text-[#FAF9F6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Pré-sélectionner
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#0E4D5C] px-2 py-1 text-[#FAF9F6]">
                        <button
                          type="button"
                          aria-label="Retirer"
                          onClick={() => adjustItemQuantity(item.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label="Ajouter"
                          onClick={() => adjustItemQuantity(item.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {preselectedList.length > 0 && (
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0E4D5C] px-6 py-4 text-[#FAF9F6] shadow-md sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <UtensilsCrossed className="h-5 w-5 text-[#DFA76D]" />
                <p className="text-sm">
                  <strong>
                    {preselectedList.reduce((acc, e) => acc + e.quantity, 0)}{" "}
                    article(s)
                  </strong>{" "}
                  pré-sélectionné(s) · Estimation{" "}
                  <strong className="text-[#DFA76D]">
                    {formatXaf(preselectedTotalXaf)}
                  </strong>
                </p>
              </div>
              <a
                href="#reserver"
                className="inline-flex items-center gap-2 rounded-full bg-[#C88A4B] px-5 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-[#DFA76D]"
              >
                Finaliser ma réservation
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Online Poolside Table & Lounge Reservation Form */}
      <section
        id="reserver"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E4D5C]">
              Réservation en Ligne
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#0F172A] sm:text-5xl">
              Réservez votre table ou cabana au bord du bassin
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/75">
              Choisissez votre espace privilégié, votre horaire et le nombre de
              convives. Vous recevez instantanément un code de suivi{" "}
              <span className="font-mono font-semibold text-[#0E4D5C]">
                CPY-2026-XXXX
              </span>{" "}
              ainsi qu&apos;un récapitulatif WhatsApp direct.
            </p>

            {/* Space summary cards */}
            <div className="mt-8 space-y-3">
              {SEATING_SPACES.map((space) => {
                const selected = space.id === seatingSpace;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setSeatingSpace(space.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-[#0E4D5C] bg-[#0E4D5C]/5 shadow-sm"
                        : "border-[#0E4D5C]/12 bg-white hover:border-[#C88A4B]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0F172A]">
                        {space.label}
                      </span>
                      <span className="text-xs font-medium text-[#0E4D5C]">
                        dès {formatXaf(space.depositHintXaf)} / pers.
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#0F172A]/65">
                      {space.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#0E4D5C]/12 bg-white p-6 shadow-sm sm:p-8">
              {bookingResult ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                        Demande enregistrée avec succès
                      </p>
                      <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#0F172A]">
                        Merci ! Votre référence Cosy Pool
                      </h3>
                      <p className="mt-1 text-sm text-[#0F172A]/75">
                        Conservez ce code pour suivre la confirmation en direct
                        à tout moment.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0F172A] px-6 py-5 text-[#FAF9F6]">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFA76D]">
                        Code de Réservation
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold tracking-wider">
                        {bookingResult.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(bookingResult.reference_code)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/25 px-4 py-2 text-xs font-medium text-[#FAF9F6] transition hover:bg-white/10"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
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

                  <div className="grid gap-3 rounded-2xl border border-[#0E4D5C]/10 bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#0F172A]/55">Date &amp; Heure</p>
                      <p className="font-semibold text-[#0F172A]">
                        {bookingResult.scheduled_date} à{" "}
                        {bookingResult.scheduled_time}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#0F172A]/55">
                        Estimation sur place
                      </p>
                      <p className="font-semibold text-[#0E4D5C]">
                        {formatXaf(bookingResult.total_xaf)}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-xs text-[#0F172A]/55">Récapitulatif</p>
                      <p className="font-medium text-[#0F172A]">
                        {bookingResult.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={bookingResult.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0E4D5C] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition hover:bg-[#093540]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToTracker(bookingResult.reference_code)
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0E4D5C]/25 px-5 py-3.5 text-sm font-medium text-[#0E4D5C] transition hover:bg-[#0E4D5C]/5"
                    >
                      Suivre le statut
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingResult(null)}
                      className="w-full text-center text-xs font-medium text-[#0F172A]/60 underline-offset-4 hover:underline sm:w-auto sm:px-2"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  {/* Date & Guest count */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        <Calendar className="h-3.5 w-3.5" />
                        Date souhaitée
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0E4D5C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        <Users className="h-3.5 w-3.5" />
                        Nombre de convives
                      </label>
                      <div className="flex items-center justify-between rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-3 py-2">
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((c) => Math.max(1, c - 1))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0E4D5C] shadow-xs hover:bg-[#0E4D5C] hover:text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-semibold text-[#0F172A]">
                          {guestCount} {guestCount > 1 ? "personnes" : "personne"}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGuestCount((c) => Math.min(40, c + 1))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0E4D5C] shadow-xs hover:bg-[#0E4D5C] hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                      <Clock className="h-3.5 w-3.5" />
                      Créneau horaire
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setScheduledTime(slot)}
                          className={`rounded-xl py-2.5 text-xs font-semibold transition ${
                            scheduledTime === slot
                              ? "bg-[#0E4D5C] text-[#FAF9F6] shadow-xs"
                              : "border border-[#0E4D5C]/15 bg-[#FAF9F6] text-[#0F172A]/80 hover:border-[#0E4D5C]/40"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pre-selected menu items summary */}
                  {preselectedList.length > 0 && (
                    <div className="rounded-2xl border border-[#C88A4B]/35 bg-[#C88A4B]/8 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9A632B]">
                          Plats &amp; Formules pré-sélectionnés
                        </p>
                        <button
                          type="button"
                          onClick={() => setPreselected({})}
                          className="inline-flex items-center gap-1 text-xs text-[#0F172A]/60 hover:text-rose-700"
                        >
                          <Trash2 className="h-3 w-3" />
                          Effacer
                        </button>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[#0F172A]">
                        {preselectedList.map(({ item, quantity }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <span>
                              {quantity}× {item.name}
                            </span>
                            <span className="font-semibold text-[#0E4D5C]">
                              {formatXaf(item.priceXaf * quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Occasion */}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                      Occasion (optionnel)
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] focus:border-[#0E4D5C] focus:outline-none"
                    >
                      <option value="">— Sélectionner une ambiance —</option>
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Customer Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex. Clarisse Ndi"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#0E4D5C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#0E4D5C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        placeholder="vous@exemple.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#0E4D5C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                        Allergies ou demande spéciale
                      </label>
                      <input
                        type="text"
                        placeholder="Table près des bougies, gâteau..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        className="w-full rounded-xl border border-[#0E4D5C]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#0E4D5C] focus:outline-none"
                      />
                    </div>
                  </div>

                  {bookingError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {bookingError}
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#0E4D5C]/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs text-[#0F172A]/55">
                        Estimation indicative sur place
                      </p>
                      <p className="text-xl font-bold text-[#0E4D5C]">
                        {formatXaf(estimatedTotalXaf)}
                      </p>
                    </div>
                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E4D5C] px-8 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-md transition hover:bg-[#093540] disabled:opacity-60 sm:w-auto"
                    >
                      {bookingLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enregistrement...
                        </>
                      ) : (
                        <>
                          Confirmer ma demande
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live Reservation Status Tracker */}
      <section
        id="suivi"
        className="border-t border-[#0E4D5C]/10 bg-[#F2EFE9]/75 py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0E4D5C]">
              Suivi en Direct
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#0F172A] sm:text-5xl">
              Vérifier le statut de votre réservation
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#0F172A]/70">
              Saisissez votre référence{" "}
              <span className="font-mono font-semibold text-[#0E4D5C]">
                CPY-2026-XXXX
              </span>{" "}
              pour consulter la confirmation de votre table ou cabana en temps
              réel.
            </p>
          </div>

          <div className="mt-9 rounded-3xl border border-[#0E4D5C]/12 bg-white p-6 shadow-sm sm:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runLookup(lookupCode);
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E4D5C]/50" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
                  className="w-full rounded-full border border-[#0E4D5C]/20 bg-[#FAF9F6] py-3.5 pl-11 pr-5 font-mono text-sm uppercase tracking-wider text-[#0F172A] placeholder:normal-case placeholder:tracking-normal focus:border-[#0E4D5C] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E4D5C] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] transition hover:bg-[#093540] disabled:opacity-60"
              >
                {lookupLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Rechercher"
                )}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#0F172A]/60">
              <span>Essayer un exemple réel :</span>
              <button
                type="button"
                onClick={() => runLookup(SAMPLE_REFERENCE_CODE)}
                className="rounded-full border border-[#C88A4B]/40 bg-[#C88A4B]/10 px-3 py-1 font-mono font-semibold text-[#9A632B] transition hover:bg-[#C88A4B]/20"
              >
                {SAMPLE_REFERENCE_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-800">
                {lookupError}
              </div>
            )}

            {lookupRecord && (
              <div className="mt-6 rounded-2xl border border-[#0E4D5C]/15 bg-[#FAF9F6] p-6">
                {(() => {
                  const statusMeta = STATUS_BADGE[lookupRecord.status] ?? {
                    label: lookupRecord.status,
                    classes: "bg-slate-100 text-slate-800 border-slate-200",
                    hint: "Statut en cours de traitement par notre équipe.",
                  };
                  return (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0E4D5C]">
                            {lookupRecord.reference_code}
                          </p>
                          <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F172A]">
                            {lookupRecord.customer_name || "Client Cosy Pool"}
                          </h3>
                        </div>
                        <span
                          className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${statusMeta.classes}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#0F172A]/75">
                        {statusMeta.hint}
                      </p>

                      <div className="mt-5 grid gap-4 border-t border-[#0E4D5C]/10 pt-4 text-sm sm:grid-cols-3">
                        <div>
                          <p className="text-xs text-[#0F172A]/55">Date &amp; Heure</p>
                          <p className="font-semibold text-[#0F172A]">
                            {lookupRecord.scheduled_date || "—"}{" "}
                            {lookupRecord.scheduled_time
                              ? `à ${lookupRecord.scheduled_time}`
                              : ""}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-[#0F172A]/55">
                            Estimation
                          </p>
                          <p className="font-semibold text-[#0E4D5C]">
                            {typeof lookupRecord.total_xaf === "number"
                              ? formatXaf(lookupRecord.total_xaf)
                              : "Sur place"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-[#0F172A]/55">Détails</p>
                          <p className="font-medium text-[#0F172A]">
                            {lookupRecord.summary || "Réservation Cosy Pool"}
                          </p>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Private Pool Party / Birthday / Corporate Cocktail Inquiry */}
      <section
        id="privatisation"
        className="relative overflow-hidden bg-[#0F172A] py-20 text-[#FAF9F6] lg:py-24"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0E4D5C]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#C88A4B]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFA76D]">
              Événements &amp; Privatisation
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#FAF9F6] sm:text-5xl">
              Privatisez la piscine pour vos moments d&apos;exception
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#FAF9F6]/75">
              Pool party chic, anniversaire privé, cocktail d&apos;entreprise ou
              réception diplomatique à Bastos : notre équipe crée un décor sur
              mesure avec bar à cocktails dédié, pièces salées/sucrées et
              sonorisation lounge.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-[#FAF9F6]/85">
              {[
                "Privatisation partielle (cabanas) ou intégrale de la villa & piscine (25 à 120 convives)",
                "Menus cocktail dînatoire, grillades en direct et open-bar signature",
                "Accompagnement décoration florale, bougies & DJ set sur demande",
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C88A4B]/20 text-[#DFA76D]">
                    <GlassWater className="h-3 w-3" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#FAF9F6]/12 bg-[#1E293B]/75 p-6 backdrop-blur-md sm:p-8">
              {inqSuccess ? (
                <div className="space-y-4 py-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#DFA76D]" />
                  <h3 className="font-editorial text-3xl font-semibold text-[#FAF9F6]">
                    Demande transmise avec succès
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#FAF9F6]/80">
                    {inqSuccess}
                  </p>
                  <button
                    type="button"
                    onClick={() => setInqSuccess(null)}
                    className="mt-2 inline-flex rounded-full border border-[#FAF9F6]/25 px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] transition hover:bg-white/10"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        Votre nom *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nom & Prénom ou Entreprise"
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#C88A4B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#C88A4B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        Type d&apos;événement *
                      </label>
                      <select
                        value={inqEventType}
                        onChange={(e) => setInqEventType(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#C88A4B] focus:outline-none"
                      >
                        {EVENT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        Nombre d&apos;invités estimé
                      </label>
                      <input
                        type="text"
                        value={inqGuests}
                        onChange={(e) => setInqGuests(e.target.value)}
                        placeholder="Ex. 40 personnes"
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#C88A4B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        Date souhaitée
                      </label>
                      <input
                        type="date"
                        value={inqDate}
                        onChange={(e) => setInqDate(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#C88A4B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        placeholder="vous@entreprise.cm"
                        className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#C88A4B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#DFA76D]">
                      Décrivez votre projet *
                    </label>
                    <textarea
                      required
                      rows={4}
                      minLength={10}
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder="Ambiance souhaitée, format cocktail ou dîner assis, horaires, budget indicatif..."
                      className="w-full rounded-xl border border-[#FAF9F6]/15 bg-[#0F172A]/70 px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#C88A4B] focus:outline-none"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl border border-rose-400/30 bg-rose-950/60 px-4 py-3 text-sm text-rose-200">
                      {inqError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inqLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C88A4B] px-7 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:bg-[#DFA76D] disabled:opacity-60"
                  >
                    {inqLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Demander un devis de privatisation
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#0E4D5C]/12 bg-[#FAF9F6] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E4D5C] text-[#DFA76D]">
                  <Waves className="h-4 w-4" />
                </span>
                <span className="font-editorial text-2xl font-semibold text-[#0F172A]">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#0F172A]/65">
                L&apos;adresse poolside confidentielle de Bastos : gastronomie
                fraîche, cocktails au coucher du soleil et soirées privées.
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-[#0F172A]/75">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E4D5C]">
                Nous Trouver
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A4B]" />
                {BUSINESS_LOCATION}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#C88A4B]" />
                <a
                  href={conciergeWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0E4D5C]"
                >
                  {BUSINESS_PHONE_DISPLAY} (Appel &amp; WhatsApp)
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#C88A4B]" />
                Mardi – Dimanche · 10h00 – 23h30
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 md:items-end">
              <div className="flex flex-wrap gap-4 text-sm font-medium text-[#0F172A]/75">
                <a href="#carte" className="hover:text-[#0E4D5C]">
                  La Carte
                </a>
                <a href="#reserver" className="hover:text-[#0E4D5C]">
                  Réserver
                </a>
                <a href="#suivi" className="hover:text-[#0E4D5C]">
                  Suivi
                </a>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 text-[#0E4D5C] hover:underline"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  Portail Équipe
                </Link>
              </div>
              <p className="text-xs text-[#0F172A]/50">
                © {new Date().getFullYear()} {BUSINESS_NAME}. Bastos, Yaoundé.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge */}
      <a
        href={conciergeWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Cosy Pool sur WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0E4D5C] px-4 py-3 text-xs font-semibold text-[#FAF9F6] shadow-xl shadow-[#0F172A]/25 transition hover:scale-105 hover:bg-[#093540]"
      >
        <MessageCircle className="h-4 w-4 text-[#DFA76D]" />
        <span className="hidden sm:inline">Conciergerie WhatsApp</span>
      </a>
    </div>
  );
}
