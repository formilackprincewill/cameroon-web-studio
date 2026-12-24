export type Language = "en" | "fr";
export type BookingKind = "room" | "conference";
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export interface CatalogItem {
  id: string;
  kind: BookingKind;
  name: string;
  nameFr: string;
  unitPriceXaf: number;
  maxGuests: number;
  defaultGuests: number;
  sizeLabel: string;
  badgeEn: string;
  badgeFr: string;
  image: string;
  summaryEn: string;
  summaryFr: string;
  amenitiesEn: string[];
  amenitiesFr: string[];
  featured?: boolean;
}

export const HOTEL_PROFILE = {
  brandName: "Eta Palace Hotel",
  acronym: "EPH",
  rating: "3.9",
  categoryEn: "3-Star Business Hotel & 250-Seat Conference Center",
  categoryFr: "Hôtel d'Affaires 3 Étoiles & Centre de Conférences 250 Places",
  addressEn:
    "N8 Main Road, ~250m from Mile 17 Motor Park (near Faculty of Health Sciences), Molyko, Buea, South West Region, Cameroon",
  addressFr:
    "Route Nationale N8, à ~250 m de la Gare Routière de Mile 17 (près de la Faculté des Sciences de la Santé), Molyko, Buéa, Sud-Ouest, Cameroun",
  whatsappNumber: "+237 6 73 22 37 27",
  whatsappHref: "https://wa.me/237673223727",
  whatsappDigits: "237673223727",
  secondaryMobiles: ["+237 6 78 44 67 06", "+237 6 99 09 32 70"],
  landlines: ["+237 233 32 36 56", "+237 233 32 35 56"],
  email: "etapalacehotel@ymail.com",
  checkInTime: "14:00",
  checkOutTime: "12:00",
} as const;

export const ROOM_CATALOG: CatalogItem[] = [
  {
    id: "standard-room",
    kind: "room",
    name: "Standard Room",
    nameFr: "Chambre Standard",
    unitPriceXaf: 15000,
    maxGuests: 2,
    defaultGuests: 1,
    sizeLabel: "22 m²",
    badgeEn: "Smart Transit Value",
    badgeFr: "Idéal Transit & Affaires",
    image: "/images/classic-room.jpg",
    summaryEn:
      "Refined quiet comfort just 250m from Mile 17 Motor Park. Air-conditioned with satellite TV, hot & cold private bath, and complimentary Wi-Fi.",
    summaryFr:
      "Confort calme et soigné à seulement 250 m de Mile 17. Climatisée avec TV satellite, eau chaude/froide et Wi-Fi gratuit.",
    amenitiesEn: [
      "Air Conditioning",
      "Flat-Screen Satellite TV",
      "Hot & Cold Running Water",
      "Complimentary Wi-Fi",
    ],
    amenitiesFr: [
      "Climatisation",
      "TV Écran Plat Satellite",
      "Eau Chaude & Froide",
      "Wi-Fi Gratuit",
    ],
  },
  {
    id: "classic-room",
    kind: "room",
    name: "Classic Room",
    nameFr: "Chambre Classique",
    unitPriceXaf: 25000,
    maxGuests: 2,
    defaultGuests: 2,
    sizeLabel: "28 m²",
    badgeEn: "Guest Favorite",
    badgeFr: "Choix des Voyageurs",
    image: "/images/classic-room.jpg",
    summaryEn:
      "Upgraded spacious layout tailored for travelling professionals, featuring an in-room fridge, dedicated work desk, satellite TV, and climate control.",
    summaryFr:
      "Espace généreux conçu pour les professionnels en mission, doté d'un réfrigérateur, d'un bureau de travail, de la TV satellite et de la climatisation.",
    amenitiesEn: [
      "Upgraded Spacious Layout",
      "In-Room Refrigerator",
      "Executive Work Desk",
      "AC & Satellite TV",
    ],
    amenitiesFr: [
      "Agencement Spacieux",
      "Réfrigérateur Privatif",
      "Bureau de Travail",
      "Climatisation & TV Satellite",
    ],
  },
  {
    id: "premium-room",
    kind: "room",
    name: "Premium Room",
    nameFr: "Chambre Premium",
    unitPriceXaf: 35000,
    maxGuests: 2,
    defaultGuests: 2,
    sizeLabel: "34 m²",
    badgeEn: "Business Class",
    badgeFr: "Classe Affaires",
    image: "/images/classic-room.jpg",
    summaryEn:
      "Modern business-class accommodation with a welcoming seating corner, in-room refrigerator, crisp high-speed Wi-Fi, and tranquil garden or boulevard views.",
    summaryFr:
      "Chambre moderne classe affaires avec coin salon accueillant, réfrigérateur, Wi-Fi fluide et atmosphère reposante.",
    amenitiesEn: [
      "Private Seating Corner",
      "In-Room Refrigerator",
      "High-Speed Wi-Fi",
      "Hot & Cold Bath + AC",
    ],
    amenitiesFr: [
      "Coin Salon Privatif",
      "Réfrigérateur",
      "Wi-Fi Haut Débit",
      "Salle de Bain Eau Chaude + Clim",
    ],
  },
  {
    id: "executive-room",
    kind: "room",
    name: "Executive Room",
    nameFr: "Chambre Exécutive",
    unitPriceXaf: 45000,
    maxGuests: 3,
    defaultGuests: 2,
    sizeLabel: "42 m²",
    badgeEn: "Executive Comfort",
    badgeFr: "Confort Exécutif",
    image: "/images/executive-suite.jpg",
    summaryEn:
      "Elevated suite-inspired comfort with an integrated lounge area, refrigerator, priority room service from our restaurant, and space for up to 3 guests.",
    summaryFr:
      "Confort supérieur avec espace salon intégré, réfrigérateur, service en chambre prioritaire et capacité jusqu'à 3 hôtes.",
    amenitiesEn: [
      "Dedicated Lounge Area",
      "Priority Dining Service",
      "In-Room Fridge & Desk",
      "Up to 3 Guests",
    ],
    amenitiesFr: [
      "Espace Salon Dédié",
      "Service Restauration Prioritaire",
      "Réfrigérateur & Bureau",
      "Jusqu'à 3 Hôtes",
    ],
    featured: true,
  },
  {
    id: "presidential-suite",
    kind: "room",
    name: "Presidential Suite",
    nameFr: "Suite Présidentielle",
    unitPriceXaf: 85000,
    maxGuests: 4,
    defaultGuests: 2,
    sizeLabel: "75 m²",
    badgeEn: "Flagship Diplomatic Suite",
    badgeFr: "Suite Diplomatique Phare",
    image: "/images/executive-suite.jpg",
    summaryEn:
      "Our flagship multi-room residence for dignitaries, senior executives, delegations, and honeymoon stays—complete with private reception parlor and VIP care.",
    summaryFr:
      "Notre résidence phare multi-pièces pour dignitaires, dirigeants, délégations et séjours de noces, avec salon de réception privé et accueil VIP.",
    amenitiesEn: [
      "Multi-Room VIP Layout",
      "Private Reception Parlor",
      "VIP Concierge & Dining",
      "Up to 4 Guests",
    ],
    amenitiesFr: [
      "Suite Multi-Pièces VIP",
      "Salon de Réception Privé",
      "Conciergerie & Restauration VIP",
      "Jusqu'à 4 Hôtes",
    ],
    featured: true,
  },
];

