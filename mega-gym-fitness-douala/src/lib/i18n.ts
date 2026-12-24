import type { BillingCycle, DayKey, Lang, ScheduleCategory } from "./catalog";

export const CYCLE_LABELS: Record<BillingCycle, { fr: string; en: string }> = {
  single_pass: { fr: "Séance Unique / Pass Jour", en: "Single Session / Day Pass" },
  monthly: { fr: "Mensuel", en: "Monthly" },
  quarterly: { fr: "Trimestriel", en: "Quarterly" },
  semi_annual: { fr: "Semestriel", en: "Semi-Annual" },
  annual: { fr: "Annuel", en: "Annual" },
};

export const STATUS_LABELS: Record<string, { fr: string; en: string }> = {
  pending: { fr: "En attente", en: "Pending" },
  confirmed: { fr: "Confirmé", en: "Confirmed" },
  active: { fr: "Membre Actif", en: "Active Member" },
  completed: { fr: "Terminé", en: "Completed" },
  cancelled: { fr: "Annulé", en: "Cancelled" },
  new: { fr: "Nouveau", en: "New" },
  read: { fr: "Lu", en: "Read" },
  replied: { fr: "Répondu", en: "Replied" },
  archived: { fr: "Archivé", en: "Archived" },
  resolved: { fr: "Traité", en: "Resolved" },
};

export const DAY_LABELS: Record<DayKey, { fr: string; en: string }> = {
  all: { fr: "Toute la semaine", en: "Full Week" },
  lun: { fr: "Lun", en: "Mon" },
  mar: { fr: "Mar", en: "Tue" },
  mer: { fr: "Mer", en: "Wed" },
  jeu: { fr: "Jeu", en: "Thu" },
  ven: { fr: "Ven", en: "Fri" },
  sam: { fr: "Sam", en: "Sat" },
  dim: { fr: "Dim", en: "Sun" },
};

export const SCHEDULE_CATEGORY_LABELS: Record<
  ScheduleCategory,
  { fr: string; en: string }
> = {
  all: { fr: "Toutes disciplines", en: "All Disciplines" },
  boxe: { fr: "Boxe", en: "Boxing" },
  hiit: { fr: "HIIT", en: "HIIT" },
  cardio: { fr: "Cardio Burn", en: "Cardio Burn" },
  musculation: { fr: "Musculation Coachée", en: "Coached Strength" },
  hammam: { fr: "Stretching & Hammam", en: "Stretching & Hammam" },
};

export interface CopyDictionary {
  nav: {
    club: string;
    hammams: string;
    pricing: string;
    schedule: string;
    enroll: string;
    lookup: string;
    admin: string;
    whatsapp: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleAccent: string;
    titleLine2: string;
    subtitle: string;
    ctaMember: string;
    ctaTrial: string;
    trustCaption: string;
    hoursTag: string;
    floorTag: string;
  };
  metrics: {
    items: Array<{ value: string; label: string; detail: string }>;
  };
  club: {
    eyebrow: string;
    title: string;
    subtitle: string;
    founderBadge: string;
    founderQuote: string;
    founderRole: string;
    spaces: Array<{
      floor: string;
      title: string;
      desc: string;
      highlights: string[];
      cropClass: string;
    }>;
  };
  hammam: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ritualTitle: string;
    ritualDesc: string;
    oilsTag: string;
    cards: Array<{ title: string; desc: string }>;
    ctaBook: string;
    priceNote: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cyclePrompt: string;
    perMonth: string;
    savePrefix: string;
    billedLabel: string;
    choosePlan: string;
    singlePassesTitle: string;
    singlePassesSubtitle: string;
    choosePass: string;
    serverVerifiedNote: string;
  };
  schedule: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyState: string;
    durationSuffix: string;
    intensityLabel: string;
    reserveSpot: string;
  };
  enroll: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepPlan: string;
    planLabel: string;
    cycleLabel: string;
    startDateLabel: string;
    goalLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTitle: string;
    summaryTotal: string;
    summaryCycle: string;
    summaryLocation: string;
    summaryPaymentNote: string;
    submitIdle: string;
    submitLoading: string;
    successBadge: string;
    successTitle: string;
    successDesc: string;
    codeLabel: string;
    copyCode: string;
    copied: string;
    whatsappActivate: string;
    newEnrollment: string;
    errorFallback: string;
  };
  lookup: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    buttonIdle: string;
    buttonLoading: string;
    demoHint: string;
    notFound: string;
    fieldMember: string;
    fieldPlan: string;
    fieldCycle: string;
    fieldStart: string;
    fieldTotal: string;
    fieldGoal: string;
    fieldStatus: string;
    whatsappHelp: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    locationCardTitle: string;
    hoursCardTitle: string;
    directContactTitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    successMsg: string;
    errorFallback: string;
    quickSubjects: string[];
  };
  footer: {
    tagline: string;
    navTitle: string;
    hoursTitle: string;
    contactTitle: string;
    rights: string;
    adminPortal: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToSite: string;
    pinTitle: string;
    pinSubtitle: string;
    pinPlaceholder: string;
    pinDemoHint: string;
    unlockBtn: string;
    unlocking: string;
    invalidPin: string;
    logout: string;
    refresh: string;
    kpiRevenue: string;
    kpiPending: string;
    kpiActive: string;
    kpiInquiries: string;
    tabEnrollments: string;
    tabInquiries: string;
    filterAll: string;
    searchPlaceholder: string;
    colCode: string;
    colMember: string;
    colPlan: string;
    colStart: string;
    colAmount: string;
    colStatus: string;
    colActions: string;
    actionConfirm: string;
    actionActivate: string;
    actionComplete: string;
    actionCancel: string;
    actionMarkRead: string;
    actionMarkReplied: string;
    actionArchive: string;
    noEnrollments: string;
    noInquiries: string;
    updateSuccess: string;
    updateError: string;
  };
}

