export const BUSINESS_SLUG = "gracias-auto";
export const BUSINESS_NAME = "Gracia's Auto";
export const BUSINESS_ADDRESS =
  "Avenue de l'Indépendance, Bonapriso, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 78 03 92 41";
export const BUSINESS_WHATSAPP_NUMBER = "237678039241";
export const SAMPLE_BOOKING_CODE = "GRA-2026-4501";
export const CHAUFFEUR_DAILY_SURCHARGE_XAF = 25000;

export type FleetCategoryId = "suv" | "berlines" | "aeroport" | "evenements";

export interface FleetCategory {
  id: FleetCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export interface FleetVehicle {
  id: string;
  category: FleetCategoryId;
  name: string;
  subtitle: string;
  dailyRateXaf: number;
  rateUnitLabel: string;
  transmission: string;
  seats: number;
  fuel: string;
  chauffeurIncluded: boolean;
  allowSelfDrive: boolean;
  badge?: string;
  highlights: string[];
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "suv",
    label: "SUV & 4x4 Prestige",
    shortLabel: "SUV & 4x4",
    subtitle:
      "Prado TXL, Land Cruiser V8 & Range Rover — confort absolu en ville comme sur les axes interurbains.",
  },
  {
    id: "berlines",
    label: "Berlines Executive & Affaires",
    shortLabel: "Berlines",
    subtitle:
      "Discrétion, raffinement et ponctualité pour vos conseils d'administration entre Bonapriso, Bonanjo et Akwa.",
  },
  {
    id: "aeroport",
    label: "Transferts Aéroport DLA & Chauffeur VIP",
    shortLabel: "Aéroport DLA",
    subtitle:
      "Accueil personnalisé dès la sortie du terminal de Douala International (DLA) avec chauffeur bilingue dédié.",
  },
  {
    id: "evenements",
    label: "Mariages & Flottes Entreprises",
    shortLabel: "Mariages & Flottes",
    subtitle:
      "Cortèges nuptiaux d'exception, délégations officielles et contrats de location longue durée (LLD).",
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: "prado-txl-2024",
    category: "suv",
    name: "Toyota Land Cruiser Prado TXL",
    subtitle: "4x4 Executive · Cuir intégral · Climatisation tri-zone",
    dailyRateXaf: 95000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 7,
    fuel: "Diesel",
    chauffeurIncluded: false,
    allowSelfDrive: true,
    badge: "Le plus demandé",
    highlights: [
      "Idéal missions affaires Douala, Kribi & Yaoundé",
      "Intérieur cuir beige & vitres teintées confidentialité",
      "Disponible avec ou sans chauffeur VIP",
    ],
  },
  {
    id: "land-cruiser-v8",
    category: "suv",
    name: "Toyota Land Cruiser V8 Executive",
    subtitle: "V8 Prestige · Protocole & Hauts Dirigeants",
    dailyRateXaf: 165000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 7,
    fuel: "Diesel V8",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Protocole VIP",
    highlights: [
      "Chauffeur protocolaire en costume inclus",
      "Suspension hydraulique confort grand tourisme",
      "Eau minérale fraîche & Wi-Fi à bord",
    ],
  },
  {
    id: "range-rover-vogue",
    category: "suv",
    name: "Range Rover Vogue Autobiography",
    subtitle: "Luxe Britannique · Salon arrière exécutif",
    dailyRateXaf: 220000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 5,
    fuel: "Essence / Hybride",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Signature",
    highlights: [
      "Chauffeur privé dédié 24h/24 sur demande",
      "Finition cuir Windsor & audio Meridian",
      "Parfait pour dirigeants, diplomates & galas",
    ],
  },
  {
    id: "toyota-fortuner-4x4",
    category: "suv",
    name: "Toyota Fortuner 4x4 Business",
    subtitle: "Robuste & Élégant · Polyvalence urbaine et chantiers",
    dailyRateXaf: 75000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 7,
    fuel: "Diesel",
    chauffeurIncluded: false,
    allowSelfDrive: true,
    highlights: [
      "Excellente garde au sol pour tout le Littoral",
      "Entretien certifié & assurance tous risques",
      "Option chauffeur disponible (+25 000 FCFA/j)",
    ],
  },
  {
    id: "mercedes-classe-e",
    category: "berlines",
    name: "Mercedes-Benz Classe E 300 AMG",
    subtitle: "Berline d'Affaires · Élégance Bonapriso & Bonanjo",
    dailyRateXaf: 120000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 5,
    fuel: "Essence",
    chauffeurIncluded: false,
    allowSelfDrive: true,
    badge: "Affaires",
    highlights: [
      "Habitacle insonorisé pour appels confidentiels",
      "Éclairage d'ambiance & finition aluminium brossé",
      "Disponible avec chauffeur bilingue sur option",
    ],
  },
  {
    id: "mercedes-classe-s",
    category: "berlines",
    name: "Mercedes-Benz Classe S Limousine",
    subtitle: "Fleuron Exécutif · Sièges arrière inclinables",
    dailyRateXaf: 240000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 4,
    fuel: "Hybride / Essence",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Haute Direction",
    highlights: [
      "Chauffeur VIP en tenue de ville inclus",
      "Rideaux électriques & pack confort arrière",
      "Transferts hôtels 5★ & réceptions officielles",
    ],
  },
  {
    id: "toyota-camry-executive",
    category: "berlines",
    name: "Toyota Camry Executive Hybrid",
    subtitle: "Berline Confort · Fiabilité & sobriété",
    dailyRateXaf: 65000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 5,
    fuel: "Hybride",
    chauffeurIncluded: false,
    allowSelfDrive: true,
    highlights: [
      "Tarif optimisé pour séjours professionnels",
      "Climatisation performante & grand coffre",
      "Prise en charge rapide Avenue de l'Indépendance",
    ],
  },
  {
    id: "transfert-aeroport-dla",
    category: "aeroport",
    name: "Transfert VIP Aéroport DLA ↔ Douala",
    subtitle: "Accueil pancarte nominative · Bonapriso, Akwa, Bonanjo",
    dailyRateXaf: 45000,
    rateUnitLabel: "/ trajet",
    transmission: "Automatique",
    seats: 4,
    fuel: "Berline ou SUV",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Accueil 24/7",
    highlights: [
      "Suivi en temps réel de votre vol Air France, Brussels, Turkish...",
      "Prise en charge bagages & attente gratuite en cas de retard",
      "Dépose directe résidence ou hôtel à Douala",
    ],
  },
  {
    id: "mise-a-disposition-vip",
    category: "aeroport",
    name: "Mise à Disposition Chauffeur VIP (Journée)",
    subtitle: "Prado TXL ou Classe E + Chauffeur bilingue (10h)",
    dailyRateXaf: 135000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 5,
    fuel: "Diesel / Essence",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Sur-mesure",
    highlights: [
      "Itinéraire flexible entre rendez-vous d'affaires",
      "Chauffeur discret formé au protocole exécutif",
      "Facturation société avec justificatif détaillé",
    ],
  },
  {
    id: "navette-interville-vip",
    category: "aeroport",
    name: "Navette Exécutive Douala ↔ Yaoundé / Kribi",
    subtitle: "Land Cruiser Prado ou V8 avec chauffeur expérimenté",
    dailyRateXaf: 150000,
    rateUnitLabel: "/ jour",
    transmission: "Automatique",
    seats: 5,
    fuel: "Diesel",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    highlights: [
      "Conduite sereine et sécurisée sur la Nationale N°3",
      "Véhicule contrôlé avant chaque départ longue distance",
      "Rafraîchissements et chargeurs USB-C à bord",
    ],
  },
  {
    id: "cortege-mariage-prestige",
    category: "evenements",
    name: "Cortège Mariage Prestige (3 Véhicules)",
    subtitle: "1 Berline Luxe mariés + 2 SUV Prado avec chauffeurs",
    dailyRateXaf: 380000,
    rateUnitLabel: "/ forfait jour",
    transmission: "Automatique",
    seats: 15,
    fuel: "Pack Complet",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "Cérémonie",
    highlights: [
      "3 chauffeurs en costume sombre coordonnés",
      "Préparation esthétique & coordination avec votre wedding planner",
      "Disponibilité mairie, église, séance photo & réception",
    ],
  },
  {
    id: "flotte-entreprise-lld",
    category: "evenements",
    name: "Flotte Entreprise & Délégations (Pack Jour)",
    subtitle: "Mise à disposition multi-véhicules pour sociétés & ONG",
    dailyRateXaf: 260000,
    rateUnitLabel: "/ pack 2 SUV",
    transmission: "Automatique",
    seats: 12,
    fuel: "Diesel",
    chauffeurIncluded: true,
    allowSelfDrive: false,
    badge: "B2B / ONG",
    highlights: [
      "Contrat mensuel LLD ou missions ponctuelles à Douala",
      "Véhicule de remplacement garanti sous 2 heures",
      "Interlocuteur dédié à notre agence de Bonapriso",
    ],
  },
];

