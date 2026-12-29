export type Lang = "fr" | "en";

export interface SectorItem {
  id: string;
  icon: "stethoscope" | "hotel" | "utensils" | "sparkles" | "building" | "graduation";
  title: string;
  badge?: string;
  description: string;
  highlights: string[];
}

export interface ArchitectureItem {
  icon: "layers" | "database" | "shield" | "message" | "smartphone" | "globe";
  title: string;
  description: string;
  spec: string;
}

export interface PackageTier {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  featured?: boolean;
  badge?: string;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface EthicsPillar {
  title: string;
  description: string;
}

export interface DemoShowcase {
  sector: string;
  name: string;
  city: string;
  url: string;
  displayUrl: string;
  summary: string;
}

export interface ProspectusContent {
  meta: {
    docRef: string;
    edition: string;
    brandName: string;
    brandSubtitle: string;
  };
  nav: {
    sectors: string;
    architecture: string;
    packages: string;
    demos: string;
    contact: string;
    printPdf: string;
    whatsappCta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    engineerCreditLabel: string;
    engineerName: string;
    engineerRole: string;
    locations: string;
    zeroHostingCallout: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { value: string; label: string }[];
  };
  sectors: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: SectorItem[];
  };
  architecture: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: ArchitectureItem[];
  };
  packages: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    tiers: PackageTier[];
    paymentTermsTitle: string;
    paymentTermsBody: string;
    paymentMethods: string[];
  };
  process: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    steps: ProcessStep[];
  };
  ethics: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    pillars: EthicsPillar[];
    signOff: string;
  };
  demos: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    visitLabel: string;
    note: string;
    items: DemoShowcase[];
  };
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    intro: string;
    founderName: string;
    founderTitle: string;
    phoneLabel: string;
    phoneDisplay: string;
    emailLabel: string;
    emailDisplay: string;
    zonesLabel: string;
    zonesDisplay: string;
    whatsappButton: string;
    emailButton: string;
    printButton: string;
    availabilityNote: string;
  };
  footer: {
    legal: string;
    editionNote: string;
  };
}

