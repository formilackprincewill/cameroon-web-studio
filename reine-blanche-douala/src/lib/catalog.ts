export type RecordKind = "appointment" | "academy" | "order";
export type Locale = "fr" | "en";

export interface CatalogService {
  id: string;
  recordKind: RecordKind;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  priceXaf: number;
  startingFromXaf?: number;
  priceLabelFr: string;
  priceLabelEn: string;
  durationFr: string;
  durationEn: string;
  badgeFr?: string;
  badgeEn?: string;
  featured?: boolean;
}

export const WHATSAPP_NUMBER_DISPLAY = "+237 6 99 60 59 29";
export const WHATSAPP_NUMBER_E164 = "237699605929";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_E164}`;
export const DEMO_TRACKING_REF = "RBO-2026-2701";

export const CATALOG_SERVICES: CatalogService[] = [
  {
    id: "soin-visage-eclat",
    recordKind: "appointment",
    titleFr: "Soin Visage Éclat & Nettoyage",
    titleEn: "Radiance Facial & Deep Cleansing",
    subtitleFr: "Forfait complet · Dès 3 000 XAF en soin express",
    subtitleEn: "Standard package · Express care from 3,000 XAF",
    descriptionFr:
      "Diagnostic cutané personnalisé, nettoyage en profondeur, vapeur douce, extraction délicate, masque hydratant éclat et modelage du visage.",
    descriptionEn:
      "Tailored skin analysis, deep pore cleansing, gentle herbal steam, hydrating radiance mask, and sculpted facial massage.",
    priceXaf: 10000,
    startingFromXaf: 3000,
    priceLabelFr: "10 000 XAF (dès 3 000 XAF)",
    priceLabelEn: "10,000 XAF (from 3,000 XAF)",
    durationFr: "60 min",
    durationEn: "60 min",
    badgeFr: "Best-seller",
    badgeEn: "Best-seller",
    featured: true,
  },
  {
    id: "hammam-gommage-douceur",
    recordKind: "appointment",
    titleFr: "Hammam & Gommage Corps Douceur",
    titleEn: "Hammam Steam & Silky Body Scrub",
    subtitleFr: "Rituel complet · Accès dès 5 000 XAF",
    subtitleEn: "Full ritual · Access from 5,000 XAF",
    descriptionFr:
      "Bain de vapeur aromatique, savon noir purifiant, gommage corps intégral au gant kessa et voile nourrissant satiné.",
    descriptionEn:
      "Aromatic steam bath, purifying black soap, full-body exfoliation, and velvety botanical moisturizing finish.",
    priceXaf: 15000,
    startingFromXaf: 5000,
    priceLabelFr: "15 000 XAF (dès 5 000 XAF)",
    priceLabelEn: "15,000 XAF (from 5,000 XAF)",
    durationFr: "75 min",
    durationEn: "75 min",
  },
  {
    id: "rituel-hammam-massage-complet",
    recordKind: "appointment",
    titleFr: "Rituel Hammam, Gommage & Massage Relaxant Complet",
    titleEn: "Signature Hammam, Scrub & Full Relaxing Massage",
    subtitleFr: "Parenthèse signature Reine Blanche",
    subtitleEn: "Reine Blanche signature sanctuary ritual",
    descriptionFr:
      "L'expérience spa intégrale : hammam vapeur, gommage velours et massage relaxant complet aux huiles chaudes précieuses pour dénouer toutes les tensions.",
    descriptionEn:
      "Our complete sanctuary journey: aromatic hammam, velvety exfoliation, and full-body warm aromatic oil massage for deep release.",
    priceXaf: 25000,
    priceLabelFr: "25 000 XAF",
    priceLabelEn: "25,000 XAF",
    durationFr: "120 min",
    durationEn: "120 min",
    badgeFr: "Signature Spa",
    badgeEn: "Spa Signature",
    featured: true,
  },
  {
    id: "maquillage-pro-evenement",
    recordKind: "appointment",
    titleFr: "Maquillage Professionnel Événement",
    titleEn: "Editorial & Event Makeup Artistry",
    subtitleFr: "Mise en beauté complète · Express dès 3 000 XAF",
    subtitleEn: "Full glam artistry · Express from 3,000 XAF",
    descriptionFr:
      "Teint lumineux longue tenue, travail précis du regard et finitions haute définition pour mariages, galas, shootings et cérémonies à Douala.",
    descriptionEn:
      "Long-wear luminous complexion, tailored eye artistry, and high-definition finish for weddings, galas, shoots, and celebrations.",
    priceXaf: 15000,
    startingFromXaf: 3000,
    priceLabelFr: "15 000 XAF (express dès 3 000 XAF)",
    priceLabelEn: "15,000 XAF (express from 3,000 XAF)",
    durationFr: "60 min",
    durationEn: "60 min",
  },
  {
    id: "manucure-pedicure-cils",
    recordKind: "appointment",
    titleFr: "Manucure, Pédicure & Extensions de Cils",
    titleEn: "Manicure, Pedicure & Lash Extensions",
    subtitleFr: "Beauté mains, pieds & regard",
    subtitleEn: "Hands, feet & bespoke lash styling",
    descriptionFr:
      "Soin complet des ongles, pose vernis semi-permanent ou gel soigné et pose d'extensions de cils sur mesure pour un regard intensément naturel.",
    descriptionEn:
      "Complete nail grooming, long-wear polish or gel finish, and customized lash extensions for effortless elegance.",
    priceXaf: 18000,
    priceLabelFr: "18 000 XAF",
    priceLabelEn: "18,000 XAF",
    durationFr: "90 min",
    durationEn: "90 min",
  },
  {
    id: "microblading-coiffure-mixte",
    recordKind: "appointment",
    titleFr: "Microblading Sourcils & Coiffure Mixte",
    titleEn: "Eyebrow Microblading & Unisex Hair Styling",
    subtitleFr: "Restructuration sourcils & salon mixte",
    subtitleEn: "Brow architecture & unisex hair atelier",
    descriptionFr:
      "Restructuration poil à poil ultra-précise de la ligne des sourcils et coiffure mixte élégante (adultes et enfants bienvenus).",
    descriptionEn:
      "Precision hair-stroke eyebrow sculpting paired with refined unisex hair care & styling (adults and children welcome).",
    priceXaf: 35000,
    priceLabelFr: "35 000 XAF",
    priceLabelEn: "35,000 XAF",
    durationFr: "120 min",
    durationEn: "120 min",
    badgeFr: "Haute Précision",
    badgeEn: "Precision Atelier",
  },
  {
    id: "formation-certifiante-esthetique",
    recordKind: "academy",
    titleFr: "Formation Certifiante Esthétique, Spa & Maquillage",
    titleEn: "Certified Aesthetics, Spa & Makeup Academy",
    subtitleFr: "Frais d'inscription · Pratique en institut réel",
    subtitleEn: "Enrollment fee · Hands-on institute practice",
    descriptionFr:
      "Cursus professionnel encadré à Akwa : protocoles soins visage & corps, techniques spa/hammam, maquillage pro, hygiène cabine et attestation de fin de formation.",
    descriptionEn:
      "Mentored professional curriculum in Akwa covering facial & body protocols, spa/hammam rituals, pro makeup artistry, salon hygiene, and completion certificate.",
    priceXaf: 50000,
    priceLabelFr: "50 000 XAF (Inscription)",
    priceLabelEn: "50,000 XAF (Enrollment)",
    durationFr: "Session Certifiante",
    durationEn: "Certified Track",
    badgeFr: "Académie Reine Blanche",
    badgeEn: "Reine Blanche Academy",
    featured: true,
  },
  {
    id: "coffret-cosmetiques-eclat",
    recordKind: "order",
    titleFr: "Coffret Cosmétiques Éclat Reine Blanche (Livraison Douala)",
    titleEn: "Reine Blanche Radiance Cosmetics Box (Douala Delivery)",
    subtitleFr: "Boutique Akwa · Retrait ou livraison rapide Douala",
    subtitleEn: "Akwa Boutique · Pickup or express Douala delivery",
    descriptionFr:
      "Sélection experte de soins éclat visage et corps formulés pour sublimer et hydrater votre peau au quotidien. Retrait à Akwa ou livraison partout à Douala.",
    descriptionEn:
      "Curated facial and body glow essentials selected by our aestheticians for daily hydration and radiance. Akwa boutique pickup or Douala delivery.",
    priceXaf: 20000,
    priceLabelFr: "20 000 XAF",
    priceLabelEn: "20,000 XAF",
    durationFr: "Livraison 24h Douala",
    durationEn: "24h Douala Delivery",
    badgeFr: "Cosmétiques & Livraison",
    badgeEn: "Cosmetics & Delivery",
    featured: true,
  },
];

export function getServiceById(id: string): CatalogService | undefined {
  return CATALOG_SERVICES.find((s) => s.id === id);
}

export function formatXaf(amount: number, locale: Locale = "fr"): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} XAF`;
}

export function generateRefCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RBO-2026-${num}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
