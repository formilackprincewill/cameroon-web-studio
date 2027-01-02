export const BUSINESS_SLUG = "sos-vision-douala";
export const BUSINESS_NAME = "SOS Vision — Centre Optique & Médical";
export const BUSINESS_SHORT_NAME = "SOS Vision";
export const BUSINESS_ADDRESS =
  "Carrefour du Marché Bonamoussadi, Douala, Cameroun";
export const BUSINESS_HOURS =
  "Lun–Sam 08h00–18h30 | Conseils & Ajustages Express";
export const WHATSAPP_NUMBER = "237695951816";
export const DEMO_LOOKUP_CODE = "SVB-2027-8101";
export const DEMO_ADMIN_PIN = "2370";

export const BUSINESS_PHONES = [
  { label: "Ligne Principale & WhatsApp", display: "+237 6 95 95 18 16", tel: "+237695951816" },
  { label: "Accueil & Rendez-vous", display: "+237 6 99 86 02 02", tel: "+237699860202" },
  { label: "Atelier & Prise en Charge", display: "+237 6 99 86 04 63", tel: "+237699860463" },
] as const;

export type ServiceCategory =
  | "all"
  | "examens"
  | "packs"
  | "verres"
  | "solaires_lentilles";

export interface OpticalService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "all">;
  categoryLabel: string;
  priceXaf: number;
  duration: string;
  badge?: string;
  description: string;
  includes: string[];
  defaultVisitType:
    | "examen_vue"
    | "essayage_montures"
    | "examen_et_essayage"
    | "adaptation_lentilles"
    | "atelier_ajustage";
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "Toutes les prestations" },
  { id: "examens", label: "Examens & Bilans" },
  { id: "packs", label: "Packs Monture + Verres" },
  { id: "verres", label: "Verres Techniques" },
  { id: "solaires_lentilles", label: "Solaires & Lentilles" },
];

export const OPTICAL_SERVICES: OpticalService[] = [
  {
    id: "examen-complet-anti-reflet",
    name: "Examen Optique Complet + Pack Anti-Reflet",
    category: "packs",
    categoryLabel: "Pack Complet",
    priceXaf: 40000,
    duration: "45 min",
    badge: "Le plus demandé",
    description:
      "Bilan complet de réfraction, conseil visagisme en boutique et équipement de verres traités anti-reflet haute clarté.",
    includes: [
      "Examen de vue & mesure d'acuité",
      "Monture sélectionnée & ajustage",
      "Verres unifocaux traités anti-reflet",
    ],
    defaultVisitType: "examen_et_essayage",
  },
  {
    id: "bilan-visuel-refraction",
    name: "Bilan Visuel & Réfraction",
    category: "examens",
    categoryLabel: "Examen Clinique",
    priceXaf: 12000,
    duration: "30 min",
    badge: "Précision Médicale",
    description:
      "Contrôle approfondi de la vision de loin et de près, dépistage de la fatigue visuelle et renouvellement d'ordonnance optique.",
    includes: [
      "Autoréfractométrie & test subjectif",
      "Évaluation confort binoculaire",
      "Compte-rendu visuel personnalisé",
    ],
    defaultVisitType: "examen_vue",
  },
  {
    id: "pack-etudiant-lumiere-bleue",
    name: "Pack Étudiant Monture + Verres Anti-Lumière Bleue",
    category: "packs",
    categoryLabel: "Pack Écrans",
    priceXaf: 32000,
    duration: "40 min",
    badge: "Spécial Écrans",
    description:
      "Solution légère et résistante conçue pour les étudiants et professionnels travaillant longtemps sur ordinateur ou smartphone.",
    includes: [
      "Monture tendance garantie",
      "Verres filtrants anti-lumière bleue",
      "Étui rigide & spray nettoyant offerts",
    ],
    defaultVisitType: "examen_et_essayage",
  },
  {
    id: "verres-progressifs-sur-mesure",
    name: "Verres Progressifs Sur Mesure",
    category: "verres",
    categoryLabel: "Verres Haute Précision",
    priceXaf: 85000,
    duration: "45 min",
    badge: "Confort 3 Distances",
    description:
      "Transition fluide entre vision de loin, intermédiaire et lecture avec centrage numérique millimétré et garantie d'adaptation.",
    includes: [
      "Prise de mesures pupillaires digitale",
      "Verres progressifs champs larges",
      "Suivi & garantie d'adaptation 30 jours",
    ],
    defaultVisitType: "examen_et_essayage",
  },
  {
    id: "verres-photochromiques-soleil",
    name: "Verres Photochromiques Soleil/Intérieur",
    category: "verres",
    categoryLabel: "Verres Intelligents",
    priceXaf: 55000,
    duration: "35 min",
    description:
      "Verres clairs à l'intérieur qui se teintent automatiquement au soleil camerounais avec protection UV400 intégrale.",
    includes: [
      "Teinte adaptative rapide UV400",
      "Traitement durci anti-rayures",
      "Montage atelier express Bonamoussadi",
    ],
    defaultVisitType: "essayage_montures",
  },
  {
    id: "solaires-polarisees-uv400",
    name: "Solaires Polarisées UV400",
    category: "solaires_lentilles",
    categoryLabel: "Protection Solaire",
    priceXaf: 28000,
    duration: "25 min",
    description:
      "Lunettes solaires haute définition éliminant l'éblouissement sur la route et protégeant durablement la rétine.",
    includes: [
      "Filtres polarisés certifiés UV400",
      "Essayage guidé selon morphologie",
      "Ajustage gratuit en atelier",
    ],
    defaultVisitType: "essayage_montures",
  },
  {
    id: "adaptation-lentilles-contact",
    name: "Adaptation Lentilles de Contact",
    category: "solaires_lentilles",
    categoryLabel: "Contactologie",
    priceXaf: 25000,
    duration: "40 min",
    description:
      "Séance complète d'essai, apprentissage de la pose et de l'entretien pour lentilles souples journalières ou mensuelles.",
    includes: [
      "Mesure de courbure cornéenne",
      "Paire d'essai + solution multifonction",
      "Formation hygiène & manipulation",
    ],
    defaultVisitType: "adaptation_lentilles",
  },
];

export const INSURANCE_PARTNERS = [
  "AXA Assurances",
  "Activa Assurances",
  "Allianz Cameroun",
  "NSIA Assurances",
  "Sanlam / Saham",
  "Chanas & Mutuelles d'Entreprise",
] as const;

export function getCatalogItemById(id: string): OpticalService | undefined {
  return OPTICAL_SERVICES.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SVB-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
