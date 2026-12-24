export type Lang = "fr" | "en";
export type Currency = "XAF" | "EUR";

export const BUSINESS_SLUG = "hotel-principaute";
export const EUR_RATE = 655.957;
export const AIRPORT_TRANSFER_XAF = 10000;

export const HOTEL_CONTACT = {
  name: "Hôtel La Principauté Bonapriso",
  shortName: "La Principauté",
  addressFr: "Rue Koloko, Bonapriso, Douala, Cameroun",
  addressEn: "Rue Koloko, Bonapriso, Douala, Cameroon",
  rating: "3.9",
  whatsappNumber: "237650235770",
  whatsappDisplay: "+237 6 50 23 57 70",
  whatsappUrl: "https://wa.me/237650235770",
  secondaryPhones: ["+237 6 76 99 12 75", "+237 6 95 04 35 76"],
  demoCode: "HLP-2026-2401",
  demoPin: "2370",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+La+Principaute+Bonapriso+Rue+Koloko+Douala+Cameroon",
} as const;

export interface RoomTier {
  id: string;
  nameFr: string;
  nameEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  priceXaf: number;
  size: string;
  maxGuests: number;
  bedFr: string;
  bedEn: string;
  image: string;
  badgeFr?: string;
  badgeEn?: string;
  highlightsFr: string[];
  highlightsEn: string[];
}

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-single",
    nameFr: "Chambre Standard / Single",
    nameEn: "Standard / Single Room",
    subtitleFr: "Escale d'affaires calme & fonctionnelle",
    subtitleEn: "Quiet & functional business stopover",
    descriptionFr:
      "Pensée pour les voyageurs d'affaires et escales rapides près de l'aéroport de Douala. Literie soignée, bureau ergonomique, climatisation silencieuse et Wi-Fi haut débit.",
    descriptionEn:
      "Tailored for business travelers and seamless stopovers minutes from Douala Airport. Crisp linens, ergonomic work desk, quiet air conditioning, and high-speed Wi-Fi.",
    priceXaf: 30000,
    size: "22 m²",
    maxGuests: 1,
    bedFr: "1 Lit Double Confort",
    bedEn: "1 Comfort Double Bed",
    image: "/images/hero-principaute.jpg",
    highlightsFr: [
      "Climatisation & TV écran plat",
      "Bureau de travail & Wi-Fi gratuit",
      "Minibar & salle de bain privée",
    ],
    highlightsEn: [
      "Air conditioning & flat-screen TV",
      "Work desk & free high-speed Wi-Fi",
      "Minibar & private bathroom",
    ],
  },
  {
    id: "classique-double",
    nameFr: "Chambre Classique Double",
    nameEn: "Classic Double Room",
    subtitleFr: "Élégance parisienne au cœur de Bonapriso",
    subtitleEn: "Parisian elegance in the heart of Bonapriso",
    descriptionFr:
      "Un refuge chaleureux aux teintes sable et ivoire, idéal pour un séjour en duo ou en déplacement professionnel prolongé à Douala.",
    descriptionEn:
      "A warm sanctuary in sand and ivory tones, ideal for couples or extended executive stays in Douala's premier residential district.",
    priceXaf: 35000,
    size: "26 m²",
    maxGuests: 2,
    bedFr: "1 Grand Lit Double",
    bedEn: "1 Large Double Bed",
    image: "/images/deluxe-king.jpg",
    highlightsFr: [
      "Espace généreux pour 1 à 2 personnes",
      "Climatisation, TV écran plat & minibar",
      "Bureau, Wi-Fi fibre & salle de bain privée",
    ],
    highlightsEn: [
      "Generous layout for 1–2 guests",
      "AC, flat-screen TV & stocked minibar",
      "Work desk, fiber Wi-Fi & private bath",
    ],
  },
  {
    id: "deluxe-king",
    nameFr: "Chambre Deluxe King",
    nameEn: "Deluxe King Room",
    subtitleFr: "32 m² · Vue Bonapriso & Lit King-Size",
    subtitleEn: "32 m² · Bonapriso View & King-Size Bed",
    descriptionFr:
      "Notre catégorie la plus prisée : 32 m² d'espace baigné de lumière naturelle, lit King-Size d'exception, coin salon, bureau dédié et finitions soignées.",
    descriptionEn:
      "Our most sought-after category: 32 m² filled with natural light, plush King-Size bedding, lounge corner, dedicated work desk, and refined finishes.",
    priceXaf: 45000,
    size: "32 m²",
    maxGuests: 2,
    bedFr: "1 Lit King-Size",
    bedEn: "1 King-Size Bed",
    image: "/images/deluxe-king.jpg",
    badgeFr: "La Plus Réservée",
    badgeEn: "Most Popular",
    highlightsFr: [
      "32 m² avec coin salon & bureau",
      "Lit King-Size · Bonapriso",
      "Climatisation, minibar & Wi-Fi haut débit",
    ],
    highlightsEn: [
      "32 m² with lounge & work desk",
      "King-Size Bed · Bonapriso",
      "AC, minibar & high-speed Wi-Fi",
    ],
  },
  {
    id: "suite-queen-terrasse",
    nameFr: "Suite Queen Terrasse",
    nameEn: "Queen Terrace Suite",
    subtitleFr: "Terrasse privative ombragée & salon indépendant",
    subtitleEn: "Private shaded terrace & separate lounge",
    descriptionFr:
      "L'expérience signature de La Principauté. Profitez d'une suite spacieuse prolongée par une terrasse privative calme, parfaite pour un petit-déjeuner en plein air ou un cocktail en soirée.",
    descriptionEn:
      "The signature Principauté experience. Enjoy a spacious suite extending onto a quiet private terrace, perfect for al-fresco breakfast or evening cocktails.",
    priceXaf: 65000,
    size: "44 m²",
    maxGuests: 3,
    bedFr: "1 Lit Queen + Salon & Terrasse",
    bedEn: "1 Queen Bed + Lounge & Terrace",
    image: "/images/terrace-suite.jpg",
    badgeFr: "Signature · Terrasse Privée",
    badgeEn: "Signature · Private Terrace",
    highlightsFr: [
      "Terrasse privative aménagée",
      "Espace salon, bureau & minibar",
      "Priorité accueil 24/7 & Wi-Fi haut débit",
    ],
    highlightsEn: [
      "Furnished private outdoor terrace",
      "Lounge area, work desk & minibar",
      "Priority 24/7 reception & high-speed Wi-Fi",
    ],
  },
];

