export const BUSINESS_SLUG = "pharmacie-populaire-garoua";
export const BUSINESS_NAME = "Pharmacie Populaire — Garoua";
export const BUSINESS_SHORT_NAME = "Pharmacie Populaire";
export const BUSINESS_ADDRESS =
  "Quartier Présidentiel / Près Gare Routière Danay Express, Garoua, Région du Nord, Cameroun";
export const BUSINESS_HOURS =
  "Lun–Sam 07h30–20h30 | Gardes & Urgences Pharmaceutiques selon calendrier officiel";
export const WHATSAPP_NUMBER = "237699869720";
export const PHONE_WHATSAPP = "+237 6 99 86 97 20";
export const PHONE_MOBILE_2 = "+237 6 99 86 53 97";
export const PHONE_LANDLINE = "+237 2 22 27 25 11";
export const SAMPLE_REFERENCE_CODE = "PPG-2027-9301";
export const DEMO_ADMIN_PIN = "2370";

export type CatalogCategory =
  | "Ordonnances"
  | "Santé Familiale"
  | "Mère & Bébé"
  | "Vitalité & Suivi";

export interface CatalogItem {
  id: string;
  name: string;
  category: CatalogCategory;
  priceXaf: number;
  durationOrFormat: string;
  badge?: string;
  requiresRx?: boolean;
  description: string;
  includes: string[];
}

export const CATALOG_CATEGORIES: Array<"Tous" | CatalogCategory> = [
  "Tous",
  "Ordonnances",
  "Santé Familiale",
  "Mère & Bébé",
  "Vitalité & Suivi",
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "renouvellement-ordonnance-express",
    name: "Renouvellement Ordonnance — Retrait Express",
    category: "Ordonnances",
    priceXaf: 5000,
    durationOrFormat: "Prêt en 20–30 min au comptoir",
    badge: "Priorité Comptoir",
    requiresRx: true,
    description:
      "Préparation anticipée de votre ordonnance médicale avec vérification posologique par nos pharmaciens et contrôle de la chaîne du froid.",
    includes: [
      "Vérification pharmaceutique des dosages et interactions",
      "Acompte de préparation déductible du ticket final",
      "Retrait rapide sans file d'attente au Quartier Présidentiel",
    ],
  },
  {
    id: "kit-sante-familiale-tension",
    name: "Kit Santé Familiale & Tension",
    category: "Santé Familiale",
    priceXaf: 16500,
    durationOrFormat: "Coffret complet + contrôle tension",
    badge: "Le plus demandé",
    description:
      "Essentiels d'armoire à pharmacie familiale adaptés au climat du Nord, accompagnés d'un bilan de prise de tension offert au comptoir.",
    includes: [
      "Thermomètre digital haute précision & sérum physiologique",
      "Antiseptique cutané, compresses stériles & paracétamol",
      "Prise de tension artérielle & carnet de suivi tensionnel",
    ],
  },
  {
    id: "trousse-premiers-secours",
    name: "Trousse Premiers Secours",
    category: "Santé Familiale",
    priceXaf: 14000,
    durationOrFormat: "Pochette rigide maison / voyage",
    description:
      "Trousse d'urgence compacte conçue pour les foyers, véhicules et déplacements entre Garoua, Maroua et Ngaoundéré.",
    includes: [
      "Pansements assortis, bandes extensibles & sparadrap hypoallergénique",
      "Solution antiseptique, gel apaisant brûlures légères & gants stériles",
      "Ciseaux médicaux, pince à écharde & guide premiers gestes",
    ],
  },
  {
    id: "pack-mere-bebe-garoua",
    name: "Pack Mère & Bébé Garoua",
    category: "Mère & Bébé",
    priceXaf: 22000,
    durationOrFormat: "Sélection pédiatrique certifiée",
    badge: "Conseil Pédiatrique",
    description:
      "Soins dermo-pédiatriques doux et indispensables post-partum rigoureusement sélectionnés pour protéger la peau sensible des nourrissons.",
    includes: [
      "Lait nettoyant doux, crème change protectrice & eau micellaire bébé",
      "Sérum physiologique unidoses & thermomètre souple nourrisson",
      "Accompagnement personnalisé en allaitement et nutrition infantile",
    ],
  },
  {
    id: "cure-vitamines-hydratation-sahel",
    name: "Cure Vitamines & Hydratation Sahel",
    category: "Vitalité & Suivi",
    priceXaf: 13500,
    durationOrFormat: "Programme 30 jours + électrolytes",
    badge: "Spécial Climat Nord",
    description:
      "Formule tonique et réhydratante pensée pour lutter contre la fatigue liée aux fortes chaleurs sahéliennes et soutenir l'immunité.",
    includes: [
      "Complexe multivitamines (C, D, Zinc, Magnésium) 30 jours",
      "Sachets de sels de réhydratation orale & électrolytes",
      "Conseils d'hydratation adaptés aux actifs et seniors",
    ],
  },
  {
    id: "pack-suivi-diabete-bandelettes",
    name: "Pack Suivi Diabète & Bandelettes",
    category: "Vitalité & Suivi",
    priceXaf: 18000,
    durationOrFormat: "Recharges + contrôle glycémie",
    description:
      "Suivi glycémique fiable à domicile avec consommables authentiques conservés à température maîtrisée et accompagnement officinal.",
    includes: [
      "Boîte de 50 bandelettes réactives certifiées & lancettes stériles",
      "Tampons alcoolisés & carnet de relevé glycémique",
      "Contrôle de glycémie capillaire effectué sur place par notre équipe",
    ],
  },
];

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PPG-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
