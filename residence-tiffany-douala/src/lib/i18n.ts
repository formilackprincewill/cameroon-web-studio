import type { Language } from "./units";

export const BUSINESS = {
  slug: "residence-tiffany",
  name: "Résidence Tiffany",
  locationFr: "Face Tradex Rhône-Poulenc (Makepe Centre), Makepe, Douala, Cameroun",
  locationEn: "Opposite Tradex Rhône-Poulenc (Makepe Center), Makepe, Douala, Cameroon",
  locationShortFr: "Makepe Centre · Face Tradex Rhône-Poulenc, Douala",
  locationShortEn: "Makepe Center · Opposite Tradex Rhône-Poulenc, Douala",
  hoursFr: "Check-in & Sécurité 24h/24 · 7j/7",
  hoursEn: "24/7 Check-in & Guarded Security",
  cmPhonePrimary: "+237 6 74 88 09 27",
  cmPhoneSecondary: "+237 6 77 96 64 55",
  cmWhatsappUrl: "https://wa.me/237674880927",
  frPhone: "+33 6 71 73 92 39",
  frWhatsappUrl: "https://wa.me/33671739239",
};

export interface Dictionary {
  nav: {
    standards: string;
    residences: string;
    diaspora: string;
    reserve: string;
    track: string;
    contact: string;
    admin: string;
    bookCta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustCaption: string;
    stats: {
      autonomy: string;
      autonomySub: string;
      discount: string;
      discountSub: string;
      lines: string;
      linesSub: string;
    };
  };
  standards: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      key: string;
      title: string;
      description: string;
    }>;
  };
  residences: {
    eyebrow: string;
    title: string;
    subtitle: string;
    perNight: string;
    upTo: string;
    guestsWord: string;
    selectBtn: string;
    selectedBtn: string;
    weeklyBadge: string;
    monthlyBadge: string;
    rateNote: string;
  };
  diaspora: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cmCardTitle: string;
    cmCardRole: string;
    cmCardDesc: string;
    frCardTitle: string;
    frCardRole: string;
    frCardDesc: string;
    airportTitle: string;
    airportDesc: string;
    whatsappBtn: string;
    callBtn: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    unitLabel: string;
    checkInLabel: string;
    checkOutLabel: string;
    guestsLabel: string;
    originLabel: string;
    origins: {
      cameroon: string;
      diaspora: string;
      international: string;
    };
    airportLabel: string;
    airportHint: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    requestsLabel: string;
    requestsPlaceholder: string;
    summaryTitle: string;
    nightsLabel: string;
    nightlyRateLabel: string;
    subtotalLabel: string;
    discountLabel: string;
    totalLabel: string;
    eurApproxLabel: string;
    longStayHint: string;
    submitBtn: string;
    submittingBtn: string;
    successBadge: string;
    successTitle: string;
    successRefLabel: string;
    successDesc: string;
    whatsappCmBtn: string;
    whatsappFrBtn: string;
    newBookingBtn: string;
    airportIncluded: string;
    errorFallback: string;
  };
  tracker: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    searchingBtn: string;
    demoHint: string;
    notFound: string;
    statusLabels: Record<string, string>;
    fields: {
      guest: string;
      unit: string;
      dates: string;
      nightsGuests: string;
      total: string;
      airport: string;
      yes: string;
      no: string;
      discountApplied: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    cmDeskLabel: string;
    frDeskLabel: string;
    formTitle: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    errorFallback: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    directLines: string;
    rights: string;
    adminPortal: string;
  };
}