export const PROSPECTUS: Record<Lang, ProspectusContent> = {
  fr: {
    meta: {
      docRef: "EDS-PROSPECTUS-2026",
      edition: "Prospectus Officiel 2026",
      brandName: "Epah Digital Studio",
      brandSubtitle: "Ingénierie Logicielle & Solutions Web — Cameroun",
    },
    nav: {
      sectors: "Expertise",
      architecture: "Standards",
      packages: "Tarifs",
      demos: "Réalisations",
      contact: "Contact",
      printPdf: "Télécharger PDF",
      whatsappCta: "WhatsApp Direct",
    },
    hero: {
      eyebrow: "Prospectus Officiel 2026 · Cameroun",
      headline:
        "Des plateformes web sur mesure pour les établissements d'excellence au Cameroun.",
      subheadline:
        "Conçues et développées par Formilack Epah Princewill, Ingénieur Logiciel basé au Cameroun (Douala · Buea · Kumba). Nous concevons, développons et hébergeons des sites web rapides, sécurisés et pensés pour le mobile — intégrant prise de rendez-vous en ligne, bases de données professionnelles et tableaux de bord administratifs — avec 0 XAF/mois de frais d'hébergement cloud pour les déploiements standards.",
      engineerCreditLabel: "Direction Technique & Ingénierie",
      engineerName: "Formilack Epah Princewill",
      engineerRole: "Ingénieur Logiciel Principal · Fondateur",
      locations: "Douala · Buea · Kumba · Yaoundé",
      zeroHostingCallout: "0 XAF / mois d'hébergement cloud standard",
      primaryCta: "Discuter de votre projet",
      secondaryCta: "Télécharger / Imprimer en PDF",
      metrics: [
        { value: "58+", label: "Plateformes Livrées" },
        { value: "48h – 72h", label: "Mise en Ligne" },
        { value: "0 XAF/mois", label: "Hébergement Cloud" },
        { value: "100%", label: "Propriété Client" },
      ],
    },
    sectors: {
      index: "01",
      eyebrow: "Nos Domaines d'Expertise",
      title: "Des architectures adaptées aux exigences de chaque métier",
      intro:
        "Chaque secteur répond à des codes de confiance précis. Nous bâtissons des plateformes sobres, fonctionnelles et immédiatement opérationnelles pour votre clientèle locale et internationale.",
      items: [
        {
          id: "health",
          icon: "stethoscope",
          title: "Cliniques, Cabinets Dentaires & Pharmacies",
          badge: "Haute Confidentialité",
          description:
            "Portails médicaux inspirant sérénité et rigueur : présentation des praticiens, spécialités, prise de rendez-vous confidentielle et suivi administratif sécurisé.",
          highlights: [
            "Confidentialité médicale & accès protégé",
            "Prise de rendez-vous patients 24h/24",
            "Orientation rapide WhatsApp & localisation",
          ],
        },
        {
          id: "hospitality",
          icon: "hotel",
          title: "Hôtels & Résidences Meublées",
          badge: "Réservation Directe",
          description:
            "Valorisation photographique de vos suites et appartements avec moteur de demande de réservation sans commission intermédiaire et gestion des disponibilités.",
          highlights: [
            "Catalogue chambres & tarifs transparents",
            "Réservation directe & code de suivi client",
            "Portail bilingue Français / Anglais",
          ],
        },
        {
          id: "dining",
          icon: "utensils",
          title: "Restaurants, Pâtisseries & Lounges",
          description:
            "Cartes numériques élégantes, commandes de gâteaux ou plateaux sur mesure, réservation de tables et accès instantané par QR code ou lien WhatsApp.",
          highlights: [
            "Menu interactif rapide sur mobile",
            "Réservation de table & commandes spéciales",
            "Mise à jour simple des plats et tarifs",
          ],
        },
        {
          id: "beauty",
          icon: "sparkles",
          title: "Spas & Instituts de Beauté",
          description:
            "Expérience digitale raffinée pour vos soins esthétiques et bien-être, avec catalogue détaillé des prestations et agenda de réservation en ligne.",
          highlights: [
            "Présentation éditoriale des soins",
            "Prise de rendez-vous par prestation",
            "Gestion simplifiée des demandes clientes",
          ],
        },
        {
          id: "vip",
          icon: "building",
          title: "Immobilier, Auto & Services VIP",
          description:
            "Vitrines haute crédibilité pour agences immobilières, location de véhicules de prestige et conciergeries privées servant cadres et diaspora.",
          highlights: [
            "Fiches biens / véhicules détaillées",
            "Demandes de devis & réservations qualifiées",
            "Image de marque institutionnelle",
          ],
        },
        {
          id: "corporate",
          icon: "graduation",
          title: "Écoles, Instituts & Entreprises",
          description:
            "Sites institutionnels clairs pour établissements scolaires, cabinets de conseil et PME souhaitant structurer leurs admissions, offres et prises de contact.",
          highlights: [
            "Portail d'information & pré-inscriptions",
            "Architecture évolutive et pérenne",
            "Crédibilité auprès des partenaires",
          ],
        },
      ],
    },
    architecture: {
      index: "02",
      eyebrow: "Architecture & Standards Techniques",
      title: "Ce que comprend chaque solution",
      intro:
        "Nous n'utilisons ni thèmes génériques alourdis ni bricolages fragiles. Chaque plateforme repose sur une ingénierie moderne, conçue pour durer et fonctionner avec fluidité sur les réseaux camerounais.",
      items: [
        {
          icon: "layers",
          title: "Architecture Moderne Next.js & React",
          spec: "Performance & SEO",
          description:
            "Code sur mesure en TypeScript, chargement quasi instantané des pages et référencement naturel optimisé pour Google.",
        },
        {
          icon: "database",
          title: "Base de Données Cloud PostgreSQL (Supabase)",
          spec: "Données Sécurisées",
          description:
            "Enregistrement fiable de chaque rendez-vous, réservation ou demande client dans une base relationnelle professionnelle et sauvegardée.",
        },
        {
          icon: "shield",
          title: "Tableau de Bord Administratif Protégé",
          spec: "Accès PIN / Auth",
          description:
            "Espace dédié à votre équipe pour consulter les demandes entrantes, confirmer ou mettre à jour les statuts en toute confidentialité.",
        },
        {
          icon: "message",
          title: "Intégration WhatsApp Business",
          spec: "Conversion Directe",
          description:
            "Boutons d'action pré-remplis et redirection fluide vers votre ligne WhatsApp professionnelle pour répondre immédiatement à vos clients.",
        },
        {
          icon: "smartphone",
          title: "Conception Mobile-First (3G / 4G)",
          spec: "Réseau Cameroun",
          description:
            "Interfaces calibrées en priorité pour les smartphones, légères et lisibles même sur une connexion mobile modérée.",
        },
        {
          icon: "globe",
          title: "Sécurité SSL HTTPS & Nom de Domaine",
          spec: ".cm · .com · .org",
          description:
            "Chiffrement HTTPS inclus par défaut et accompagnement complet pour connecter votre nom de domaine officiel (.cm, .com, .org).",
        },
      ],
    },
    packages: {
      index: "03",
      eyebrow: "Nos Offres Clé en Main",
      title: "Des tarifs transparents, sans abonnement caché",
      intro:
        "Toutes nos formules sont facturées en paiement unique. L'hébergement cloud standard haute disponibilité est inclus à 0 XAF/mois.",
      tiers: [
        {
          id: "vitrine",
          name: "Pack Vitrine Prestige",
          price: "75 000 XAF",
          billingNote: "Paiement unique",
          summary:
            "L'essentiel d'une présence institutionnelle irréprochable pour présenter votre établissement et capter vos clients sur mobile.",
          features: [
            "Site vitrine élégant 100 % responsive (mobile, tablette, ordinateur)",
            "Catalogue structuré de vos services, soins ou menus",
            "Intégration directe WhatsApp Business & localisation Google Maps",
            "Formulaire de contact sécurisé",
            "Sécurité SSL HTTPS & hébergement cloud standard offert (0 XAF/mois)",
          ],
          ctaLabel: "Choisir le Pack Vitrine",
        },
        {
          id: "metier",
          name: "Pack Métier & Réservations",
          price: "120 000 XAF",
          billingNote: "Paiement unique",
          featured: true,
          badge: "Le plus choisi",
          summary:
            "La solution complète pour automatiser vos prises de rendez-vous ou réservations et piloter votre activité depuis un tableau de bord privé.",
          features: [
            "Tout le contenu du Pack Vitrine Prestige",
            "Système de prise de rendez-vous / réservation en ligne 24h/24",
            "Base de données cloud sécurisée (PostgreSQL)",
            "Code de suivi client pour vérification du statut en ligne",
            "Tableau de bord administratif sécurisé par code PIN pour votre équipe",
          ],
          ctaLabel: "Choisir le Pack Métier",
        },
        {
          id: "surmesure",
          name: "Pack Clinique, Hôtel & Sur-Mesure",
          price: "150 000 – 200 000 XAF",
          billingNote: "Paiement unique",
          summary:
            "Conçu pour les structures exigeantes : cliniques multi-spécialités, hôtels, résidences et entreprises à forte fréquentation.",
          features: [
            "Architecture multi-services, multi-agences ou multi-chambres complète",
            "Portail patients ou clients bilingue Français / Anglais intégré",
            "Flux de réservation avancés & espace de gestion interne dédié",
            "Accompagnement complet nom de domaine personnalisé (.cm / .com)",
            "Formation pratique de votre équipe à la prise en main",
          ],
          ctaLabel: "Demander une étude",
        },
      ],
      paymentTermsTitle: "Modalités de règlement claires et équilibrées",
      paymentTermsBody:
        "50 % au démarrage du projet · 50 % uniquement après validation finale de la plateforme par vos soins.",
      paymentMethods: ["MTN Mobile Money", "Orange Money", "Virement Bancaire", "TapTap Send / Sendwave (Diaspora)"],
    },
    process: {
      index: "04",
      eyebrow: "Méthodologie",
      title: "Processus de collaboration en 4 étapes",
      intro:
        "Un déroulement structuré, sans jargon inutile, qui vous permet de visualiser concrètement votre plateforme avant toute mise en ligne officielle.",
      steps: [
        {
          number: "01",
          title: "Échange & Cahier des Charges",
          duration: "Jour 1",
          description:
            "Entretien court (WhatsApp, téléphone ou présentiel) pour cerner votre positionnement, vos services, vos attentes et vos objectifs prioritaires.",
        },
        {
          number: "02",
          title: "Maquette Privée Interactive",
          duration: "24h – 48h",
          description:
            "Présentation d'un prototype fonctionnel sur un lien privé réservé à votre direction, afin de valider le design, la structure et le ton éditorial.",
        },
        {
          number: "03",
          title: "Personnalisation Complète",
          duration: "48h – 72h",
          description:
            "Intégration de vos vraies photographies, tarifs officiels, horaires, textes validés, numéros WhatsApp et paramétrage de votre base de données.",
        },
        {
          number: "04",
          title: "Mise en Ligne & Transfert Total",
          duration: "Validation finale",
          description:
            "Publication officielle après votre accord écrit, connexion du nom de domaine, remise de vos accès administrateur et accompagnement de démarrage.",
        },
      ],
    },
    ethics: {
      index: "05",
      eyebrow: "Charte de Confiance",
      title: "Engagement de Confidentialité & Éthique Professionnelle",
      intro:
        "La réputation d'un établissement médical, hôtelier ou corporatif est un actif précieux. Notre pratique d'ingénierie repose sur trois engagements écrits et non négociables.",
      pillars: [
        {
          title: "Aucune mise en ligne publique sans accord écrit",
          description:
            "Aucun site, aucune identité visuelle ni aucune information relative à votre établissement n'est publié ou référencé publiquement sans votre validation formelle.",
        },
        {
          title: "Suppression immédiate de toute maquette privée",
          description:
            "Toute démonstration ou maquette privée préparée à votre intention est retirée immédiatement et définitivement sur simple demande de votre part.",
        },
        {
          title: "Propriété intégrale du client",
          description:
            "À la livraison, vous demeurez seul propriétaire du code source, de votre nom de domaine et de l'intégralité des données de vos patients ou clients.",
        },
      ],
      signOff:
        "Engagement signé par Formilack Epah Princewill — Fondateur, Epah Digital Studio.",
    },
    demos: {
      index: "06",
      eyebrow: "Aperçu de Réalisations Sectorielles",
      title: "Exemples de plateformes en ligne",
      intro:
        "Explorez une sélection de démonstrations sectorielles illustrant notre exigence visuelle, notre rapidité d'exécution mobile et nos fonctionnalités métier.",
      visitLabel: "Consulter la plateforme",
      note: "Chaque réalisation ci-dessous est accessible en direct sur mobile et ordinateur.",
      items: [
        {
          sector: "Santé & Clinique",
          name: "Polyclinique du Rond-Point Maetur",
          city: "Douala",
          url: "https://polyclinique-maetur-douala.vercel.app",
          displayUrl: "polyclinique-maetur-douala.vercel.app",
          summary:
            "Portail médical complet avec présentation des services cliniques, prise de rendez-vous et suivi patient.",
        },
        {
          sector: "Hôtellerie 3★",
          name: "Blue Empire Hotel",
          city: "Buea",
          url: "https://blue-empire-hotel-buea.vercel.app",
          displayUrl: "blue-empire-hotel-buea.vercel.app",
          summary:
            "Site hôtelier bilingue avec galerie de suites, réservations directes en ligne et tableau de bord réception.",
        },
        {
          sector: "Résidence Luxe",
          name: "Résidence Tiffany",
          city: "Douala",
          url: "https://residence-tiffany-douala.vercel.app",
          displayUrl: "residence-tiffany-douala.vercel.app",
          summary:
            "Vitrine éditoriale d'appartements meublés haut standing avec réservation directe et conciergerie WhatsApp.",
        },
        {
          sector: "Med Spa & Esthétique",
          name: "BOON Med Spa",
          city: "Douala",
          url: "https://boon-med-spa-douala.vercel.app",
          displayUrl: "boon-med-spa-douala.vercel.app",
          summary:
            "Expérience bien-être et médecine esthétique avec carte des soins détaillée et réservation de créneaux.",
        },
        {
          sector: "Pâtisserie & Gastronomie",
          name: "Caramel Artisan Pâtissier",
          city: "Douala",
          url: "https://caramel-patisserie-douala.vercel.app",
          displayUrl: "caramel-patisserie-douala.vercel.app",
          summary:
            "Catalogue gourmand haute définition avec commandes personnalisées et contact direct boutique.",
        },
        {
          sector: "Mobilité Executive",
          name: "Gracia's Auto",
          city: "Douala",
          url: "https://gracias-auto-douala.vercel.app",
          displayUrl: "gracias-auto-douala.vercel.app",
          summary:
            "Plateforme de location de véhicules executive et transferts VIP avec demande de réservation structurée.",
        },
      ],
    },
    contact: {
      index: "07",
      eyebrow: "Contact Direct & Prise de Rendez-vous",
      title: "Parlons de votre établissement",
      intro:
        "Vous souhaitez moderniser votre présence digitale ou évaluer la faisabilité d'une plateforme sur mesure ? Contactez directement l'ingénieur en charge de votre projet.",
      founderName: "Formilack Epah Princewill",
      founderTitle: "Fondateur & Ingénieur Logiciel Principal",
      phoneLabel: "Téléphone & WhatsApp",
      phoneDisplay: "+237 680 58 83 03",
      emailLabel: "Courrier Électronique",
      emailDisplay: "epahprincewill@gmail.com",
      zonesLabel: "Zones d'Intervention",
      zonesDisplay: "Douala · Buea · Kumba · Yaoundé · Limbe (Cameroun & Diaspora)",
      whatsappButton: "Écrire sur WhatsApp",
      emailButton: "Envoyer un Email",
      printButton: "Télécharger / Imprimer en PDF",
      availabilityNote:
        "Réponse rapide du lundi au samedi · Entretiens en Français ou en Anglais.",
    },
    footer: {
      legal: "© 2026 Epah Digital Studio — Formilack Epah Princewill. Tous droits réservés.",
      editionNote: "Prospectus Officiel · Ingénierie Logicielle & Solutions Web · Cameroun",
    },
  },

  en: {
    meta: {
      docRef: "EDS-PROSPECTUS-2026",
      edition: "Official Prospectus 2026",
      brandName: "Epah Digital Studio",
      brandSubtitle: "Software Engineering & Web Solutions — Cameroon",
    },
    nav: {
      sectors: "Sectors",
      architecture: "Standards",
      packages: "Packages",
      demos: "Portfolio",
      contact: "Contact",
      printPdf: "Download PDF",
      whatsappCta: "Direct WhatsApp",
    },
    hero: {
      eyebrow: "Official Prospectus 2026 · Cameroon",
      headline:
        "Bespoke web platforms engineered for premier establishments across Cameroon.",
      subheadline:
        "Engineered by Formilack Epah Princewill, Software Engineer based in Cameroon (Douala · Buea · Kumba). We design, build, and host fast, secure, mobile-first websites with online appointment booking, cloud databases, and staff dashboards — with 0 XAF/month recurring cloud hosting fees for standard deployments.",
      engineerCreditLabel: "Technical Direction & Engineering",
      engineerName: "Formilack Epah Princewill",
      engineerRole: "Principal Software Engineer · Founder",
      locations: "Douala · Buea · Kumba · Yaoundé",
      zeroHostingCallout: "0 XAF / month standard cloud hosting",
      primaryCta: "Discuss Your Project",
      secondaryCta: "Download / Print PDF",
      metrics: [
        { value: "58+", label: "Platforms Delivered" },
        { value: "48h – 72h", label: "Go-Live Turnaround" },
        { value: "0 XAF/mo", label: "Cloud Hosting" },
        { value: "100%", label: "Client Ownership" },
      ],
    },
    sectors: {
      index: "01",
      eyebrow: "Sectors Served",
      title: "Digital architecture tailored to high-trust industries",
      intro:
        "Every industry carries distinct standards of discretion and credibility. We build calm, authoritative, and immediately functional platforms built for local and diaspora clientele.",
      items: [
        {
          id: "health",
          icon: "stethoscope",
          title: "Clinics, Dental Practices & Pharmacies",
          badge: "Strict Confidentiality",
          description:
            "Reassuring medical portals designed with clinical rigor: practitioner profiles, specialties, confidential online appointment booking, and protected staff oversight.",
          highlights: [
            "Medical confidentiality & protected access",
            "24/7 patient appointment scheduling",
            "Instant WhatsApp guidance & directions",
          ],
        },
        {
          id: "hospitality",
          icon: "hotel",
          title: "Hotels & Furnished Residences",
          badge: "Direct Booking",
          description:
            "Editorial presentation of suites and serviced apartments with commission-free direct reservation requests and structured stay management.",
          highlights: [
            "Room & suite catalog with clear rates",
            "Direct booking & guest tracking reference",
            "Bilingual French / English guest experience",
          ],
        },
        {
          id: "dining",
          icon: "utensils",
          title: "Restaurants, Patisseries & Lounges",
          description:
            "Refined digital menus, bespoke cake and catering orders, table reservations, and instant mobile access via QR code or WhatsApp.",
          highlights: [
            "Fast mobile-first interactive menu",
            "Table booking & custom order intake",
            "Clean structure for seasonal updates",
          ],
        },
        {
          id: "beauty",
          icon: "sparkles",
          title: "Spas & Beauty Institutes",
          description:
            "Polished digital presence for aesthetic and wellness practices, featuring detailed treatment menus and effortless online appointment booking.",
          highlights: [
            "Editorial treatment & pricing catalog",
            "Service-specific appointment requests",
            "Streamlined front-desk client management",
          ],
        },
        {
          id: "vip",
          icon: "building",
          title: "Real Estate, Executive Auto & VIP Services",
          description:
            "High-trust showcases for property agencies, executive vehicle fleets, and private concierge brands serving corporate executives and the diaspora.",
          highlights: [
            "Detailed property / fleet listings",
            "Qualified quote & booking workflows",
            "Institutional brand positioning",
          ],
        },
        {
          id: "corporate",
          icon: "graduation",
          title: "Schools, Institutes & Corporate Brands",
          description:
            "Clear institutional websites for educational institutions, consulting firms, and enterprises structuring admissions, services, and inquiries.",
          highlights: [
            "Information portal & pre-registration",
            "Scalable, future-proof engineering",
            "Executive credibility for partners",
          ],
        },
      ],
    },
    architecture: {
      index: "02",
      eyebrow: "Architecture & Engineering Standards",
      title: "What every platform includes",
      intro:
        "No bloated templates and no fragile plugins. Every website is custom-engineered for long-term reliability and crisp performance on Cameroonian mobile networks.",
      items: [
        {
          icon: "layers",
          title: "Modern Next.js & React Architecture",
          spec: "Speed & SEO",
          description:
            "Bespoke TypeScript codebase delivering near-instant page transitions and clean search engine indexing on Google.",
        },
        {
          icon: "database",
          title: "PostgreSQL Cloud Database (Supabase)",
          spec: "Structured Data",
          description:
            "Reliable, backed-up storage of every appointment, reservation, and client inquiry inside an enterprise-grade relational database.",
        },
        {
          icon: "shield",
          title: "Protected Staff Admin Dashboard",
          spec: "PIN / Auth Guarded",
          description:
            "Dedicated internal dashboard allowing your team to review incoming bookings, confirm requests, and update statuses confidentially.",
        },
        {
          icon: "message",
          title: "WhatsApp Business Integration",
          spec: "Direct Conversion",
          description:
            "Pre-formatted inquiry actions linking directly to your official WhatsApp Business line for immediate client response.",
        },
        {
          icon: "smartphone",
          title: "Mobile-First 3G / 4G Performance",
          spec: "Cameroon Networks",
          description:
            "Engineered first for smartphones — lightweight, legible, and responsive even on modest mobile data connections.",
        },
        {
          icon: "globe",
          title: "SSL HTTPS Security & Custom Domain",
          spec: ".cm · .com · .org",
          description:
            "End-to-end HTTPS encryption included by default, plus full technical guidance for connecting your official domain (.cm, .com, .org).",
        },
      ],
    },
    packages: {
      index: "03",
      eyebrow: "Turnkey Packages",
      title: "Transparent one-time XAF pricing",
      intro:
        "Every package is billed as a transparent one-time investment. Standard high-availability cloud hosting is included at 0 XAF/month.",
      tiers: [
        {
          id: "vitrine",
          name: "Prestige Showcase Package",
          price: "75,000 XAF",
          billingNote: "One-time payment",
          summary:
            "An authoritative, mobile-ready digital presence to present your establishment and convert visitors into direct inquiries.",
          features: [
            "Bespoke responsive showcase website (mobile, tablet, desktop)",
            "Structured catalog of your services, treatments, or menu",
            "Direct WhatsApp Business & Google Maps integration",
            "Validated client contact form",
            "SSL HTTPS security & standard cloud hosting included (0 XAF/mo)",
          ],
          ctaLabel: "Select Showcase Package",
        },
        {
          id: "metier",
          name: "Business & Booking Package",
          price: "120,000 XAF",
          billingNote: "One-time payment",
          featured: true,
          badge: "Most Selected",
          summary:
            "Our flagship full-stack solution to automate 24/7 appointments or reservations and manage operations from a private staff dashboard.",
          features: [
            "Everything included in the Prestige Showcase Package",
            "24/7 online appointment or reservation booking system",
            "Secure PostgreSQL cloud database backend",
            "Client tracking code for online booking status lookup",
            "PIN-protected Staff Admin Dashboard for your team",
          ],
          ctaLabel: "Select Business Package",
        },
        {
          id: "surmesure",
          name: "Clinic, Hotel & Bespoke Package",
          price: "150,000 – 200,000 XAF",
          billingNote: "One-time payment",
          summary:
            "Built for demanding organizations: multi-specialty clinics, hotels, serviced residences, and multi-branch businesses.",
          features: [
            "Complete multi-department, multi-branch, or multi-room architecture",
            "Full bilingual French / English patient or guest portal",
            "Advanced booking workflows & dedicated internal management views",
            "Custom domain setup guidance (.cm / .com / .org)",
            "Hands-on onboarding and training for your staff",
          ],
          ctaLabel: "Request a Consultation",
        },
      ],
      paymentTermsTitle: "Clear, balanced payment terms",
      paymentTermsBody:
        "50% upon project kickoff · 50% only upon your final review and approval of the finished platform.",
      paymentMethods: ["MTN Mobile Money", "Orange Money", "Bank Transfer", "TapTap Send / Sendwave (Diaspora)"],
    },
    process: {
      index: "04",
      eyebrow: "Methodology",
      title: "4-Step Collaboration Process",
      intro:
        "A disciplined, jargon-free workflow that lets your leadership review a working private prototype before anything goes live.",
      steps: [
        {
          number: "01",
          title: "Discovery & Specification",
          duration: "Day 1",
          description:
            "Focused consultation (WhatsApp, phone, or in-person) to align on your positioning, services, operational needs, and priorities.",
        },
        {
          number: "02",
          title: "Private Interactive Prototype",
          duration: "24h – 48h",
          description:
            "Delivery of a working preview on a private link reserved exclusively for your team to validate visual direction and structure.",
        },
        {
          number: "03",
          title: "Full Brand Customization",
          duration: "48h – 72h",
          description:
            "Integration of your real photography, official pricing, hours, approved copy, WhatsApp lines, and live database configuration.",
        },
        {
          number: "04",
          title: "Go-Live & Full Handover",
          duration: "Final Approval",
          description:
            "Public launch strictly upon your written sign-off, custom domain connection, admin credential handover, and launch support.",
        },
      ],
    },
    ethics: {
      index: "05",
      eyebrow: "Trust Charter",
      title: "Confidentiality & Professional Ethics Commitment",
      intro:
        "The reputation of a medical clinic, hotel, or corporate institution is non-negotiable. Our engineering practice is governed by three strict commitments.",
      pillars: [
        {
          title: "Zero public launch without written consent",
          description:
            "No website, brand asset, or organizational detail is ever published or publicly indexed without your explicit written authorization.",
        },
        {
          title: "Immediate removal of any private preview",
          description:
            "Any private prototype or demonstration prepared for your review is permanently taken down immediately upon a simple request.",
        },
        {
          title: "100% client ownership",
          description:
            "Upon delivery, you retain complete ownership of your source code, your domain name, and all patient or customer data.",
        },
      ],
      signOff:
        "Commitment signed by Formilack Epah Princewill — Founder, Epah Digital Studio.",
    },
    demos: {
      index: "06",
      eyebrow: "Selected Sector Demonstrations",
      title: "Live platform showcase",
      intro:
        "Explore six live sector demonstrations reflecting our visual discipline, mobile speed, and practical business workflows.",
      visitLabel: "Open live platform",
      note: "Every demonstration below is live and testable on mobile or desktop.",
      items: [
        {
          sector: "Healthcare & Clinic",
          name: "Polyclinique du Rond-Point Maetur",
          city: "Douala",
          url: "https://polyclinique-maetur-douala.vercel.app",
          displayUrl: "polyclinique-maetur-douala.vercel.app",
          summary:
            "Comprehensive medical portal featuring clinical departments, online appointment intake, and patient tracking.",
        },
        {
          sector: "3★ Hospitality",
          name: "Blue Empire Hotel",
          city: "Buea",
          url: "https://blue-empire-hotel-buea.vercel.app",
          displayUrl: "blue-empire-hotel-buea.vercel.app",
          summary:
            "Bilingual hotel website with suite showcases, direct online reservation requests, and reception dashboard.",
        },
        {
          sector: "Luxury Residence",
          name: "Résidence Tiffany",
          city: "Douala",
          url: "https://residence-tiffany-douala.vercel.app",
          displayUrl: "residence-tiffany-douala.vercel.app",
          summary:
            "Editorial showcase for upscale furnished apartments with direct booking and WhatsApp concierge access.",
        },
        {
          sector: "Med Spa & Aesthetics",
          name: "BOON Med Spa",
          city: "Douala",
          url: "https://boon-med-spa-douala.vercel.app",
          displayUrl: "boon-med-spa-douala.vercel.app",
          summary:
            "Refined wellness and aesthetic clinic portal with detailed treatment catalog and online slot booking.",
        },
        {
          sector: "Patisserie & Dining",
          name: "Caramel Artisan Pâtissier",
          city: "Douala",
          url: "https://caramel-patisserie-douala.vercel.app",
          displayUrl: "caramel-patisserie-douala.vercel.app",
          summary:
            "High-resolution artisan pastry catalog with custom order intake and direct boutique ordering.",
        },
        {
          sector: "Executive Mobility",
          name: "Gracia's Auto",
          city: "Douala",
          url: "https://gracias-auto-douala.vercel.app",
          displayUrl: "gracias-auto-douala.vercel.app",
          summary:
            "Executive vehicle rental and VIP transfer platform with structured booking requests.",
        },
      ],
    },
    contact: {
      index: "07",
      eyebrow: "Direct Contact & Consultation",
      title: "Let us discuss your establishment",
      intro:
        "Looking to elevate your digital presence or evaluate a bespoke web platform? Speak directly with the principal engineer responsible for your project.",
      founderName: "Formilack Epah Princewill",
      founderTitle: "Founder & Principal Software Engineer",
      phoneLabel: "Phone & WhatsApp",
      phoneDisplay: "+237 680 58 83 03",
      emailLabel: "Email Address",
      emailDisplay: "epahprincewill@gmail.com",
      zonesLabel: "Service Areas",
      zonesDisplay: "Douala · Buea · Kumba · Yaoundé · Limbe (Cameroon & Diaspora)",
      whatsappButton: "Message on WhatsApp",
      emailButton: "Send an Email",
      printButton: "Download / Print PDF",
      availabilityNote:
        "Prompt response Monday to Saturday · Consultations in French or English.",
    },
    footer: {
      legal: "© 2026 Epah Digital Studio — Formilack Epah Princewill. All rights reserved.",
      editionNote: "Official Prospectus · Software Engineering & Web Solutions · Cameroon",
    },
  },
};
