export const BUSINESS_NAME = "Bely Optique Médicale (BOM)";
export const BUSINESS_SHORT_NAME = "Bely Optique Médicale";
export const BUSINESS_ACRONYM = "BOM";
export const BUSINESS_SLUG = "bely-optique-douala";
export const DEMO_LOOKUP_CODE = "BOM-2026-7501";
export const DEMO_ADMIN_PIN = "2370";

export const BUSINESS_ADDRESS =
  "Bonamoussadi — Entrée Sable / Mbanya, à côté de l'École Les Acacias, Douala, Cameroun";
export const BUSINESS_HOURS = "Lun–Sam : 08h30 – 18h30";

export const BUSINESS_PHONES = [
  { label: "Mobile & WhatsApp", display: "+237 6 51 61 32 17", href: "tel:+237651613217" },
  { label: "Ligne Directe", display: "+237 6 96 85 52 42", href: "tel:+237696855242" },
  { label: "Ligne Fixe Boutique", display: "+237 2 33 47 13 96", href: "tel:+237233471396" },
] as const;

export const WHATSAPP_NUMBER = "237651613217";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export type CatalogCategory = "examens" | "verres" | "montures" | "lentilles";

export interface OpticalCatalogItem {
  id: string;
  name: string;
  category: CatalogCategory;
  categoryLabel: string;
  priceXaf: number;
  durationOrDelay: string;
  badge: string;
  description: string;
  highlights: string[];
}

export const CATALOG_CATEGORIES: Array<{
  id: "tous" | CatalogCategory;
  label: string;
}> = [
  { id: "tous", label: "Toute la Collection" },
  { id: "examens", label: "Examens & Soins" },
  { id: "verres", label: "Verres Techniques" },
  { id: "montures", label: "Montures & Solaires" },
  { id: "lentilles", label: "Lentilles de Contact" },
];

export const OPTICAL_CATALOG: OpticalCatalogItem[] = [
  {
    id: "examen-complet-vue",
    name: "Examen Complet de la Vue",
    category: "examens",
    categoryLabel: "Optométrie Clinique",
    priceXaf: 15000,
    durationOrDelay: "30 min · Sur rendez-vous",
    badge: "Recommandé",
    description:
      "Bilan visuel approfondi par réfractométrie de précision, contrôle de l'acuité binoculaire, dépistage de la fatigue visuelle et ordonnance optique détaillée.",
    highlights: [
      "Réfraction automatisée & subjective",
      "Mesure précise des écarts pupillaires",
      "Conseil personnalisé verres & montures",
    ],
  },
  {
    id: "pack-monture-lumiere-bleue",
    name: "Pack Monture + Verres Anti-Lumière Bleue",
    category: "montures",
    categoryLabel: "Pack Signature BOM",
    priceXaf: 35000,
    durationOrDelay: "Montage 24h – 48h",
    badge: "Best-seller",
    description:
      "Monture élégante en acétate ou métal léger équipée de verres traités anti-reflet haute transparence et filtre lumière bleue nocive pour écrans.",
    highlights: [
      "Monture optique garantie 1 an",
      "Traitement anti-reflet & anti-rayures",
      "Étui rigide + chiffon microfibre inclus",
    ],
  },
  {
    id: "verres-progressifs-haute-precision",
    name: "Verres Progressifs Haute Précision",
    category: "verres",
    categoryLabel: "Haute Optique",
    priceXaf: 85000,
    durationOrDelay: "Sur mesure · 4 à 6 jours",
    badge: "Sur Mesure",
    description:
      "Verres progressifs dernière génération à géométrie FreeForm pour une transition naturelle vision de loin, intermédiaire et lecture sans effort.",
    highlights: [
      "Champs visuels larges & adaptation rapide",
      "Centrage numérique millimétré en boutique",
      "Garantie d'adaptation 30 jours",
    ],
  },
  {
    id: "verres-photochromiques-transitions",
    name: "Verres Photochromiques Transitions",
    category: "verres",
    categoryLabel: "Confort Solaire",
    priceXaf: 55000,
    durationOrDelay: "Montage 48h – 72h",
    badge: "Climat Douala",
    description:
      "Verres intelligents qui foncent automatiquement face à la luminosité tropicale extérieure et redeviennent parfaitement clairs en intérieur.",
    highlights: [
      "Protection 100 % UVA / UVB intégrée",
      "Teinte rapide gris ou brun écaille",
      "Compatible vision simple et progressive",
    ],
  },
  {
    id: "solaires-polarisees-uv400",
    name: "Solaires Polarisées UV400",
    category: "montures",
    categoryLabel: "Collection Solaire",
    priceXaf: 30000,
    durationOrDelay: "Disponible en boutique",
    badge: "Conduite & Soleil",
    description:
      "Lunettes solaires haute définition à verres polarisés éliminant l'éblouissement sur la route, avec possibilité d'adaptation à votre correction.",
    highlights: [
      "Filtre polarisant haute contraste",
      "Protection certifiée UV400",
      "Montures femme, homme et mixtes",
    ],
  },
  {
    id: "adaptation-lentilles-contact",
    name: "Adaptation Lentilles de Contact",
    category: "lentilles",
    categoryLabel: "Contactologie",
    priceXaf: 25000,
    durationOrDelay: "45 min · Essai inclus",
    badge: "Suivi Dédié",
    description:
      "Détermination de la courbure cornéenne, essai de lentilles souples journalières ou mensuelles (myopie, astigmatisme), formation pose et hygiène.",
    highlights: [
      "Lentilles d'essai haute perméabilité O₂",
      "Apprentissage pose & retrait accompagné",
      "Solution multifonction découverte",
    ],
  },
  {
    id: "entretien-ajustage-optique",
    name: "Entretien & Ajustage Gratuit",
    category: "examens",
    categoryLabel: "Atelier Optique",
    priceXaf: 5000,
    durationOrDelay: "15 min · Sans attente",
    badge: "Offert Clients BOM",
    description:
      "Nettoyage aux ultrasons, réalignement géométrique des branches, remplacement des plaquettes nasales et contrôle du serrage (offert aux porteurs BOM, forfait visiteur 5 000 FCFA).",
    highlights: [
      "Bain ultrasonique haute précision",
      "Changement plaquettes silicone neuves",
      "Réglage confort sur mesure",
    ],
  },
];

export const MUTUELLES_PARTENAIRES = [
  "Activa Assurances",
  "AXA Cameroun",
  "Allianz Cameroun",
  "Ascoma",
  "Chanas Assurances",
  "SAAR Assurances",
  "Prudential Beneficial",
  "Mutuelles d'Entreprises",
] as const;

export const TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "13:30",
  "14:30",
  "15:30",
  "16:30",
  "17:30",
] as const;

export function getCatalogItemById(id: string): OpticalCatalogItem | undefined {
  return OPTICAL_CATALOG.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/\u202f|\u00a0/g, " ");
  return `${formatted} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BOM-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message?: string): string {
  if (!message) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