export function getRoomById(id: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === id);
}

export function xafToEur(xaf: number): number {
  return Math.round(xaf / EUR_RATE);
}

export function formatXaf(amount: number, lang: Lang = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} XAF`;
}

export function formatEur(amountXaf: number): string {
  return `€${xafToEur(amountXaf)}`;
}

export function formatCurrencyPair(
  amountXaf: number,
  currency: Currency,
  lang: Lang
): { primary: string; secondary: string } {
  const xafStr = formatXaf(amountXaf, lang);
  const eurStr = `~${formatEur(amountXaf)}`;
  if (currency === "EUR") {
    return { primary: formatEur(amountXaf), secondary: xafStr };
  }
  return { primary: xafStr, secondary: eurStr };
}

export const STATUS_LABELS: Record<
  string,
  { fr: string; en: string; colorClass: string }
> = {
  pending: {
    fr: "En attente",
    en: "Pending",
    colorClass: "bg-amber-100 text-amber-900 border-amber-200",
  },
  confirmed: {
    fr: "Confirmée",
    en: "Confirmed",
    colorClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
  },
  checked_in: {
    fr: "En séjour (Check-in)",
    en: "Checked In",
    colorClass: "bg-sky-100 text-sky-900 border-sky-200",
  },
  completed: {
    fr: "Terminée",
    en: "Completed",
    colorClass: "bg-slate-200 text-slate-800 border-slate-300",
  },
  cancelled: {
    fr: "Annulée",
    en: "Cancelled",
    colorClass: "bg-rose-100 text-rose-900 border-rose-200",
  },
};

export function buildWhatsAppBookingUrl(params: {
  referenceCode: string;
  customerName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalXaf: number;
  airportTransfer: boolean;
  flightNumber?: string | null;
  lang: Lang;
}): string {
  const eur = xafToEur(params.totalXaf);
  const xaf = formatXaf(params.totalXaf, params.lang);
  const transferLine =
    params.lang === "fr"
      ? params.airportTransfer
        ? `Navette Aéroport DLA : Oui${params.flightNumber ? ` (Vol ${params.flightNumber})` : ""}`
        : "Navette Aéroport DLA : Non"
      : params.airportTransfer
        ? `Douala Airport Transfer: Yes${params.flightNumber ? ` (Flight ${params.flightNumber})` : ""}`
        : "Douala Airport Transfer: No";

  const message =
    params.lang === "fr"
      ? [
          `Bonjour Hôtel La Principauté Bonapriso,`,
          `Je souhaite confirmer ma réservation directe :`,
          `• Référence : ${params.referenceCode}`,
          `• Nom : ${params.customerName}`,
          `• Chambre : ${params.roomName}`,
          `• Séjour : du ${params.checkIn} au ${params.checkOut} (${params.nights} nuit${params.nights > 1 ? "s" : ""})`,
          `• ${transferLine}`,
          `• Tarif direct : ${xaf} (~€${eur})`,
        ].join("\n")
      : [
          `Hello Hôtel La Principauté Bonapriso,`,
          `I would like to confirm my direct reservation:`,
          `• Reference: ${params.referenceCode}`,
          `• Guest: ${params.customerName}`,
          `• Room: ${params.roomName}`,
          `• Stay: ${params.checkIn} to ${params.checkOut} (${params.nights} night${params.nights > 1 ? "s" : ""})`,
          `• ${transferLine}`,
          `• Direct Rate: ${xaf} (~€${eur})`,
        ].join("\n");

  return `${HOTEL_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