export const PICKUP_LOCATIONS = [
  "Agence Gracia's Auto — Avenue de l'Indépendance, Bonapriso",
  "Aéroport International de Douala (DLA) — Terminal Arrivées",
  "Hôtel / Résidence — Bonapriso, Akwa ou Bonanjo",
  "Autre adresse à Douala (préciser en notes)",
] as const;

export function getVehicleById(id: string): FleetVehicle | undefined {
  return FLEET_VEHICLES.find((v) => v.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} FCFA`;
}

export function computeRentalDays(pickupDate: string, returnDate: string): number {
  const start = new Date(`${pickupDate}T00:00:00Z`);
  const end = new Date(`${returnDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

export function calculateBookingTotal(
  vehicle: FleetVehicle,
  days: number,
  driverOption: "avec_chauffeur" | "sans_chauffeur"
): {
  days: number;
  baseTotalXaf: number;
  chauffeurTotalXaf: number;
  totalXaf: number;
  effectiveDriverOption: "avec_chauffeur" | "sans_chauffeur";
} {
  const safeDays = Math.max(1, Math.min(90, days));
  const effectiveDriverOption =
    vehicle.chauffeurIncluded || !vehicle.allowSelfDrive
      ? "avec_chauffeur"
      : driverOption;

  const baseTotalXaf = vehicle.dailyRateXaf * safeDays;
  const chauffeurTotalXaf =
    !vehicle.chauffeurIncluded && effectiveDriverOption === "avec_chauffeur"
      ? CHAUFFEUR_DAILY_SURCHARGE_XAF * safeDays
      : 0;

  return {
    days: safeDays,
    baseTotalXaf,
    chauffeurTotalXaf,
    totalXaf: baseTotalXaf + chauffeurTotalXaf,
    effectiveDriverOption,
  };
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `GRA-2026-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