export const DICTIONARY: Record<Lang, CopyDictionary> = {
  fr: {
    nav: {
      club: "Club & Technogym",
      hammams: "Hammams",
      pricing: "Tarifs",
      schedule: "Planning",
      enroll: "S'inscrire",
      lookup: "Suivi Pass",
      admin: "Espace Club",
      whatsapp: "WhatsApp",
    },
    hero: {
      badge: "4.6 ★ · 440+ m² · B'ssadi Galleries, Bonamoussadi · Dès 05h30",
      titleLine1: "L'EXCELLENCE",
      titleAccent: "TECHNOGYM",
      titleLine2: "& HAMMAMS MAROCAINS À DOUALA.",
      subtitle:
        "Trois niveaux dédiés à la performance athlétique, à la boxe et à la récupération orientale aux huiles essentielles naturelles — au cœur de B'ssadi Galleries à Bonamoussadi.",
      ctaMember: "Devenir Membre",
      ctaTrial: "Réserver un Pass Essai",
      trustCaption: "Fondé par Clauvis Kontcheu Mofang · Ouvert 7j/7 dès 05h30",
      hoursTag: "Lun–Ven 05h30 – 22h30",
      floorTag: "1er – 3e Étage · B'ssadi Galleries",
    },
    metrics: {
      items: [
        {
          value: "440+ m²",
          label: "Sur 3 Niveaux",
          detail: "1er au 3e Étage, B'ssadi Galleries",
        },
        {
          value: "100%",
          label: "Parc Technogym",
          detail: "Cardio connecté, force & poids libres",
        },
        {
          value: "2",
          label: "Hammams Marocains",
          detail: "Vapeur chaude & huiles essentielles",
        },
        {
          value: "05:30",
          label: "Ouverture Matinale",
          detail: "Jusqu'à 22h30 en semaine (7j/7)",
        },
        {
          value: "BOXE",
          label: "Coachs Diplômés",
          detail: "Zone Boxe, HIIT & cours collectifs",
        },
        {
          value: "4.6 ★",
          label: "Nutrition & Suivi",
          detail: "Conseils diététiques & coaching ciblé",
        },
      ],
    },
    club: {
      eyebrow: "ARCHITECTURE & PERFORMANCE",
      title: "Un Sanctuaire Athlétique Pensé Pour Des Résultats Mesurables",
      subtitle:
        "À Bonamoussadi, face à l'Hôpital de District, Mega Gym Fitness réunit le design italien Technogym, une salle de boxe énergique et un accompagnement diététique rigoureux.",
      founderBadge: "VISION DU PROMOTEUR",
      founderQuote:
        "« Offrir à Douala un club aux standards internationaux : des équipements Technogym d'exception, des coachs attentifs et deux authentiques hammams marocains pour régénérer le corps après l'effort. »",
      founderRole: "Clauvis Kontcheu Mofang · Entrepreneur & Diplômé ESSEC Douala",
      spaces: [
        {
          floor: "1er ÉTAGE",
          title: "Plateau Force, Poids Libres & Coaching",
          desc: "Machines guidées Technogym à biomécanique fluide, racks olympiques, haltères calibrés et coaching personnalisé pour la prise de masse ou la tonicité.",
          highlights: [
            "Biomécanique Technogym dernière génération",
            "Racks, bancs & charges libres professionnels",
            "Accompagnement par nos coachs diplômés",
          ],
          cropClass: "object-[16%_55%]",
        },
        {
          floor: "2e ÉTAGE",
          title: "Cardio Panoramique & Cours Collectifs",
          desc: "Tapis connectés face à la vue de Bonamoussadi, vélos, elliptiques et studio collectif pour vos sessions HIIT, Cardio Burn et Afro-Fitness.",
          highlights: [
            "Tapis & cardio Technogym avec consoles tactiles",
            "Studio rythmé : HIIT, Cardio Burn, Abdos-Fessiers",
            "Climatisation intégrale & acoustique soignée",
          ],
          cropClass: "object-[85%_60%]",
        },
        {
          floor: "3e ÉTAGE",
          title: "Zone Boxe, Diététique & 2 Hammams",
          desc: "Un niveau exclusif combinant intensité de la boxe, suivi nutritionnel personnalisé et nos deux hammams marocains aux vapeurs d'huiles essentielles.",
          highlights: [
            "Sacs lourds, gants & coaching Boxe cardio/technique",
            "Orientation nutritionnelle & plans diététiques",
            "Accès direct aux 2 Hammams Marocains",
          ],
          cropClass: "object-[50%_20%]",
        },
      ],
    },
    hammam: {
      eyebrow: "RÉCUPÉRATION ORIENTALE SIGNATURE",
      title: "Deux Authentiques Hammams Marocains Aux Huiles Essentielles",
      subtitle:
        "Parce que la performance durable exige une récupération d'exception, Mega Gym Fitness intègre deux hammams marocains authentiques dédiés à la détoxification et au relâchement musculaire.",
      ritualTitle: "Vapeur Thermale & Essences Naturelles",
      ritualDesc:
        "Infusion d'eucalyptus purifiant, d'argan et d'huiles essentielles naturelles pour libérer les tensions après la musculation ou la boxe, relancer la circulation et retrouver une vitalité profonde.",
      oilsTag: "Eucalyptus · Argan · Menthe Douce · Huiles Naturelles",
      cards: [
        {
          title: "Détox & Récupération Musculaire",
          desc: "Élimine les toxines post-entraînement, assouplit les fibres musculaires et accélère votre récupération entre deux séances intenses.",
        },
        {
          title: "Inclus en Illimité avec la Formule Plus",
          desc: "Les membres Mega Gym Fitness Plus profitent d'un accès illimité aux 2 hammams tout au long de leur abonnement.",
        },
        {
          title: "Ouvert Aussi à la Séance Unique",
          desc: "Envie d'une pause bien-être à Bonamoussadi ? Réservez une séance Hammam Marocain à 15 000 XAF, même sans abonnement annuel.",
        },
      ],
      ctaBook: "Réserver une Séance Hammam (15 000 XAF)",
      priceNote: "Inclus dans Mega Gym Fitness Plus · 15 000 XAF à la séance",
    },
    pricing: {
      eyebrow: "ABONNEMENTS & PASS OFFICIELS",
      title: "Des Tarifs Transparents En XAF, Adaptés À Votre Rythme",
      subtitle:
        "Choisissez votre périodicité pour visualiser l'équivalent mensuel et vos économies immédiates. Chaque tarif est calculé et vérifié directement par notre serveur.",
      cyclePrompt: "Périodicité d'abonnement",
      perMonth: "/ mois",
      savePrefix: "Économisez",
      billedLabel: "Facturé",
      choosePlan: "Choisir cette Formule",
      singlePassesTitle: "Pass Découverte & Séances À La Carte",
      singlePassesSubtitle:
        "Testez le parc Technogym sur une journée ou offrez-vous un rituel Hammam Marocain sans engagement.",
      choosePass: "Sélectionner ce Pass",
      serverVerifiedNote:
        "Tarifs officiels Mega Gym Fitness (Douala) · Montant garanti côté serveur en Francs CFA (XAF).",
    },
    schedule: {
      eyebrow: "PLANNING HEBDOMADAIRE",
      title: "Cours Collectifs, Zone Boxe & Rituels Hammam",
      subtitle:
        "Filtrez par jour ou par discipline pour organiser vos entraînements entre 05h30 et 22h30 à B'ssadi Galleries.",
      emptyState:
        "Aucune séance ne correspond à ce filtre. Essayez « Toute la semaine » ou une autre discipline.",
      durationSuffix: "min",
      intensityLabel: "Intensité",
      reserveSpot: "M'inscrire à cette ambiance",
    },
    enroll: {
      eyebrow: "INSCRIPTION EN LIGNE DIRECTE",
      title: "Réservez Votre Abonnement Ou Pass Officiel",
      subtitle:
        "Complétez votre pré-inscription en 60 secondes : recevez immédiatement votre code membre officiel MGF-2026-XXXX et activez votre accès à l'accueil ou via WhatsApp.",
      stepPlan: "Votre Formule & Objectif",
      planLabel: "Formule choisie",
      cycleLabel: "Périodicité",
      startDateLabel: "Date de début souhaitée",
      goalLabel: "Objectif principal",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Jean-Marc Mbarga",
      phoneLabel: "Téléphone / WhatsApp",
      phonePlaceholder: "Ex. +237 6 99 00 00 00",
      emailLabel: "Adresse e-mail (optionnel)",
      emailPlaceholder: "vous@exemple.cm",
      notesLabel: "Précisions, créneau préféré ou besoin diététique (optionnel)",
      notesPlaceholder:
        "Ex. Souhaite un bilan coach le matin dès 06h00 ou découverte Hammam...",
      summaryTitle: "Récapitulatif Officiel",
      summaryTotal: "Montant officiel vérifié",
      summaryCycle: "Périodicité",
      summaryLocation: "Club",
      summaryPaymentNote:
        "Aucun débit en ligne requis : règlement par Orange Money, MTN MoMo, carte ou espèces à la réception de B'ssadi Galleries lors de l'activation.",
      submitIdle: "Confirmer Ma Pré-Inscription",
      submitLoading: "Création de votre Pass...",
      successBadge: "INSCRIPTION ENREGISTRÉE",
      successTitle: "Votre Pass Mega Gym Fitness Est Prêt",
      successDesc:
        "Conservez précieusement votre code ci-dessous. Présentez-le à la réception (1er Étage, B'ssadi Galleries) ou activez-le en un clic sur WhatsApp.",
      codeLabel: "CODE PASS OFFICIEL",
      copyCode: "Copier le code",
      copied: "Copié !",
      whatsappActivate: "Activer sur WhatsApp",
      newEnrollment: "Nouvelle inscription",
      errorFallback:
        "Impossible d'enregistrer votre inscription pour le moment. Veuillez vérifier vos informations ou nous contacter sur WhatsApp.",
    },
    lookup: {
      eyebrow: "SUIVI D'INSCRIPTION & PASS",
      title: "Vérifiez Le Statut De Votre Code Membre",
      subtitle:
        "Saisissez votre code MGF-2026-XXXX pour consulter instantanément votre formule, votre date de démarrage et la validation par le club.",
      inputPlaceholder: "Ex. MGF-2026-901",
      buttonIdle: "Vérifier Mon Pass",
      buttonLoading: "Recherche...",
      demoHint: "Codes de démonstration en 1 clic :",
      notFound:
        "Aucun dossier trouvé pour ce code. Vérifiez l'orthographe ou contactez la réception au +237 6 91 30 00 00.",
      fieldMember: "Membre",
      fieldPlan: "Formule",
      fieldCycle: "Périodicité",
      fieldStart: "Date de début",
      fieldTotal: "Montant officiel",
      fieldGoal: "Objectif",
      fieldStatus: "Statut du dossier",
      whatsappHelp: "Contacter la réception sur WhatsApp",
    },
    contact: {
      eyebrow: "LOCALISATION & ENTREPRISES",
      title: "Nous Trouver À B'ssadi Galleries & Offres Corporate",
      subtitle:
        "Particulier, comité d'entreprise ou groupe sportif à Douala ? Notre équipe vous accueille 7 jours sur 7 à Bonamoussadi.",
      locationCardTitle: "Adresse Exacte",
      hoursCardTitle: "Horaires D'Ouverture",
      directContactTitle: "Ligne Directe & WhatsApp",
      formTitle: "Demande Corporate, Groupe Ou Coaching Privé",
      formSubtitle:
        "Abonnements entreprises, privatisation Hammam ou suivi diététique sur mesure : laissez-nous un message.",
      nameLabel: "Votre nom / Entreprise",
      namePlaceholder: "Ex. Claire Nkomo · Direction RH",
      phoneLabel: "Téléphone / WhatsApp",
      phonePlaceholder: "+237 6 ...",
      emailLabel: "E-mail professionnel (optionnel)",
      emailPlaceholder: "contact@entreprise.cm",
      subjectLabel: "Objet de la demande",
      subjectPlaceholder: "Ex. Abonnement Corporate 15 collaborateurs",
      messageLabel: "Votre message",
      messagePlaceholder:
        "Décrivez votre besoin (nombre de personnes, créneaux, accès Hammam, coaching)...",
      submitIdle: "Envoyer Ma Demande",
      submitLoading: "Envoi en cours...",
      successMsg:
        "Merci ! Votre demande a bien été transmise à la direction de Mega Gym Fitness. Nous vous répondrons rapidement.",
      errorFallback:
        "Une erreur s'est produite lors de l'envoi. Vous pouvez aussi nous écrire directement sur WhatsApp.",
      quickSubjects: [
        "Abonnement Entreprise / Corporate",
        "Coaching Personnel & Diététique",
        "Privatisation Hammam Marocain",
        "Visite du Club à B'ssadi Galleries",
      ],
    },
    footer: {
      tagline:
        "Le club de référence Technogym, Boxe & Hammams Marocains à Bonamoussadi, Douala. 440+ m² dédiés à votre vitalité sur 3 niveaux.",
      navTitle: "Navigation",
      hoursTitle: "Horaires",
      contactTitle: "Contact & Accès",
      rights: "Mega Gym Fitness Douala · Tous droits réservés.",
      adminPortal: "Portail Direction (/admin)",
    },
    admin: {
      eyebrow: "PORTAIL DIRECTION · MEGA GYM FITNESS",
      title: "Espace Gestionnaire Du Club",
      subtitle:
        "Pilotez les inscriptions membres, validez les activations d'abonnements Technogym & Hammam et répondez aux demandes corporate.",
      backToSite: "Retour au site public",
      pinTitle: "Accès Sécurisé Direction",
      pinSubtitle:
        "Saisissez le code PIN gestionnaire pour consulter les dossiers membres et revenus prévisionnels en temps réel.",
      pinPlaceholder: "Code PIN",
      pinDemoHint: "Code PIN Démo : 2370",
      unlockBtn: "Déverrouiller le Portail",
      unlocking: "Vérification...",
      invalidPin: "Code PIN invalide ou accès refusé.",
      logout: "Verrouiller",
      refresh: "Actualiser",
      kpiRevenue: "Revenus Abonnements Projetés",
      kpiPending: "Inscriptions En Attente",
      kpiActive: "Membres Confirmés / Actifs",
      kpiInquiries: "Demandes & Corporate",
      tabEnrollments: "Inscriptions & Pass",
      tabInquiries: "Boîte Demandes",
      filterAll: "Tous",
      searchPlaceholder: "Rechercher un code, membre ou téléphone...",
      colCode: "Code Pass",
      colMember: "Membre",
      colPlan: "Formule & Cycle",
      colStart: "Démarrage",
      colAmount: "Total XAF",
      colStatus: "Statut",
      colActions: "Actions Rapides",
      actionConfirm: "Confirmer",
      actionActivate: "Activer",
      actionComplete: "Terminer",
      actionCancel: "Annuler",
      actionMarkRead: "Marquer Lu",
      actionMarkReplied: "Répondu",
      actionArchive: "Archiver",
      noEnrollments: "Aucune inscription trouvée pour ce filtre.",
      noInquiries: "Aucune demande reçue pour le moment.",
      updateSuccess: "Statut mis à jour avec succès.",
      updateError: "Échec de la mise à jour du statut.",
    },
  },
  en: {
    nav: {
      club: "Club & Technogym",
      hammams: "Hammams",
      pricing: "Pricing",
      schedule: "Schedule",
      enroll: "Join Now",
      lookup: "Pass Lookup",
      admin: "Club Portal",
      whatsapp: "WhatsApp",
    },
    hero: {
      badge: "4.6 ★ · 440+ m² · B'ssadi Galleries, Bonamoussadi · From 05:30",
      titleLine1: "TECHNOGYM",
      titleAccent: "EXCELLENCE",
      titleLine2: "& MOROCCAN HAMMAMS IN DOUALA.",
      subtitle:
        "Three luxury floors engineered for athletic performance, boxing conditioning, and natural essential-oil Moroccan Hammam recovery — at B'ssadi Galleries, Bonamoussadi.",
      ctaMember: "Become a Member",
      ctaTrial: "Book a Day Pass",
      trustCaption: "Founded by Clauvis Kontcheu Mofang · Open 7 days from 05:30",
      hoursTag: "Mon–Fri 05:30 – 22:30",
      floorTag: "1st – 3rd Floor · B'ssadi Galleries",
    },
    metrics: {
      items: [
        {
          value: "440+ m²",
          label: "Across 3 Floors",
          detail: "1st to 3rd Floor, B'ssadi Galleries",
        },
        {
          value: "100%",
          label: "Technogym Fleet",
          detail: "Connected cardio, strength & free weights",
        },
        {
          value: "2",
          label: "Moroccan Hammams",
          detail: "Thermal steam & natural essential oils",
        },
        {
          value: "05:30",
          label: "Early Opening",
          detail: "Open until 22:30 weekdays (7 days)",
        },
        {
          value: "BOXING",
          label: "Certified Coaches",
          detail: "Boxing zone, HIIT & group classes",
        },
        {
          value: "4.6 ★",
          label: "Nutrition & Dietetics",
          detail: "Personalized nutrition & coaching plans",
        },
      ],
    },
    club: {
      eyebrow: "ARCHITECTURE & PERFORMANCE",
      title: "An Athletic Sanctuary Built For Measurable Transformation",
      subtitle:
        "Located in Bonamoussadi opposite the District Hospital, Mega Gym Fitness unites Italian Technogym engineering, a dedicated boxing studio, and certified nutrition guidance.",
      founderBadge: "FOUNDER'S VISION",
      founderQuote:
        "“To bring international club standards to Douala: world-class Technogym equipment, attentive certified coaches, and two authentic Moroccan Hammams to restore body and mind after every session.”",
      founderRole: "Clauvis Kontcheu Mofang · Entrepreneur & ESSEC Douala Alumnus",
      spaces: [
        {
          floor: "1st FLOOR",
          title: "Strength Deck, Free Weights & Coaching",
          desc: "Smooth-biomechanics Technogym guided machines, Olympic racks, calibrated dumbbells, and hands-on coaching for hypertrophy, strength, and sculpting.",
          highlights: [
            "Latest-generation Technogym strength biomechanics",
            "Olympic racks, benches & calibrated free weights",
            "On-floor supervision by certified coaches",
          ],
          cropClass: "object-[16%_55%]",
        },
        {
          floor: "2nd FLOOR",
          title: "Skyline Cardio & Group Fitness Studio",
          desc: "Connected Technogym treadmills overlooking Bonamoussadi, bikes, ellipticals, and an energized studio for HIIT, Cardio Burn, and Afro-Fitness.",
          highlights: [
            "Touchscreen Technogym treadmills & cardio machines",
            "High-energy group classes: HIIT, Cardio Burn, Core",
            "Full climate control & tailored acoustic design",
          ],
          cropClass: "object-[85%_60%]",
        },
        {
          floor: "3rd FLOOR",
          title: "Boxing Zone, Dietetics & 2 Hammams",
          desc: "An exclusive upper floor pairing combat-inspired boxing sessions with tailored nutrition advice and our two authentic Moroccan Hammams.",
          highlights: [
            "Heavy bags, gloves & technical/cardio boxing",
            "Nutrition & dietetics guidance tailored to your goal",
            "Direct access to our 2 Moroccan Hammams",
          ],
          cropClass: "object-[50%_20%]",
        },
      ],
    },
    hammam: {
      eyebrow: "SIGNATURE ORIENTAL RECOVERY",
      title: "Two Authentic Moroccan Hammams With Natural Essential Oils",
      subtitle:
        "Sustained peak performance demands restorative recovery. Mega Gym Fitness features two dedicated Moroccan Hammams crafted for deep detoxification and muscular renewal.",
      ritualTitle: "Thermal Steam & Pure Botanicals",
      ritualDesc:
        "Purifying eucalyptus, argan, and natural essential oil infusions release post-workout tension after heavy lifting or boxing, boost circulation, and restore total calm.",
      oilsTag: "Eucalyptus · Argan · Sweet Mint · Natural Essential Oils",
      cards: [
        {
          title: "Deep Detox & Muscle Recovery",
          desc: "Flushes post-training fatigue, eases tight muscle fibers, and accelerates recovery between intense training days.",
        },
        {
          title: "Unlimited Access With Fitness Plus",
          desc: "Mega Gym Fitness Plus members enjoy unlimited entry to both Moroccan Hammams throughout their membership.",
        },
        {
          title: "Available As A Standalone Ritual",
          desc: "Looking for a luxury wellness break in Bonamoussadi? Book a single Moroccan Hammam session for 15,000 XAF anytime.",
        },
      ],
      ctaBook: "Book a Hammam Session (15,000 XAF)",
      priceNote: "Included in Mega Gym Fitness Plus · 15,000 XAF single session",
    },
    pricing: {
      eyebrow: "OFFICIAL MEMBERSHIPS & PASSES",
      title: "Transparent XAF Rates Tailored To Your Commitment",
      subtitle:
        "Toggle your billing cycle to see the exact monthly equivalent and total FCFA savings. Every rate is computed and validated authoritatively on our server.",
      cyclePrompt: "Select billing cycle",
      perMonth: "/ mo",
      savePrefix: "Save",
      billedLabel: "Billed",
      choosePlan: "Choose This Plan",
      singlePassesTitle: "Discovery Day Pass & Single Hammam Ritual",
      singlePassesSubtitle:
        "Experience our Technogym club for a full day or unwind in our Moroccan Hammam with zero long-term commitment.",
      choosePass: "Select This Pass",
      serverVerifiedNote:
        "Official Mega Gym Fitness (Douala) rates · Server-verified totals in Central African CFA Francs (XAF).",
    },
    schedule: {
      eyebrow: "WEEKLY TIMETABLE",
      title: "Group Classes, Boxing Zone & Hammam Rituals",
      subtitle:
        "Filter by day or discipline to plan your sessions between 05:30 and 22:30 at B'ssadi Galleries.",
      emptyState:
        "No sessions match this filter. Try “Full Week” or another discipline.",
      durationSuffix: "min",
      intensityLabel: "Intensity",
      reserveSpot: "Join this training track",
    },
    enroll: {
      eyebrow: "DIRECT ONLINE ENROLLMENT",
      title: "Lock In Your Official Membership Or Day Pass",
      subtitle:
        "Complete your pre-enrollment in 60 seconds: receive your official MGF-2026-XXXX member code immediately and activate at reception or via WhatsApp.",
      stepPlan: "Your Plan & Training Goal",
      planLabel: "Selected Plan",
      cycleLabel: "Billing Cycle",
      startDateLabel: "Preferred Start Date",
      goalLabel: "Primary Fitness Goal",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Jean-Marc Mbarga",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "e.g. +237 6 99 00 00 00",
      emailLabel: "Email Address (optional)",
      emailPlaceholder: "you@example.cm",
      notesLabel: "Notes, preferred training time, or nutrition request (optional)",
      notesPlaceholder:
        "e.g. Interested in 06:00 morning coach assessment or Hammam orientation...",
      summaryTitle: "Official Summary",
      summaryTotal: "Verified Official Total",
      summaryCycle: "Billing Cycle",
      summaryLocation: "Club Location",
      summaryPaymentNote:
        "No online card charge required: settle via Orange Money, MTN MoMo, card, or cash at B'ssadi Galleries front desk upon activation.",
      submitIdle: "Confirm Pre-Enrollment",
      submitLoading: "Issuing Your Pass...",
      successBadge: "ENROLLMENT RECORDED",
      successTitle: "Your Mega Gym Fitness Pass Is Ready",
      successDesc:
        "Save your official pass code below. Present it at reception (1st Floor, B'ssadi Galleries) or activate instantly on WhatsApp.",
      codeLabel: "OFFICIAL PASS CODE",
      copyCode: "Copy Code",
      copied: "Copied!",
      whatsappActivate: "Activate on WhatsApp",
      newEnrollment: "Register Another Pass",
      errorFallback:
        "Unable to save your enrollment right now. Please check your details or reach us on WhatsApp.",
    },
    lookup: {
      eyebrow: "MEMBER PASS LOOKUP",
      title: "Track Your Enrollment & Pass Status",
      subtitle:
        "Enter your MGF-2026-XXXX code to inspect your selected membership tier, start date, and club approval status in real time.",
      inputPlaceholder: "e.g. MGF-2026-901",
      buttonIdle: "Check Pass Status",
      buttonLoading: "Looking up...",
      demoHint: "1-click demo codes:",
      notFound:
        "No enrollment found for that code. Double-check the reference or call reception at +237 6 91 30 00 00.",
      fieldMember: "Member",
      fieldPlan: "Plan Tier",
      fieldCycle: "Billing Cycle",
      fieldStart: "Start Date",
      fieldTotal: "Official Total",
      fieldGoal: "Fitness Goal",
      fieldStatus: "Pass Status",
      whatsappHelp: "Message Reception on WhatsApp",
    },
    contact: {
      eyebrow: "LOCATION & CORPORATE WELLNESS",
      title: "Visit Us At B'ssadi Galleries & Corporate Plans",
      subtitle:
        "Individual athlete, corporate HR team, or athletic group in Douala? Our front desk welcomes you 7 days a week in Bonamoussadi.",
      locationCardTitle: "Exact Address",
      hoursCardTitle: "Opening Hours",
      directContactTitle: "Direct Line & WhatsApp",
      formTitle: "Corporate, Group Or Private Coaching Inquiry",
      formSubtitle:
        "Company memberships, private Hammam bookings, or tailored nutrition programs — send us a message.",
      nameLabel: "Your Name / Company",
      namePlaceholder: "e.g. Claire Nkomo · HR Director",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "+237 6 ...",
      emailLabel: "Work Email (optional)",
      emailPlaceholder: "contact@company.cm",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g. Corporate Membership for 15 Staff",
      messageLabel: "Your Message",
      messagePlaceholder:
        "Tell us about your needs (team size, schedule, Hammam access, personal coaching)...",
      submitIdle: "Send Inquiry",
      submitLoading: "Sending...",
      successMsg:
        "Thank you! Your inquiry has been delivered to Mega Gym Fitness management. We will respond shortly.",
      errorFallback:
        "Could not send your inquiry right now. Feel free to reach us directly on WhatsApp.",
      quickSubjects: [
        "Corporate / Company Membership",
        "Personal Coaching & Nutrition",
        "Private Moroccan Hammam Booking",
        "Club Tour at B'ssadi Galleries",
      ],
    },
    footer: {
      tagline:
        "Douala's premier Technogym, Boxing & Moroccan Hammam club in Bonamoussadi. 440+ m² across 3 luxury floors built for lasting vitality.",
      navTitle: "Explore",
      hoursTitle: "Opening Hours",
      contactTitle: "Contact & Access",
      rights: "Mega Gym Fitness Douala · All rights reserved.",
      adminPortal: "Club Manager Portal (/admin)",
    },
    admin: {
      eyebrow: "CLUB MANAGEMENT · MEGA GYM FITNESS",
      title: "Club Manager Portal",
      subtitle:
        "Manage member signups, confirm and activate Technogym & Hammam passes, and respond to corporate inquiries.",
      backToSite: "Back to Public Site",
      pinTitle: "Manager PIN Required",
      pinSubtitle:
        "Enter the club manager PIN to view live member enrollments, projected XAF revenue, and inquiries.",
      pinPlaceholder: "Manager PIN",
      pinDemoHint: "Demo PIN: 2370",
      unlockBtn: "Unlock Portal",
      unlocking: "Verifying...",
      invalidPin: "Invalid PIN or access denied.",
      logout: "Lock Portal",
      refresh: "Refresh",
      kpiRevenue: "Projected XAF Revenue",
      kpiPending: "Pending Signups",
      kpiActive: "Confirmed / Active",
      kpiInquiries: "Inquiries & Corporate",
      tabEnrollments: "Enrollments & Passes",
      tabInquiries: "Inquiries Inbox",
      filterAll: "All",
      searchPlaceholder: "Search code, member name, or phone...",
      colCode: "Pass Code",
      colMember: "Member",
      colPlan: "Plan & Cycle",
      colStart: "Start Date",
      colAmount: "Total XAF",
      colStatus: "Status",
      colActions: "Quick Actions",
      actionConfirm: "Confirm",
      actionActivate: "Activate",
      actionComplete: "Complete",
      actionCancel: "Cancel",
      actionMarkRead: "Mark Read",
      actionMarkReplied: "Replied",
      actionArchive: "Archive",
      noEnrollments: "No enrollments match the current filter.",
      noInquiries: "No inquiries received yet.",
      updateSuccess: "Status updated successfully.",
      updateError: "Failed to update status.",
    },
  },
};
