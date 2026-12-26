export const BUSINESS_SLUG = "boon-med-spa";
export const BUSINESS_NAME = "BOON Med Spa";
export const BUSINESS_LOCATION = "Rue Tokoto, Bonapriso, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 97 80 76 54";
export const BUSINESS_WHATSAPP_NUMBER = "237697807654";
export const SAMPLE_BOOKING_CODE = "BMS-2026-3901";

export type TreatmentCategoryId =
  | "visage"
  | "spa"
  | "corps"
  | "vip";

export interface TreatmentCategory {
  id: TreatmentCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface TreatmentItem {
  id: string;
  category: TreatmentCategoryId;
  name: string;
  duration: string;
  priceXaf: number;
  tag?: string;
  description: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "visage",
    label: "Soins Visage Médicaux & HydraFacial",
    shortLabel: "Visage & HydraFacial",
    subtitle:
      "Protocoles dermo-esthétiques de précision, resurfaçage doux et éclat cellulaire adaptés aux peaux exigeantes.",
    image: "/images/facial.jpg",
    imageAlt: "Soin visage médical HydraFacial chez BOON Med Spa Bonapriso",
  },
  {
    id: "spa",
    label: "Rituels Spa & Massages",
    shortLabel: "Spa & Massages",
    subtitle:
      "Parenthèses sensorielles holistiques dans nos cabines feutrées de la Rue Tokoto pour dénouer les tensions.",
    image: "/images/lounge.jpg",
    imageAlt: "Salon de détente et rituels spa chez BOON Med Spa Douala",
  },
  {
    id: "corps",
    label: "Esthétique Corporelle & Minceur",
    shortLabel: "Corps & Minceur",
    subtitle:
      "Technologies non invasives de remodelage, drainage lymphatique brésilien et raffermissement tissulaire.",
    image: "/images/hero.jpg",
    imageAlt: "Espace esthétique corporelle BOON Med Spa Bonapriso",
  },
  {
    id: "vip",
    label: "Cures VIP & Coffrets Cadeaux",
    shortLabel: "Cures VIP & Coffrets",
    subtitle:
      "Programmes sur-mesure, préparation mariée et coffrets signature présentés dans notre écrin alabastre.",
    image: "/images/lounge.jpg",
    imageAlt: "Lounge privé VIP BOON Med Spa Douala",
  },
];

