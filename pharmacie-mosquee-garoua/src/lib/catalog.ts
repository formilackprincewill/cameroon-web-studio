export const BUSINESS_SLUG = "pharmacie-mosquee-garoua";
export const BUSINESS_NAME = "Pharmacie de La Grande Mosquée";
export const BUSINESS_FULL_NAME = "Pharmacie de La Grande Mosquée — Garoua";
export const BUSINESS_ADDRESS =
  "Quartier Poumpoumré (En face de la Grande Mosquée), Garoua, Région du Nord, Cameroun";
export const BUSINESS_HOURS =
  "Lun–Sam 07h30–20h30 | Gardes & Urgences Pharmaceutiques selon calendrier officiel";

export const BUSINESS_PHONES = [
  {
    label: "Mobile & WhatsApp Officine",
    display: "+237 6 94 79 99 79",
    tel: "+237694799979",
    primary: true,
  },
  {
    label: "Ligne Secondaire / Conseil",
    display: "+237 6 77 72 58 30",
    tel: "+237677725830",
    primary: false,
  },
  {
    label: "Téléphone Fixe Officine",
    display: "+237 2 22 27 27 04",
    tel: "+237222272704",
    primary: false,
  },
] as const;

export const WHATSAPP_BASE_URL = "https://wa.me/237694799979";
export const SAMPLE_REFERENCE_CODE = "PGM-2027-9501";
export const DEMO_ADMIN_PIN = "2370";

export type CatalogCategory =
  | "Tous"
  | "Ordonnances"
  | "Santé & Suivi"
  | "Mère & Enfant"
  | "Urgences & Soins"
  | "Parapharmacie";

export interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<CatalogCategory, "Tous">;
  priceXaf: number;
  tag: string;
  summary: string;
  contents: string[];
  prepTime: string;
  requiresRx?: boolean;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Tous",
  "Ordonnances",
  "Santé & Suivi",
  "Mère & Enfant",
  "Urgences & Soins",
  "Parapharmacie",
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "renouvellement-ordonnance-express",
    name: "Renouvellement Ordonnance — Retrait Express",
    category: "Ordonnances",
    priceXaf: 5000,
    tag: "Prioritaire · Comptoir Express",
    summary:
      "Préparation anticipée de votre ordonnance médicale avec vérification pharmaceutique, contrôle des interactions et retrait prioritaire sans attente.",
    contents: [
      "Vérification clinique par le pharmacien",
      "Acompte de préparation déductible au comptoir",
      "Mise en sachet confidentiel & posologie écrite",
    ],
    prepTime: "Prêt en 15–20 min",
    requiresRx: true,
  },
  {
    id: "pack-sante-familiale-tension",
    name: "Pack Santé Familiale & Tension",
    category: "Santé & Suivi",
    priceXaf: 17500,
    tag: "Essentiel Foyer",
    summary:
      "Assortiment de prévention et de suivi tensionnel pensé pour les familles de Garoua, accompagné d'un carnet de suivi et d'un contrôle au comptoir.",
    contents: [
      "Thermomètre digital haute précision",
      "Carnet de suivi tensionnel + prise de tension offerte",
      "Antiseptique cutané & solutions de réhydratation orale",
    ],
    prepTime: "Retrait immédiat",
  },
  {
    id: "trousse-premiers-secours",
    name: "Trousse Premiers Secours",
    category: "Urgences & Soins",
    priceXaf: 14000,
    tag: "Maison · Voyage · Bureau",
    summary:
      "Trousse complète et conforme aux recommandations officinales pour gérer les petits traumatismes, brûlures légères et soins quotidiens.",
    contents: [
      "Compresses stériles, bandes extensibles & sparadraps",
      "Solution antiseptique douce & sérum physiologique",
      "Gants d'examen, ciseaux médicaux & gel apaisant",
    ],
    prepTime: "Retrait immédiat",
  },
  {
    id: "pack-mere-bebe-poumpoumre",
    name: "Pack Mère & Bébé Poumpoumré",
    category: "Mère & Enfant",
    priceXaf: 22000,
    tag: "Soins Pédiatriques",
    summary:
      "Sélection dermo-pédiatrique douce et certifiée pour accompagner les mamans et les nourrissons face au climat chaud du Nord.",
    contents: [
      "Gel lavant sans savon & lait hydratant hypoallergénique",
      "Crème protectrice pour le change & sérum physiologique",
      "Mouche-bébé doux & conseil nutrition/allaitement",
    ],
    prepTime: "Retrait immédiat",
  },
  {
    id: "vitamines-hydratation-nord",
    name: "Vitamines & Hydratation Nord",
    category: "Parapharmacie",
    priceXaf: 13000,
    tag: "Climat Chaud · Vitalité",
    summary:
      "Cure revitalisante conçue pour compenser la fatigue thermique à Garoua : électrolytes, vitamine C, magnésium et protection cutanée.",
    contents: [
      "Complexe multivitamines & magnésium anti-fatigue",
      "Sachets d'électrolytes & réhydratation rapide",
      "Baume réparateur & conseil d'hydratation quotidienne",
    ],
    prepTime: "Retrait immédiat",
  },
  {
    id: "kit-suivi-glycemie-diabete",
    name: "Kit Suivi Glycémie & Diabète",
    category: "Santé & Suivi",
    priceXaf: 18500,
    tag: "Suivi Chronique",
    summary:
      "Kit de contrôle glycémique fiable avec démonstration personnalisée par notre équipe pharmaceutique et carnet d'auto-surveillance.",
    contents: [
      "Bandelettes réactives & lancettes stériles de précision",
      "Carnet de suivi glycémique & test capillaire au comptoir",
      "Conseils diététiques adaptés à la table du Nord",
    ],
    prepTime: "Retrait immédiat",
  },
];

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${formatted} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PGM-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