export const CONFERENCE_CATALOG: CatalogItem[] = [
  {
    id: "boardroom-workshop",
    kind: "conference",
    name: "Executive Boardroom & Workshop Package (Up to 50 Guests)",
    nameFr: "Forfait Salle de Conseil & Atelier Exécutif (Jusqu'à 50 Invités)",
    unitPriceXaf: 120000,
    maxGuests: 50,
    defaultGuests: 35,
    sizeLabel: "Up to 50",
    badgeEn: "NGO & Executive Briefings",
    badgeFr: "ONG & Réunions Exécutives",
    image: "/images/hero-palace.jpg",
    summaryEn:
      "Air-conditioned executive setup ideal for corporate board meetings, training workshops, and academic briefings near University of Buea & Faculty of Health Sciences.",
    summaryFr:
      "Configuration exécutive climatisée idéale pour conseils d'administration, ateliers de formation et séances académiques près de l'Université de Buéa.",
    amenitiesEn: [
      "Full Air Conditioning",
      "Standby Generator Guarantee",
      "Flexible U-Shape or Classroom Seating",
      "Dedicated Secure Parking",
    ],
    amenitiesFr: [
      "Climatisation Intégrale",
      "Groupe Électrogène de Secours",
      "Disposition en U ou Salle de Classe",
      "Parking Sécurisé Dédié",
    ],
  },
  {
    id: "grand-conference-hall",
    kind: "conference",
    name: "Grand Conference & Seminar Hall (Up to 250 Guests)",
    nameFr: "Grande Salle de Conférence & Séminaire (Jusqu'à 250 Invités)",
    unitPriceXaf: 250000,
    maxGuests: 250,
    defaultGuests: 150,
    sizeLabel: "Up to 250",
    badgeEn: "Most Booked Corporate Hall",
    badgeFr: "Salle Corporate la Plus Demandée",
    image: "/images/hero-palace.jpg",
    summaryEn:
      "Our signature 250-seat air-conditioned multipurpose hall built for regional summits, institutional seminars, NGO forums, and multi-day conferences.",
    summaryFr:
      "Notre salle polyvalente climatisée de 250 places conçue pour sommets régionaux, séminaires institutionnels, forums ONG et conférences.",
    amenitiesEn: [
      "250-Seat Full AC Hall",
      "Uninterrupted Standby Power",
      "Bilingual Event Coordination",
      "Extensive Compound Parking",
    ],
    amenitiesFr: [
      "Salle 250 Places Climatisée",
      "Alimentation de Secours Continue",
      "Coordination Bilingue EN/FR",
      "Vaste Parking Sécurisé",
    ],
    featured: true,
  },
  {
    id: "royal-wedding-banquet",
    kind: "conference",
    name: "Royal Wedding & Banquet Hall Package (250+ Guests)",
    nameFr: "Forfait Mariage Royal & Banquet (250+ Invités)",
    unitPriceXaf: 350000,
    maxGuests: 300,
    defaultGuests: 250,
    sizeLabel: "250+ Guests",
    badgeEn: "Signature Celebrations",
    badgeFr: "Célébrations d'Exception",
    image: "/images/hero-palace.jpg",
    summaryEn:
      "Complete palace banquet experience for grand Buea weddings, gala dinners, and milestone celebrations—including catering coordination and VIP bridal suite discount.",
    summaryFr:
      "Expérience banquet complète pour grands mariages à Buéa, dîners de gala et réceptions, incluant coordination traiteur et remise Suite Présidentielle.",
    amenitiesEn: [
      "Full 250+ Banquet Hall Access",
      "On-Site Catering Coordination",
      "VIP Bridal Suite Preferential Rate",
      "Standby Power & Guarded Parking",
    ],
    amenitiesFr: [
      "Accès Complet Salle Banquet 250+",
      "Coordination Traiteur sur Place",
      "Tarif Privilège Suite Nuptiale VIP",
      "Groupe Électrogène & Parking Gardé",
    ],
    featured: true,
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...ROOM_CATALOG,
  ...CONFERENCE_CATALOG,
];

export function findCatalogItem(
  kind: BookingKind,
  selectionName: string
): CatalogItem | undefined {
  const normalized = selectionName.trim().toLowerCase();
  return ALL_CATALOG_ITEMS.find(
    (item) =>
      item.kind === kind &&
      (item.name.toLowerCase() === normalized ||
        item.nameFr.toLowerCase() === normalized)
  );
}

export function formatXaf(amount: number, lang: Language = "en"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} XAF`;
}

export function generateBookingCode(): string {
  const year = 2026;
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `EPH-${year}-${randomNum}`;
}

export function buildWhatsAppConfirmationUrl(params: {
  bookingCode: string;
  bookingKind: BookingKind;
  guestName: string;
  organization?: string | null;
  selectionName: string;
  checkIn: string;
  checkOut?: string | null;
  nightsOrDays: number;
  guests: number;
  totalXaf: number;
  lang: Language;
}): string {
  const isFr = params.lang === "fr";
  const unitLabel =
    params.bookingKind === "room"
      ? isFr
        ? "nuit(s)"
        : "night(s)"
      : isFr
        ? "jour(s)"
        : "day(s)";

  const lines = isFr
    ? [
        `Bonjour Eta Palace Hotel (EPH) Buea,`,
        `Je souhaite confirmer ma réservation :`,
        `• Code Folio : ${params.bookingCode}`,
        `• Type : ${params.bookingKind === "room" ? "Séjour Chambre" : "Salle de Conférence / Événement"}`,
        `• Choix : ${params.selectionName}`,
        `• Nom : ${params.guestName}`,
        ...(params.organization
          ? [`• Organisation : ${params.organization}`]
          : []),
        `• Arrivée / Date : ${params.checkIn}${params.checkOut ? ` → ${params.checkOut}` : ""}`,
        `• Durée : ${params.nightsOrDays} ${unitLabel} | Invités : ${params.guests}`,
        `• Total Estimé : ${formatXaf(params.totalXaf, "fr")}`,
      ]
    : [
        `Hello Eta Palace Hotel (EPH) Buea,`,
        `I would like to confirm my reservation:`,
        `• Folio Code: ${params.bookingCode}`,
        `• Type: ${params.bookingKind === "room" ? "Hotel Room Stay" : "Conference / Event Hall"}`,
        `• Selection: ${params.selectionName}`,
        `• Guest: ${params.guestName}`,
        ...(params.organization
          ? [`• Organization: ${params.organization}`]
          : []),
        `• Check-In / Date: ${params.checkIn}${params.checkOut ? ` → ${params.checkOut}` : ""}`,
        `• Duration: ${params.nightsOrDays} ${unitLabel} | Guests: ${params.guests}`,
        `• Estimated Total: ${formatXaf(params.totalXaf, "en")}`,
      ];

  return `${HOTEL_PROFILE.whatsappHref}?text=${encodeURIComponent(lines.join("\n"))}`;
}