export const TREATMENTS: TreatmentItem[] = [
  // Soins Visage Médicaux & HydraFacial
  {
    id: "hydrafacial-signature",
    category: "visage",
    name: "HydraFacial Signature Éclat",
    duration: "60 min",
    priceXaf: 65000,
    tag: "Best-Seller",
    description:
      "Nettoyage profond par hydro-dermabrasion, peeling doux aux acides de fruits, extraction indolore et infusion d'antioxydants et d'acide hyaluronique.",
  },
  {
    id: "hydrafacial-platinum",
    category: "visage",
    name: "HydraFacial Platinum & Luminothérapie LED",
    duration: "75 min",
    priceXaf: 95000,
    tag: "Signature BOON",
    description:
      "Protocole complet incluant drainage lymphatique facial, booster correcteur sur-mesure et séance LED médicale régénérante.",
  },
  {
    id: "peeling-dermo-eclat",
    category: "visage",
    name: "Peeling Dermo-Correcteur Anti-Taches",
    duration: "45 min",
    priceXaf: 55000,
    description:
      "Soin médical formulé pour les phototypes riches en mélanine : unifie le teint, affine le grain de peau et atténue l'hyperpigmentation.",
  },
  {
    id: "microneedling-collagene",
    category: "visage",
    name: "Microneedling Médical & Sérum Peptides",
    duration: "60 min",
    priceXaf: 85000,
    description:
      "Induction naturelle de collagène pour lisser les cicatrices d'acné, resserrer les pores et redensifier l'ovale du visage.",
  },
  {
    id: "diagnostic-peau-visia",
    category: "visage",
    name: "Consultation & Diagnostic Cutané Personnalisé",
    duration: "30 min",
    priceXaf: 20000,
    tag: "Déduit du soin",
    description:
      "Bilan dermatologique complet avec notre praticienne esthétique et ordonnance beauté sur-mesure (montant déduit si suivi d'un protocole).",
  },

  // Rituels Spa & Massages
  {
    id: "massage-signature-boon",
    category: "spa",
    name: "Massage Signature BOON aux Huiles Tièdes",
    duration: "75 min",
    priceXaf: 45000,
    tag: "Coup de cœur",
    description:
      "Enchaînement fluide de manœuvres profondes et enveloppantes à l'huile d'eucalyptus doux et néroli pour un lâcher-prise absolu.",
  },
  {
    id: "rituel-hammam-bonapriso",
    category: "spa",
    name: "Rituel Vapeur, Gommage Soie & Enveloppement",
    duration: "90 min",
    priceXaf: 60000,
    description:
      "Bain de vapeur aromatique, exfoliation au sucre fin et beurre de karité pur, suivi d'un modelage hydratant relaxant.",
  },
  {
    id: "massage-deep-tissue",
    category: "spa",
    name: "Massage Deep Tissue & Pierres Chaudes",
    duration: "60 min",
    priceXaf: 50000,
    description:
      "Travail ciblé des tensions cervicales et dorsales combiné à la chaleur apaisante des pierres de basalte.",
  },
  {
    id: "rituel-duo-serenite",
    category: "spa",
    name: "Parenthèse Sérénité en Suite Duo",
    duration: "90 min",
    priceXaf: 110000,
    tag: "Pour 2",
    description:
      "Deux massages signature simultanés en cabine privée, coupe de pétillant sans alcool et mignardises dans notre lounge.",
  },

  // Esthétique Corporelle & Minceur
  {
    id: "drainage-lymphatique-bresilien",
    category: "corps",
    name: "Drainage Lymphatique Méthode Brésilienne",
    duration: "60 min",
    priceXaf: 55000,
    tag: "Très demandé",
    description:
      "Manœuvres rythmiques précises pour détoxifier l'organisme, réduire la rétention d'eau et affiner instantanément la silhouette.",
  },
  {
    id: "radiofrequence-fermete",
    category: "corps",
    name: "Radiofréquence Sculptante & Fermeté",
    duration: "50 min",
    priceXaf: 70000,
    description:
      "Remodelage thermique doux ciblant le ventre, les bras ou les cuisses pour raffermir la peau et lisser l'aspect capitonné.",
  },
  {
    id: "epilation-laser-zone",
    category: "corps",
    name: "Épilation Laser Diode (1 Zone au Choix)",
    duration: "35 min",
    priceXaf: 45000,
    description:
      "Technologie laser haute sécurité calibrée pour toutes les carnations, avec système de refroidissement cutané intégré.",
  },
  {
    id: "soin-dos-purifiant",
    category: "corps",
    name: "Soin du Dos Purifiant & Éclat Velours",
    duration: "50 min",
    priceXaf: 40000,
    description:
      "Nettoyage en profondeur, vapeur douce, gommage enzymatique et masque apaisant à l'argile blanche pour un dos net et lumineux.",
  },

  // Cures VIP & Coffrets Cadeaux
  {
    id: "cure-eclat-4-seances",
    category: "vip",
    name: "Cure Éclat 4 Séances (HydraFacial + LED)",
    duration: "4 rendez-vous",
    priceXaf: 240000,
    tag: "Privilège -15%",
    description:
      "Protocole trimestriel complet de renouvellement cellulaire avec suivi photographique et trousse de soin post-acte offerte.",
  },
  {
    id: "forfait-mariee-bonapriso",
    category: "vip",
    name: "Écrin Mariée Bonapriso (Visage & Corps)",
    duration: "Demi-journée",
    priceXaf: 185000,
    tag: "Édition Mariage",
    description:
      "HydraFacial Platinum, gommage corps soyeux, massage relaxant 60 min, mise en beauté mains & pieds et pause gourmande VIP.",
  },
  {
    id: "coffret-cadeau-signature",
    category: "vip",
    name: "Coffret Cadeau BOON Liberté",
    duration: "Valable 6 mois",
    priceXaf: 100000,
    description:
      "Invitation personnalisée sous enveloppe cachetée permettant de choisir librement parmi nos soins visage, massages ou technologies.",
  },
];

export const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "12:30",
  "14:00",
  "15:30",
  "17:00",
  "18:30",
];

export function getTreatmentById(id: string): TreatmentItem | undefined {
  return TREATMENTS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateBookingCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `BMS-2026-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