export const DICTIONARY: Record<Language, Dictionary> = {
  fr: {
    nav: {
      standards: "Standards",
      residences: "Résidences",
      diaspora: "Diaspora & Corporate",
      reserve: "Réserver",
      track: "Suivi",
      contact: "Contact",
      admin: "Gestion",
      bookCta: "Réserver",
    },
    hero: {
      badge: "Makepe Centre · Face Tradex Rhône-Poulenc, Douala",
      titleLine1: "L'Art du Séjour Meublé",
      titleLine2: "Haut Standing à Douala.",
      subtitle:
        "Appartements et studios architecturaux conçus pour la diaspora européenne, les cadres en mission et les familles exigeantes — autonomie électrique et hydrique 24h/24 au cœur de Makepe.",
      primaryCta: "Réserver un Séjour",
      secondaryCta: "WhatsApp France / Cameroun",
      trustCaption: "Check-in & Gardiennage 24h/24 · Remises automatiques -10% et -20% longs séjours",
      stats: {
        autonomy: "100% Autonome",
        autonomySub: "Groupe Électrogène & Forage 24/7",
        discount: "Jusqu'à -20%",
        discountSub: "Séjours 7+ et 21+ nuits",
        lines: "Double Accueil",
        linesSub: "Lignes Directes Cameroun & France",
      },
    },
    standards: {
      eyebrow: "Sérénité Absolue à Douala",
      title: "Des standards pensés pour un séjour sans aucun compromis.",
      subtitle:
        "Nous éliminons chaque imprévu du quotidien à Douala grâce à des infrastructures autonomes et des finitions de standing hôtelier.",
      items: [
        {
          key: "generator",
          title: "Groupe Électrogène 24/7",
          description:
            "Relais automatique permanent : zéro coupure de courant, climatisation et connexion assurées jour et nuit.",
        },
        {
          key: "water",
          title: "Forage d'Eau & Eau Chaude",
          description:
            "Approvisionnement continu par forage privé avec pression constante et chauffe-eau dans chaque unité.",
        },
        {
          key: "media",
          title: "Canal+ & Wi-Fi Haut Débit",
          description:
            "Smart TV connectée avec bouquet Canal+ complet et Wi-Fi fiable adapté au télétravail et appels vidéo.",
        },
        {
          key: "security",
          title: "Gardiennage & Vidéosurveillance",
          description:
            "Présence sécuritaire 24h/24, accès contrôlé et caméras CCTV pour une tranquillité totale à Makepe.",
        },
        {
          key: "bedding",
          title: "Matelas Orthopédiques & Dressing",
          description:
            "Chambres climatisées avec literie orthopédique haut confort et grands dressings sur mesure.",
        },
        {
          key: "kitchen",
          title: "Cuisine Entièrement Équipée",
          description:
            "Réfrigérateur, micro-ondes, plaque de cuisson, bouilloire électrique et batterie de cuisine complète.",
        },
      ],
    },
    residences: {
      eyebrow: "Collection Makepe Haut Standing",
      title: "Nos Chambres, Studios & Appartements Meublés",
      subtitle:
        "Des espaces lumineux, calmes et prêts à vivre dès votre arrivée à l'aéroport de Douala. Tarifs transparents avec remises automatiques pour les séjours hebdomadaires et mensuels.",
      perNight: "/ nuit",
      upTo: "Jusqu'à",
      guestsWord: "personnes",
      selectBtn: "Sélectionner cette unité",
      selectedBtn: "Sélectionnée pour réservation",
      weeklyBadge: "7–20 nuits : -10% automatique",
      monthlyBadge: "21+ nuits : -20% automatique",
      rateNote: "Équivalent EUR calculé au taux fixe officiel (1 € = 655,957 XAF).",
    },
    diaspora: {
      eyebrow: "Conciergerie Diaspora & Corporate",
      title: "Un interlocuteur dédié en France et à Douala.",
      subtitle:
        "Vous préparez votre retour au Cameroun depuis Paris, Lyon, Bruxelles ou Genève ? Organisez votre appartement et votre accueil aéroport avant même l'embarquement.",
      cmCardTitle: "Réception Douala · Makepe",
      cmCardRole: "Accueil sur place, remises de clés 24h/24 & assistance",
      cmCardDesc:
        "Joignable à tout moment par appel ou WhatsApp pour visites, check-in tardif et conciergerie locale.",
      frCardTitle: "Ligne Directe France / Europe",
      frCardRole: "Réservations diaspora & paiements simplifiés",
      frCardDesc:
        "Échangez directement sur notre numéro français pour planifier vos séjours familiaux ou professionnels.",
      airportTitle: "Transfert Aéroport International de Douala (DLA)",
      airportDesc:
        "Sur demande lors de votre réservation, notre chauffeur partenaire vous accueille à la sortie du terminal et vous conduit directement à Résidence Tiffany Makepe.",
      whatsappBtn: "Écrire sur WhatsApp",
      callBtn: "Appeler",
    },
    booking: {
      eyebrow: "Réservation Directe · Sans Commission",
      title: "Réservez votre séjour court ou longue durée",
      subtitle:
        "Tarification instantanée avec remises automatiques (-10% dès 7 nuits, -20% dès 21 nuits). Recevez immédiatement votre référence officielle Résidence Tiffany.",
      unitLabel: "Type de résidence",
      checkInLabel: "Date d'arrivée",
      checkOutLabel: "Date de départ",
      guestsLabel: "Voyageurs",
      originLabel: "Provenance du voyageur",
      origins: {
        cameroon: "Cameroun",
        diaspora: "France / Europe (Diaspora)",
        international: "Autre / International",
      },
      airportLabel: "Demander un transfert Aéroport International de Douala (DLA)",
      airportHint: "Notre équipe confirmera votre horaire de vol sur WhatsApp.",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Jean-Marc Ndongo",
      phoneLabel: "Téléphone / WhatsApp (avec indicatif)",
      phonePlaceholder: "Ex. +33 6 12 34 56 78 ou +237 6 74 ...",
      emailLabel: "Adresse e-mail (optionnel)",
      emailPlaceholder: "vous@exemple.com",
      requestsLabel: "Précisions ou heure d'arrivée estimée (optionnel)",
      requestsPlaceholder: "Numéro de vol, lit bébé, check-in tardif, facture entreprise...",
      summaryTitle: "Récapitulatif du séjour",
      nightsLabel: "Durée du séjour",
      nightlyRateLabel: "Tarif de base",
      subtotalLabel: "Sous-total",
      discountLabel: "Remise long séjour",
      totalLabel: "Total estimé",
      eurApproxLabel: "Équivalent Euro",
      longStayHint: "Astuce : passez à 7 nuits pour -10% ou 21 nuits pour -20% immédiat.",
      submitBtn: "Confirmer la demande de réservation",
      submittingBtn: "Enregistrement sécurisé...",
      successBadge: "Demande enregistrée avec succès",
      successTitle: "Votre réservation est pré-enregistrée",
      successRefLabel: "Code de référence officiel",
      successDesc:
        "Finalisez immédiatement l'accueil ou le transfert aéroport en envoyant votre référence sur notre ligne WhatsApp Cameroun ou France.",
      whatsappCmBtn: "Confirmer sur WhatsApp Cameroun (+237)",
      whatsappFrBtn: "Confirmer sur WhatsApp France (+33)",
      newBookingBtn: "Faire une autre réservation",
      airportIncluded: "Transfert aéroport DLA demandé",
      errorFallback: "Impossible de finaliser la réservation. Veuillez vérifier vos informations.",
    },
    tracker: {
      eyebrow: "Suivi en Temps Réel",
      title: "Vérifiez le statut de votre réservation",
      subtitle:
        "Saisissez votre code de référence Résidence Tiffany pour consulter la confirmation, vos dates et vos options.",
      placeholder: "Ex. RTF-2026-301",
      searchBtn: "Rechercher",
      searchingBtn: "Vérification...",
      demoHint: "Référence de démonstration active : RTF-2026-301",
      notFound: "Aucune réservation trouvée pour ce code. Vérifiez la référence ou contactez la réception.",
      statusLabels: {
        pending: "En attente de confirmation",
        confirmed: "Confirmée",
        checked_in: "Arrivé / En séjour",
        completed: "Séjour terminé",
        cancelled: "Annulée",
      },
      fields: {
        guest: "Client",
        unit: "Résidence",
        dates: "Dates",
        nightsGuests: "Durée & Voyageurs",
        total: "Montant total",
        airport: "Transfert Aéroport",
        yes: "Demandé",
        no: "Non demandé",
        discountApplied: "Remise appliquée",
      },
    },
    contact: {
      eyebrow: "Emplacement & Contact Direct",
      title: "Au cœur de Makepe, quartier résidentiel prisé de Douala.",
      subtitle:
        "Située face à Tradex Rhône-Poulenc (Makepe Centre), Résidence Tiffany vous offre un accès rapide aux axes majeurs, restaurants, supermarchés et à l'aéroport.",
      addressLabel: "Adresse exacte",
      hoursLabel: "Horaires & Accueil",
      cmDeskLabel: "Réception Cameroun",
      frDeskLabel: "Ligne France / Diaspora",
      formTitle: "Envoyer un message à la direction",
      nameLabel: "Votre nom",
      phoneLabel: "Téléphone / WhatsApp",
      emailLabel: "E-mail (optionnel)",
      subjectLabel: "Objet",
      subjectPlaceholder: "Séjour mensuel, devis entreprise, visite...",
      messageLabel: "Votre message",
      messagePlaceholder: "Précisez vos dates, le nombre de personnes ou vos besoins spécifiques...",
      submitBtn: "Envoyer la demande",
      submittingBtn: "Envoi en cours...",
      successMsg:
        "Merci ! Votre message a bien été transmis à l'équipe Résidence Tiffany. Nous vous répondrons rapidement.",
      errorFallback: "Une erreur est survenue lors de l'envoi. Vous pouvez aussi nous joindre sur WhatsApp.",
    },
    footer: {
      tagline:
        "Résidence Meublée Haut Standing à Makepe Centre, Douala — confort orthopédique, autonomie 24h/24 et hospitalité soignée pour vos séjours d'affaires et de diaspora.",
      quickLinks: "Navigation",
      directLines: "Lignes Directes",
      rights: "Tous droits réservés.",
      adminPortal: "Portail Gestionnaire",
    },
  },
  en: {
    nav: {
      standards: "Standards",
      residences: "Residences",
      diaspora: "Diaspora & Corporate",
      reserve: "Book Stay",
      track: "Track Booking",
      contact: "Contact",
      admin: "Manager",
      bookCta: "Book Now",
    },
    hero: {
      badge: "Makepe Center · Opposite Tradex Rhône-Poulenc, Douala",
      titleLine1: "Architectural Furnished Living",
      titleLine2: "in the Heart of Douala.",
      subtitle:
        "Luxury serviced apartments and studios tailored for European diaspora homecomings, corporate assignments, and discerning families — backed by 24/7 power, borehole water, and guarded security.",
      primaryCta: "Book Your Stay",
      secondaryCta: "WhatsApp France / Cameroon",
      trustCaption: "24/7 Check-in & Guarded Security · Automatic 10% & 20% long-stay savings",
      stats: {
        autonomy: "100% Autonomous",
        autonomySub: "24/7 Backup Generator & Borehole",
        discount: "Up to 20% Off",
        discountSub: "Weekly (7+) & Monthly (21+) Stays",
        lines: "Dual Concierge",
        linesSub: "Direct Cameroon & France Lines",
      },
    },
    standards: {
      eyebrow: "Zero-Stress Douala Standards",
      title: "Engineered for uninterrupted comfort from arrival to departure.",
      subtitle:
        "We eliminate every daily uncertainty of staying in Douala with autonomous utilities, orthopedic bedding, and hotel-grade housekeeping.",
      items: [
        {
          key: "generator",
          title: "24/7 Backup Generator",
          description:
            "Automatic changeover power keeps air conditioning, lighting, and high-speed Wi-Fi running with zero blackout stress.",
        },
        {
          key: "water",
          title: "Borehole Water & Hot Showers",
          description:
            "Private on-site borehole guarantees continuous water pressure and hot water across every residence.",
        },
        {
          key: "media",
          title: "Smart TV, Canal+ & Fast Wi-Fi",
          description:
            "Modern living lounges equipped with Smart TVs, full Canal+ entertainment, and dependable work-ready Wi-Fi.",
        },
        {
          key: "security",
          title: "24/7 Guarded Security & CCTV",
          description:
            "Round-the-clock on-site security guards, controlled residence entry, and continuous CCTV monitoring.",
        },
        {
          key: "bedding",
          title: "Orthopedic Beds & Dressing",
          description:
            "Quiet air-conditioned suites appointed with orthopedic mattresses and spacious custom dressing closets.",
        },
        {
          key: "kitchen",
          title: "Fully Equipped Kitchens",
          description:
            "Full refrigerator, microwave, stove, electric kettle, and curated cookware for effortless home dining.",
        },
      ],
    },
    residences: {
      eyebrow: "Makepe Luxury Collection",
      title: "Furnished Rooms, Studios & Standing Apartments",
      subtitle:
        "Calm, sunlit residences move-in ready the moment you land in Douala. Transparent nightly pricing with automatic savings on weekly and monthly stays.",
      perNight: "/ night",
      upTo: "Up to",
      guestsWord: "guests",
      selectBtn: "Select This Residence",
      selectedBtn: "Selected for Booking",
      weeklyBadge: "7–20 nights: Automatic 10% off",
      monthlyBadge: "21+ nights: Automatic 20% off",
      rateNote: "EUR equivalent calculated at the official fixed peg (€1 = 655.957 XAF).",
    },
    diaspora: {
      eyebrow: "Diaspora & Corporate Concierge",
      title: "Direct human assistance in both France and Douala.",
      subtitle:
        "Planning your visit from Paris, Lyon, Brussels, or London? Coordinate your apartment, long-stay rate, and airport pickup before boarding your flight.",
      cmCardTitle: "Douala Reception · Makepe",
      cmCardRole: "On-site welcome, 24/7 key handover & local support",
      cmCardDesc:
        "Reach our Makepe team anytime via phone or WhatsApp for late arrivals, viewings, and in-stay assistance.",
      frCardTitle: "France / Europe Direct Line",
      frCardRole: "Diaspora reservations & seamless pre-arrival planning",
      frCardDesc:
        "Speak or message directly on our French mobile line to reserve family homecomings or executive stays.",
      airportTitle: "Douala International Airport (DLA) Transfer",
      airportDesc:
        "Request our vetted chauffeur during booking for seamless terminal meet-and-greet directly to Résidence Tiffany in Makepe Center.",
      whatsappBtn: "Message on WhatsApp",
      callBtn: "Call Direct",
    },
    booking: {
      eyebrow: "Direct Booking · Zero OTA Fees",
      title: "Reserve your short or extended stay",
      subtitle:
        "Instant pricing with automatic long-stay discounts (10% off 7+ nights, 20% off 21+ nights). Receive your official Résidence Tiffany booking code right away.",
      unitLabel: "Residence category",
      checkInLabel: "Check-in date",
      checkOutLabel: "Check-out date",
      guestsLabel: "Guests",
      originLabel: "Guest origin",
      origins: {
        cameroon: "Cameroon",
        diaspora: "France / Europe (Diaspora)",
        international: "Other / International",
      },
      airportLabel: "Request Douala International Airport (DLA) pickup transfer",
      airportHint: "Our concierge will confirm your flight number and arrival time on WhatsApp.",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Jean-Marc Ndongo",
      phoneLabel: "Phone / WhatsApp (with country code)",
      phonePlaceholder: "e.g. +33 6 12 34 56 78 or +237 6 74 ...",
      emailLabel: "Email address (optional)",
      emailPlaceholder: "you@example.com",
      requestsLabel: "Special requests or estimated arrival time (optional)",
      requestsPlaceholder: "Flight number, late check-in, corporate invoice, crib...",
      summaryTitle: "Stay summary",
      nightsLabel: "Length of stay",
      nightlyRateLabel: "Base rate",
      subtotalLabel: "Subtotal",
      discountLabel: "Long-stay discount",
      totalLabel: "Estimated total",
      eurApproxLabel: "Euro equivalent",
      longStayHint: "Tip: book 7+ nights for 10% off or 21+ nights for 20% off automatically.",
      submitBtn: "Confirm Reservation Request",
      submittingBtn: "Saving reservation...",
      successBadge: "Reservation logged successfully",
      successTitle: "Your stay request is registered",
      successRefLabel: "Official booking reference",
      successDesc:
        "Fast-track your key handover or airport transfer by sending your booking code to our Cameroon or France WhatsApp desk.",
      whatsappCmBtn: "Confirm via Cameroon WhatsApp (+237)",
      whatsappFrBtn: "Confirm via France WhatsApp (+33)",
      newBookingBtn: "Make another reservation",
      airportIncluded: "DLA Airport transfer requested",
      errorFallback: "Unable to complete your reservation. Please review the form details.",
    },
    tracker: {
      eyebrow: "Real-Time Lookup",
      title: "Track your reservation status",
      subtitle:
        "Enter your official Résidence Tiffany booking reference to inspect confirmation status, dates, and transfer notes.",
      placeholder: "e.g. RTF-2026-301",
      searchBtn: "Check Status",
      searchingBtn: "Checking...",
      demoHint: "Sample active booking code: RTF-2026-301",
      notFound: "No reservation found for that code. Please verify the reference or contact reception.",
      statusLabels: {
        pending: "Pending Confirmation",
        confirmed: "Confirmed",
        checked_in: "Checked In",
        completed: "Completed",
        cancelled: "Cancelled",
      },
      fields: {
        guest: "Guest",
        unit: "Residence",
        dates: "Dates",
        nightsGuests: "Stay & Guests",
        total: "Total Amount",
        airport: "Airport Transfer",
        yes: "Requested",
        no: "Not requested",
        discountApplied: "Discount Applied",
      },
    },
    contact: {
      eyebrow: "Location & Direct Concierge",
      title: "Prime Makepe Center, one of Douala's most sought-after residential hubs.",
      subtitle:
        "Located opposite Tradex Rhône-Poulenc (Makepe Center), Résidence Tiffany puts you minutes from main avenues, supermarkets, dining, and airport access.",
      addressLabel: "Exact address",
      hoursLabel: "Hours & Security",
      cmDeskLabel: "Cameroon Reception",
      frDeskLabel: "France / Diaspora Line",
      formTitle: "Send a direct inquiry",
      nameLabel: "Full name",
      phoneLabel: "Phone / WhatsApp",
      emailLabel: "Email (optional)",
      subjectLabel: "Subject",
      subjectPlaceholder: "Monthly lease, corporate stay, viewing...",
      messageLabel: "Your message",
      messagePlaceholder: "Share your preferred dates, party size, or corporate requirements...",
      submitBtn: "Send Inquiry",
      submittingBtn: "Sending...",
      successMsg:
        "Thank you! Your inquiry has been received by the Résidence Tiffany team. We will respond shortly.",
      errorFallback: "Something went wrong while sending your message. Please reach us via WhatsApp.",
    },
    footer: {
      tagline:
        "Luxury Furnished Apartments & Studios in Makepe Center, Douala — orthopedic comfort, 24/7 autonomous power & water, and attentive hospitality for diaspora and corporate travelers.",
      quickLinks: "Navigation",
      directLines: "Direct Concierge Lines",
      rights: "All rights reserved.",
      adminPortal: "Property Manager Portal",
    },
  },
};
