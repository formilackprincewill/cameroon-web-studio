import type { Locale } from "./catalog";

export interface Dictionary {
  nav: {
    pillars: string;
    catalog: string;
    book: string;
    track: string;
    location: string;
    admin: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustParking: string;
    trustFamily: string;
    trustAddress: string;
    cardCaption: string;
    cardHighlight: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      tag: string;
      title: string;
      desc: string;
      metric: string;
      kind: "appointment" | "academy" | "order";
      cta: string;
    }>;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      appointment: string;
      academy: string;
      order: string;
    };
    selectCta: string;
    kindLabels: {
      appointment: string;
      academy: string;
      order: string;
    };
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    serviceLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    qtyLabelAppointment: string;
    qtyLabelAcademy: string;
    qtyLabelOrder: string;
    profileLabel: string;
    profiles: {
      adult: string;
      child: string;
      duo: string;
      student: string;
    };
    deliveryLabel: string;
    deliveryPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTitle: string;
    summaryTotal: string;
    summaryServerNote: string;
    submitIdle: string;
    submitLoading: string;
    successTitle: string;
    successSubtitle: string;
    refLabel: string;
    whatsappCta: string;
    newBookingCta: string;
    copyRef: string;
    copied: string;
  };
  tracker: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    searchCta: string;
    searching: string;
    demoLabel: string;
    notFound: string;
    statusLabels: Record<string, string>;
    fields: {
      ref: string;
      client: string;
      service: string;
      schedule: string;
      amount: string;
      type: string;
    };
  };
  location: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    landmarkValue: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    amenitiesTitle: string;
    amenities: string[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabelForm: string;
    emailLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendIdle: string;
    sendLoading: string;
    sentSuccess: string;
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
    contactTitle: string;
    portalLink: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backHome: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinHint: string;
    unlockCta: string;
    unlocking: string;
    logoutCta: string;
    refreshCta: string;
    kpis: {
      totalRecords: string;
      confirmedRevenue: string;
      pendingCount: string;
      inquiriesCount: string;
    };
    filters: {
      all: string;
      appointment: string;
      academy: string;
      order: string;
    };
    recordsTitle: string;
    noRecords: string;
    inquiriesTitle: string;
    noInquiries: string;
    actions: {
      confirm: string;
      complete: string;
      cancel: string;
    };
    table: {
      ref: string;
      client: string;
      service: string;
      schedule: string;
      amount: string;
      status: string;
      actions: string;
    };
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  fr: {
    nav: {
      pillars: "L'Institut",
      catalog: "Tarifs & Soins",
      book: "Réserver",
      track: "Suivi RDV",
      location: "Akwa & Contact",
      admin: "Portail Institut",
      cta: "Prendre RDV",
    },
    hero: {
      eyebrow:
        "Avenue King Akwa · Face Le Glacier Moderne, Douala · Institut, Spa, Formation & Cosmétiques",
      titleLine1: "L'art du soin, du spa & de la beauté",
      titleAccent: "au cœur d'Akwa.",
      subtitle:
        "Maison de beauté complète à Douala : soins visage éclat, rituels hammam & massages relaxants, maquillage professionnel, académie certifiante d'esthétique et coffrets cosmétiques livrés chez vous.",
      primaryCta: "Réserver un soin ou s'inscrire",
      secondaryCta: "Découvrir les tarifs XAF",
      trustParking: "Parking sécurisé sur place",
      trustFamily: "Adultes & enfants bienvenus",
      trustAddress: "Quartier Émilie Saker · Face Le Glacier Moderne",
      cardCaption: "Reine Blanche Officiel · Douala",
      cardHighlight: "Soins dès 3 000 XAF · Ouvert 7j/7 sur RDV",
    },
    pillars: {
      eyebrow: "Trois univers d'excellence",
      title: "Un sanctuaire beauté, une académie et une boutique cosmétiques",
      subtitle:
        "Chaque visite chez Reine Blanche Akwa conjugue savoir-faire esthétique, produits sélectionnés et accueil chaleureux pour toute la famille.",
      items: [
        {
          tag: "01 · Spa & Institut",
          title: "Soins Visage, Hammam, Massage & Beauté Globale",
          desc: "Soins visage éclat, hammam traditionnel & gommage douceur, massages relaxants, maquillage événement, manucure, pédicure, extensions de cils, microblading et coiffure mixte.",
          metric: "À partir de 3 000 XAF",
          kind: "appointment",
          cta: "Voir les soins",
        },
        {
          tag: "02 · Académie Esthétique",
          title: "Formation Certifiante Esthétique, Spa & Maquillage",
          desc: "Formez-vous aux métiers de la beauté directement en cabine professionnelle à Akwa avec nos formatrices expérimentées et repartez certifiée.",
          metric: "Inscription 50 000 XAF",
          kind: "academy",
          cta: "S'inscrire à l'académie",
        },
        {
          tag: "03 · Boutique Cosmétiques",
          title: "Coffrets Cosmétiques Éclat & Livraison Douala",
          desc: "Prolongez les bienfaits de l'institut chez vous grâce à nos coffrets soins éclat visage et corps, disponibles au comptoir d'Akwa ou livrés en 24h à Douala.",
          metric: "Coffret 20 000 XAF",
          kind: "order",
          cta: "Commander un coffret",
        },
      ],
    },
    catalog: {
      eyebrow: "Carte officielle & Tarifs XAF",
      title: "Prestations, Formations & Cosmétiques",
      subtitle:
        "Tarifs transparents en Francs CFA calculés automatiquement. Cliquez sur une prestation pour la sélectionner dans notre moteur de réservation.",
      tabs: {
        all: "Tout voir",
        appointment: "Spa & Beauté",
        academy: "Formation",
        order: "Cosmétiques",
      },
      selectCta: "Choisir & Réserver",
      kindLabels: {
        appointment: "Rendez-vous Institut",
        academy: "Inscription Académie",
        order: "Commande Cosmétiques",
      },
    },
    booking: {
      eyebrow: "Réservation, Inscription & Commande",
      title: "Réservez votre moment chez Reine Blanche",
      subtitle:
        "Recevez instantanément votre référence officielle RBO-2026 et confirmez en un clic sur WhatsApp avec notre réception d'Akwa.",
      serviceLabel: "Prestation, formation ou coffret souhaité",
      nameLabel: "Nom complet",
      namePlaceholder: "Ex. Clarisse Mballa",
      phoneLabel: "Téléphone / WhatsApp",
      phonePlaceholder: "+237 6 XX XX XX XX",
      emailLabel: "E-mail (optionnel)",
      emailPlaceholder: "clarisse@exemple.cm",
      dateLabel: "Date souhaitée",
      timeLabel: "Créneau horaire",
      qtyLabelAppointment: "Nombre de personnes",
      qtyLabelAcademy: "Nombre de places",
      qtyLabelOrder: "Quantité de coffrets",
      profileLabel: "Profil client",
      profiles: {
        adult: "Adulte",
        child: "Enfant / Junior",
        duo: "Duo / Famille",
        student: "Étudiant(e) Académie",
      },
      deliveryLabel: "Quartier de livraison Douala (ou retrait Akwa)",
      deliveryPlaceholder: "Ex. Bonapriso, Bonamoussadi, Akwa (Retrait)",
      notesLabel: "Précisions ou préférences (optionnel)",
      notesPlaceholder:
        "Ex. Type de peau, coiffure enfant, préférence horaire ou adresse précise...",
      summaryTitle: "Récapitulatif tarifaire officiel",
      summaryTotal: "Montant total estimé",
      summaryServerNote:
        "Tarif vérifié côté serveur en XAF · Paiement à l'institut, Orange Money / MTN MoMo ou à la livraison.",
      submitIdle: "Confirmer ma demande",
      submitLoading: "Enregistrement en cours...",
      successTitle: "Demande enregistrée avec succès",
      successSubtitle:
        "Votre dossier est enregistré dans notre système Reine Blanche Akwa. Cliquez ci-dessous pour prévenir notre équipe sur WhatsApp.",
      refLabel: "Votre référence de suivi",
      whatsappCta: "Confirmer sur WhatsApp (+237 6 99 60 59 29)",
      newBookingCta: "Nouvelle réservation",
      copyRef: "Copier",
      copied: "Copié !",
    },
    tracker: {
      eyebrow: "Suivi en direct",
      title: "Vérifiez le statut de votre rendez-vous ou commande",
      subtitle:
        "Saisissez votre référence RBO-2026-XXXX pour consulter la confirmation en temps réel.",
      inputPlaceholder: "Ex. RBO-2026-2701",
      searchCta: "Vérifier",
      searching: "Recherche...",
      demoLabel: "Essayer la référence démo :",
      notFound:
        "Aucune réservation trouvée avec cette référence. Vérifiez le code ou contactez-nous sur WhatsApp.",
      statusLabels: {
        pending: "En attente de confirmation",
        confirmed: "Confirmé par l'institut",
        completed: "Prestation terminée",
        cancelled: "Annulé",
      },
      fields: {
        ref: "Référence",
        client: "Client(e)",
        service: "Prestation",
        schedule: "Date & Créneau",
        amount: "Montant XAF",
        type: "Catégorie",
      },
    },
    location: {
      eyebrow: "Nous trouver à Akwa, Douala",
      title: "Quartier Émilie Saker, Avenue King Akwa",
      subtitle:
        "Situé directement en face du Glacier Moderne, avec parking sécurisé et accueil dédié aux adultes comme aux enfants.",
      addressLabel: "Adresse exacte",
      addressValue: "Quartier Émilie Saker, Avenue King Akwa, Douala, Cameroun",
      landmarkValue: "Point de repère : Directement en face de Le Glacier Moderne",
      hoursLabel: "Horaires d'ouverture",
      hoursValue: "Lundi – Samedi : 08h30 – 20h00 · Dimanche : 11h00 – 19h00",
      phoneLabel: "WhatsApp & Réservations",
      amenitiesTitle: "Confort & Accueil sur place",
      amenities: [
        "Parking sécurisé réservé à la clientèle",
        "Adultes & enfants chaleureusement accueillis",
        "Cabines spa, hammam & salon coiffure mixte climatisés",
        "Livraison express des coffrets cosmétiques partout à Douala",
      ],
      formTitle: "Écrire à la conciergerie Reine Blanche",
      formSubtitle:
        "Question sur un forfait mariage, la prochaine rentrée académie ou une livraison cosmétiques ? Laissez-nous un message.",
      nameLabel: "Votre nom",
      phoneLabelForm: "Votre téléphone / WhatsApp",
      emailLabel: "Votre e-mail (optionnel)",
      subjectLabel: "Objet",
      subjectPlaceholder: "Ex. Devis maquillage mariée / Rentrée formation",
      messageLabel: "Votre message",
      messagePlaceholder: "Décrivez votre besoin, date souhaitée ou question...",
      sendIdle: "Envoyer mon message",
      sendLoading: "Envoi en cours...",
      sentSuccess:
        "Merci ! Votre message a bien été transmis à l'équipe Reine Blanche Akwa.",
    },
    footer: {
      tagline:
        "Institut de Beauté, Day Spa, Académie d'Esthétique & Boutique Cosmétiques — Avenue King Akwa, face Le Glacier Moderne, Douala.",
      rights: "Tous droits réservés.",
      quickLinks: "Navigation",
      contactTitle: "Contact & Accès",
      portalLink: "Accès Portail Institut (/admin)",
    },
    admin: {
      eyebrow: "Espace Direction · Reine Blanche Akwa",
      title: "Portail de Gestion de l'Institut",
      subtitle:
        "Suivez en temps réel les rendez-vous spa, les inscriptions à l'académie, les commandes cosmétiques et les messages clients.",
      backHome: "Retour au site public",
      pinLabel: "Code PIN Direction",
      pinPlaceholder: "Entrez le code PIN",
      pinHint: "Code PIN Démo : 2370",
      unlockCta: "Accéder au portail",
      unlocking: "Vérification...",
      logoutCta: "Verrouiller",
      refreshCta: "Actualiser",
      kpis: {
        totalRecords: "Total dossiers",
        confirmedRevenue: "Chiffre validé (XAF)",
        pendingCount: "En attente",
        inquiriesCount: "Messages reçus",
      },
      filters: {
        all: "Tous",
        appointment: "Rendez-vous Spa",
        academy: "Académie",
        order: "Cosmétiques",
      },
      recordsTitle: "Réservations, Inscriptions & Commandes",
      noRecords: "Aucun dossier dans cette catégorie pour le moment.",
      inquiriesTitle: "Boîte de réception Conciergerie",
      noInquiries: "Aucun message client reçu pour le moment.",
      actions: {
        confirm: "Confirmer",
        complete: "Terminer",
        cancel: "Annuler",
      },
      table: {
        ref: "Référence",
        client: "Client",
        service: "Prestation / Catégorie",
        schedule: "Date",
        amount: "Montant",
        status: "Statut",
        actions: "Actions",
      },
    },
  },
  en: {
    nav: {
      pillars: "The Institute",
      catalog: "Menu & XAF Rates",
      book: "Book Now",
      track: "Track Booking",
      location: "Akwa & Contact",
      admin: "Institute Portal",
      cta: "Book a Visit",
    },
    hero: {
      eyebrow:
        "Avenue King Akwa · Opposite Le Glacier Moderne, Douala · Beauty Institute, Spa, Academy & Cosmetics",
      titleLine1: "The art of spa, beauty & aesthetics",
      titleAccent: "in the heart of Akwa.",
      subtitle:
        "Douala's complete beauty house: radiance facials, aromatic hammam & relaxing massages, editorial makeup, certified aesthetics academy, and glow cosmetics delivered across Douala.",
      primaryCta: "Book a Treatment or Enroll",
      secondaryCta: "Explore XAF Menu",
      trustParking: "Secure on-site parking",
      trustFamily: "Adults & children welcome",
      trustAddress: "Émilie Saker Quarter · Across from Le Glacier Moderne",
      cardCaption: "Reine Blanche Officiel · Douala",
      cardHighlight: "Treatments from 3,000 XAF · Open 7 days",
    },
    pillars: {
      eyebrow: "Three pillars of beauty excellence",
      title: "A luxury day spa, certified academy & curated cosmetics boutique",
      subtitle:
        "Every visit to Reine Blanche Akwa blends Parisian-inspired precision, curated skincare, and warm hospitality for adults and children alike.",
      items: [
        {
          tag: "01 · Spa & Beauty Institute",
          title: "Facials, Hammam, Massage & Complete Beauty",
          desc: "Radiance facials, traditional hammam & body scrubs, relaxing massages, event makeup, manicure, pedicure, lash extensions, microblading, and unisex hair styling.",
          metric: "Starting from 3,000 XAF",
          kind: "appointment",
          cta: "Browse treatments",
        },
        {
          tag: "02 · Aesthetics Academy",
          title: "Certified Aesthetics, Spa & Makeup Training",
          desc: "Train hands-on inside our active Akwa beauty institute with experienced educators and graduate with a recognized aesthetics & spa certificate.",
          metric: "50,000 XAF Enrollment",
          kind: "academy",
          cta: "Apply to Academy",
        },
        {
          tag: "03 · Cosmetics Boutique",
          title: "Radiance Cosmetics Box & Douala Delivery",
          desc: "Extend your institute glow at home with our signature face & body cosmetics boxes — available for Akwa boutique pickup or 24h Douala delivery.",
          metric: "20,000 XAF Gift Box",
          kind: "order",
          cta: "Order Cosmetics Box",
        },
      ],
    },
    catalog: {
      eyebrow: "Official Menu & XAF Tariffs",
      title: "Spa Treatments, Academy & Cosmetics",
      subtitle:
        "Transparent CFA Franc pricing verified server-side. Select any service below to pre-fill our instant booking and enrollment engine.",
      tabs: {
        all: "All Offerings",
        appointment: "Spa & Beauty",
        academy: "Academy",
        order: "Cosmetics",
      },
      selectCta: "Select & Book",
      kindLabels: {
        appointment: "Institute Appointment",
        academy: "Academy Enrollment",
        order: "Cosmetics Order",
      },
    },
    booking: {
      eyebrow: "Booking, Enrollment & Orders",
      title: "Reserve your Reine Blanche experience",
      subtitle:
        "Receive an instant official RBO-2026 reference and confirm in one tap via WhatsApp with our Akwa front desk.",
      serviceLabel: "Selected treatment, academy track, or cosmetics box",
      nameLabel: "Full name",
      namePlaceholder: "e.g. Clarisse Mballa",
      phoneLabel: "Phone / WhatsApp",
      phonePlaceholder: "+237 6 XX XX XX XX",
      emailLabel: "Email (optional)",
      emailPlaceholder: "clarisse@example.cm",
      dateLabel: "Preferred date",
      timeLabel: "Preferred time",
      qtyLabelAppointment: "Number of guests",
      qtyLabelAcademy: "Number of seats",
      qtyLabelOrder: "Number of boxes",
      profileLabel: "Guest profile",
      profiles: {
        adult: "Adult",
        child: "Child / Junior",
        duo: "Duo / Family",
        student: "Academy Student",
      },
      deliveryLabel: "Douala delivery neighborhood (or Akwa pickup)",
      deliveryPlaceholder: "e.g. Bonapriso, Bonamoussadi, Akwa (Pickup)",
      notesLabel: "Special notes or preferences (optional)",
      notesPlaceholder:
        "e.g. Skin type, child haircut, preferred stylist, or delivery landmark...",
      summaryTitle: "Official XAF Tariff Summary",
      summaryTotal: "Server-verified total",
      summaryServerNote:
        "Authoritative XAF pricing verified on server · Pay at the institute, Orange Money / MTN MoMo, or upon Douala delivery.",
      submitIdle: "Confirm Request",
      submitLoading: "Submitting...",
      successTitle: "Request confirmed in our system",
      successSubtitle:
        "Your booking is saved at Reine Blanche Akwa. Tap below to notify our reception directly on WhatsApp.",
      refLabel: "Your tracking reference",
      whatsappCta: "Confirm on WhatsApp (+237 6 99 60 59 29)",
      newBookingCta: "Make another booking",
      copyRef: "Copy",
      copied: "Copied!",
    },
    tracker: {
      eyebrow: "Live Status Tracker",
      title: "Track your appointment, enrollment, or delivery",
      subtitle:
        "Enter your RBO-2026-XXXX reference code to view live confirmation status from our Akwa front desk.",
      inputPlaceholder: "e.g. RBO-2026-2701",
      searchCta: "Check Status",
      searching: "Checking...",
      demoLabel: "Try demo reference:",
      notFound:
        "No record found with that reference code. Please verify the number or reach out on WhatsApp.",
      statusLabels: {
        pending: "Pending Confirmation",
        confirmed: "Confirmed by Institute",
        completed: "Completed",
        cancelled: "Cancelled",
      },
      fields: {
        ref: "Reference",
        client: "Guest",
        service: "Service",
        schedule: "Date & Time",
        amount: "Amount XAF",
        type: "Category",
      },
    },
    location: {
      eyebrow: "Visit Us in Akwa, Douala",
      title: "Quartier Émilie Saker, Avenue King Akwa",
      subtitle:
        "Located directly across from Le Glacier Moderne with secure private parking and dedicated care for adults and children.",
      addressLabel: "Street Address",
      addressValue: "Quartier Émilie Saker, Avenue King Akwa, Douala, Cameroon",
      landmarkValue: "Landmark: Directly opposite Le Glacier Moderne",
      hoursLabel: "Opening Hours",
      hoursValue: "Monday – Saturday: 8:30 AM – 8:00 PM · Sunday: 11:00 AM – 7:00 PM",
      phoneLabel: "WhatsApp & Bookings",
      amenitiesTitle: "On-Site Comfort & Amenities",
      amenities: [
        "Secure private parking for institute guests",
        "Adults & children warmly welcomed",
        "Air-conditioned spa suites, hammam & unisex hair salon",
        "Express Douala delivery for all cosmetics boxes",
      ],
      formTitle: "Message Reine Blanche Concierge",
      formSubtitle:
        "Questions about bridal packages, upcoming academy intakes, or cosmetics delivery? Send us a direct note.",
      nameLabel: "Your name",
      phoneLabelForm: "Your phone / WhatsApp",
      emailLabel: "Your email (optional)",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g. Bridal makeup quote / Academy intake",
      messageLabel: "Your message",
      messagePlaceholder: "Share your request, preferred date, or question...",
      sendIdle: "Send Inquiry",
      sendLoading: "Sending...",
      sentSuccess:
        "Thank you! Your message has been received by the Reine Blanche Akwa concierge team.",
    },
    footer: {
      tagline:
        "Beauty Institute, Day Spa, Aesthetics Academy & Cosmetics Shop — Avenue King Akwa, opposite Le Glacier Moderne, Douala.",
      rights: "All rights reserved.",
      quickLinks: "Explore",
      contactTitle: "Contact & Visit",
      portalLink: "Institute Portal (/admin)",
    },
    admin: {
      eyebrow: "Management Space · Reine Blanche Akwa",
      title: "Institute Management Portal",
      subtitle:
        "Monitor spa appointments, academy enrollments, cosmetics orders, and client concierge inquiries in real time.",
      backHome: "Back to public site",
      pinLabel: "Management PIN",
      pinPlaceholder: "Enter PIN code",
      pinHint: "Demo PIN Code: 2370",
      unlockCta: "Unlock Portal",
      unlocking: "Verifying...",
      logoutCta: "Lock Portal",
      refreshCta: "Refresh",
      kpis: {
        totalRecords: "Total Records",
        confirmedRevenue: "Confirmed Revenue (XAF)",
        pendingCount: "Pending Review",
        inquiriesCount: "Concierge Inquiries",
      },
      filters: {
        all: "All",
        appointment: "Spa Appointments",
        academy: "Academy",
        order: "Cosmetics",
      },
      recordsTitle: "Bookings, Enrollments & Cosmetics Orders",
      noRecords: "No records found in this category yet.",
      inquiriesTitle: "Concierge Inquiries Inbox",
      noInquiries: "No client inquiries received yet.",
      actions: {
        confirm: "Confirm",
        complete: "Complete",
        cancel: "Cancel",
      },
      table: {
        ref: "Reference",
        client: "Client",
        service: "Service / Stream",
        schedule: "Date",
        amount: "Amount",
        status: "Status",
        actions: "Actions",
      },
    },
  },
};
