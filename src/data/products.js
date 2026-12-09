export const products = [
  {
    slug: "boostcamp",
    name: "BoostCamp",
    shortDesc: "ERP camp de vie & logistique",
    category: "ERP Camp de Vie",
    heroTitleBefore: "Maîtrisez votre",
    heroTitleHighlight: "camp de vie",
    tagline: "Hébergement, résidents, voyages JMP et assistant IA sur une plateforme unique.",
    logo: "/images/products/logos/boostcamp-app.png",
    logoDarkBg: false,
    heroImage: "/images/products/boostcamp/dashboard.jpg",
    features: [
      { icon: "dashboard", title: "Tableau de bord live", description: "Personnel présent, lits occupés, voyages en cours et ventes en un coup d'œil." },
      { icon: "calendar_month", title: "Planning Gantt Chambres", description: "Réservations par chambre et lit avec filtres par entreprise et statut." },
      { icon: "directions_bus", title: "Voyages & JMP", description: "Véhicules, trajets, checkpoints et suivi des passagers présents ou absents." },
      { icon: "badge", title: "Profils d'hôtes & QR", description: "Fiches résidents/visiteurs complètes avec QR Code unique et facturation." },
      { icon: "inventory_2", title: "Actifs & Services", description: "Suivi des équipements, maintenances du camp et ventes encaissées." },
      { icon: "auto_awesome", title: "Assistant IA intégré", description: "Interrogez vos données en langage naturel et agissez avec confirmation." }
    ],
    versions: [
      {
        name: "Lite", priceMonthly: 75000,
        badge: "Essentiel",
        subtitle: "Petites bases-vie & chantiers",
        features: [
          "Planning Gantt chambres & lits",
          "Fiches résidents avec QR Code",
          "Rapports d'occupation PDF",
          "Interface bilingue FR / EN"
        ]
      },
      {
        name: "Pro", priceMonthly: 150000,
        badge: "Populaire",
        featured: true,
        subtitle: "Sites miniers & industriels",
        features: [
          "Tout BoostCamp Lite",
          "Module Voyages & JMP complet",
          "Gestion actifs, services & ventes",
          "Facturation client automatisée"
        ]
      },
      {
        name: "Enterprise + IA", priceMonthly: 290000,
        badge: "Multi-sites",
        subtitle: "Groupes & opérations multi-sites",
        features: [
          "Tout BoostCamp Pro",
          "Assistant IA BoostCamp intégré",
          "Multi-sites & multi-serveurs",
          "Audit, licences & API ERP"
        ]
      }
    ],
    screenshots: [
      {
        shortTitle: "Tableau de bord",
        title: "Vue d'ensemble & synthèse opérationnelle",
        description: "Effectifs présents, occupation des lits, voyages JMP et séjours récents.",
        image: "/images/products/boostcamp/dashboard.jpg"
      },
      {
        shortTitle: "Voyages & JMP",
        title: "Registre des Voyages & JMP",
        description: "Suivi des véhicules, trajets prévus, passagers et impression du registre.",
        image: "/images/products/boostcamp/voyages-jmp.png"
      },
      {
        shortTitle: "Planning Gantt",
        title: "Planning Gantt des réservations",
        description: "Affectation visuelle mensuelle par chambre/lit sans conflit.",
        image: "/images/products/boostcamp/chambres-gantt.png"
      },
      {
        shortTitle: "Profil d'hôte",
        title: "Fiche résident & QR Code",
        description: "Identité, affectation entreprise/chambre, QR Code et facturation.",
        image: "/images/products/boostcamp/profil-hote.jpg"
      },
      {
        shortTitle: "Assistant IA",
        title: "Assistant IA BoostCamp",
        description: "Analyse instantanée de vos données et actions guidées.",
        image: "/images/products/boostcamp/assistant-ia.png"
      },
      {
        shortTitle: "Connexion",
        title: "Portail multi-serveurs FR / EN",
        description: "Accès sécurisé avec choix du site et de la langue.",
        image: "/images/products/boostcamp/connexion.jpg"
      }
    ],
    downloads: [
      {
        label: "BoostCamp v1.1.3 (Windows 64-bit)",
        tag: "Dernière version",
        meta: "Installateur Setup • 20,1 Mo",
        url: "/downloads/BoostCamp-Setup-1.1.3.exe",
        fileName: "BoostCamp-Setup-1.1.3.exe"
      },
      {
        label: "BoostCamp Portable (Windows)",
        tag: "Version stable",
        meta: "Exécutable direct • 16,7 Mo",
        url: "/downloads/Boostcamp.exe",
        fileName: "Boostcamp.exe"
      }
    ],
    sectors: ["Mines", "Pétrole & Gaz", "Grands Chantiers", "Bases-vie"]
  },
  {
    slug: "promed",
    name: "Promed",
    shortDesc: "Solutions biomédicales, logiciels & bornes",
    category: "Santé & HSE",
    heroTitleBefore: "Des consultations",
    heroTitleHighlight: "mieux organisées",
    tagline: "Dossiers patients, cartographie des pathologies, visites médicales et pharmacie.",
    logo: "/images/products/logos/promed.jpg",
    logoDarkBg: true,
    heroImage: "/images/promed/dashboard.jpg",
    features: [
      { icon: "monitor_heart", title: "Cartographie pathologies", description: "Silhouette anatomique interactive par système et courbes d'évolution." },
      { icon: "medical_services", title: "Consultations Live", description: "Saisie rapide, spécialités, médecins, actes et empreinte biométrique." },
      { icon: "local_hospital", title: "Soins, MEO & Évacuations", description: "Soins infirmiers, hospitalisations, analyses et évacuations sanitaires." },
      { icon: "vaccines", title: "Visites & Vaccinations", description: "Planification par département, progression live et rapports HSE." },
      { icon: "medication", title: "Pharmacie & Stocks", description: "Suivi des dispensations, entrées/sorties et alertes de péremption." },
      { icon: "picture_as_pdf", title: "Rapports PDF & Multi-sites", description: "Bilans Camp / Hors camp en un clic et interface bilingue FR / EN." }
    ],
    versions: [
      {
        name: "Promed Lite", priceMonthly: 65000,
        badge: "Nouveau",
        subtitle: "Infirmeries de sites & cabinets",
        features: [
          "Cartographie des pathologies",
          "Dossiers patients & consultations Live",
          "Suivi des visites médicales",
          "Rapports PDF & bilingue FR / EN"
        ]
      },
      {
        name: "Promed GCME", priceMonthly: 140000,
        badge: "Populaire",
        featured: true,
        subtitle: "Centres médicaux & cliniques",
        features: [
          "Tout Promed Lite",
          "Soins infirmiers, MEO & analyses",
          "Pharmacie & vaccinations",
          "Évacuations sanitaires & biométrie"
        ]
      },
      {
        name: "Promed Enterprise", priceMonthly: 260000,
        badge: "Multi-sites",
        subtitle: "Groupes miniers & réseaux santé",
        features: [
          "Tout Promed GCME",
          "Déploiement multi-sites sécurisé",
          "Supervision consolidée Camp / Hors camp",
          "Audit, licences & intégration RH/HSE"
        ]
      }
    ],
    screenshots: [
      {
        shortTitle: "Tableau de bord",
        title: "Cartographie interactive des pathologies",
        description: "Suivi visuel par organe/système, courbes mensuelles et export PDF.",
        image: "/images/promed/dashboard.jpg"
      },
      {
        shortTitle: "Consultations",
        title: "Consultations & Admissions Live",
        description: "Répertoire patients, spécialités, actes médicaux et biométrie.",
        image: "/images/promed/consultations.jpg"
      },
      {
        shortTitle: "Visites médicales",
        title: "Visites médicales & Examens HSE",
        description: "Suivi par employé et département avec progression en temps réel.",
        image: "/images/promed/visites.png"
      },
      {
        shortTitle: "Connexion",
        title: "Portail sécurisé FR / EN",
        description: "Accès bilingue et connexion multi-serveurs par site.",
        image: "/images/promed/connexion.jpg"
      }
    ],
    downloads: [
      {
        label: "Promed Lite v2.2.7 (Windows 64-bit)",
        tag: "Dernière version",
        meta: "Installateur Setup • 27,5 Mo",
        url: "/downloads/promedlte_setup_v2.2.7.exe",
        fileName: "promedlte_setup_v2.2.7.exe"
      },
      {
        label: "Promed Lite v2.2.0 (Windows 64-bit)",
        tag: "Version stable",
        meta: "Installateur Setup • 27,2 Mo",
        url: "/downloads/promedlte_setup_v2.2.0.exe",
        fileName: "promedlte_setup_v2.2.0.exe"
      }
    ],
    sectors: ["Cliniques", "Sites Miniers", "Industrie & HSE", "Entreprises"]
  },
  {
    slug: "syspoint",
    name: "SysPoint",
    shortDesc: "Pointage biométrique & contrôle d'accès",
    category: "Sécurité & Accès",
    heroTitleBefore: "Contrôle d'accès &",
    heroTitleHighlight: "pointage live",
    tagline: "Pointage biométrique, suivi visiteurs, accès portes RFID et assistant IA.",
    logo: "/images/products/logos/syspoint.png",
    logoDarkBg: true,
    heroImage: "/images/products/syspoint/dashboard.jpg",
    features: [
      { icon: "space_dashboard", title: "Supervision temps réel", description: "Employés, visiteurs et accès portes réunis avec alertes instantanées." },
      { icon: "fingerprint", title: "Pointage biométrique", description: "Check-in/out par empreinte ou badge, retards, absences et règles horaires." },
      { icon: "door_front", title: "Accès Portes & Remote Unlock", description: "Contrôle RFID par zone et déverrouillage à distance par superviseur." },
      { icon: "person_pin_circle", title: "Gestion des Visiteurs", description: "Visites planifiées, entrées/sorties et traçabilité complète sur site." },
      { icon: "router", title: "Équipements connectés", description: "Pilotage centralisé des terminaux biométriques et tourniquets." },
      { icon: "auto_awesome", title: "Assistant IA SysPoint", description: "Retards du jour, résumés et accès refusés en une question." }
    ],
    versions: [
      {
        name: "Attendance", priceMonthly: 45000,
        badge: "Essentiel",
        subtitle: "PME, bureaux & agences",
        features: [
          "Pointage biométrique temps réel",
          "Règles horaires, retards & absences",
          "Fiches employés & filtres",
          "Feuilles de présence PDF"
        ]
      },
      {
        name: "Access & Visitors", priceMonthly: 95000,
        badge: "Populaire",
        featured: true,
        subtitle: "Entreprises & sites sécurisés",
        features: [
          "Tout SysPoint Attendance",
          "Contrôle d'accès portes RFID",
          "Déverrouillage à distance",
          "Module Visiteurs & alertes live"
        ]
      },
      {
        name: "Enterprise + IA", priceMonthly: 290000,
        badge: "Multi-sites",
        subtitle: "Sièges, banques & industries",
        features: [
          "Tout Access & Visitors",
          "Assistant IA SysPoint intégré",
          "Supervision multi-sites",
          "Journaux d'audit & API Paie/RH"
        ]
      }
    ],
    screenshots: [
      {
        shortTitle: "Tableau de bord",
        title: "Vue temps réel Présence & Sécurité",
        description: "Employés, visiteurs, accès portes et flux de notifications live.",
        image: "/images/products/syspoint/dashboard.jpg"
      },
      {
        shortTitle: "Pointage",
        title: "Pointage Employés Biométrique",
        description: "Suivi live des entrées/sorties, retards et règles de présence.",
        image: "/images/products/syspoint/pointage.png"
      },
      {
        shortTitle: "Accès Portes",
        title: "Contrôle d'Accès & Remote Unlock",
        description: "Badges RFID, accès refusés et déverrouillage à distance.",
        image: "/images/products/syspoint/acces-portes.jpg"
      },
      {
        shortTitle: "Assistant IA",
        title: "Assistant IA SysPoint",
        description: "Questions rapides sur les retards, visites et alertes d'accès.",
        image: "/images/products/syspoint/assistant-ia.png"
      }
    ],
    downloads: [
      {
        label: "SysPoint v3.0.3 (Windows 64-bit)",
        tag: "Dernière stable",
        meta: "Installateur Setup • 21,2 Mo",
        url: "/downloads/SysPoint-Setup-3.0.3.exe",
        fileName: "SysPoint-Setup-3.0.3.exe"
      }
    ],
    sectors: ["Sièges Sociaux", "Sites Industriels", "Banques", "Zones Sécurisées"]
  },
  {
    slug: "fueltrack",
    name: "FuelTrack",
    shortDesc: "Gestion stations-service, pompes & cuves",
    category: "Stations-Service & Pompes",
    heroTitleBefore: "Pilotez vos",
    heroTitleHighlight: "stations & pompes",
    tagline: "Télé-relève des pompes en temps réel, jaugeage électronique des cuves, gestion des shifts et réconciliation des ventes.",
    logo: "/images/products/logos/fueltrack.svg",
    logoDarkBg: false,
    heroImage: "/images/products/fueltrack/station-skid.jpg",
    features: [
      { icon: "local_gas_station", title: "Contrôle des pompes en direct", description: "Télé-relève automatique des index, litres distribués et montants par pistolet." },
      { icon: "water_drop", title: "Jaugeage électronique des cuves", description: "Suivi continu des niveaux gasoil/super, livraisons citernes et alertes de seuil." },
      { icon: "badge", title: "Gestion des pompistes & shifts", description: "Ouverture et clôture de quarts, suivi des encaissements et tickets par pompiste." },
      { icon: "gpp_maybe", title: "Réconciliation & anti-fraude", description: "Détection automatique des écarts cuves/pompes, fuites et soutirages anormaux." },
      { icon: "receipt_long", title: "Cartes clients & bons carburant", description: "Gestion des comptes prépayés, badges RFID clients et facturation entreprise." },
      { icon: "hub", title: "Supervision multi-stations", description: "Tableau de bord centralisé pour piloter l'ensemble de votre réseau à distance." }
    ],
    versions: [
      {
        name: "Station Essentiel", priceMonthly: 45000,
        badge: "Essentiel",
        subtitle: "Station-service indépendante",
        features: [
          "Télé-relève des pompes & pistolets",
          "Gestion des shifts et clôtures journalières",
          "Suivi des encaissements & ventes",
          "Rapports journaliers PDF / Excel"
        ]
      },
      {
        name: "Station Pro", priceMonthly: 95000,
        badge: "Populaire",
        featured: true,
        subtitle: "Stations à fort débit & dépôts",
        features: [
          "Tout Station Essentiel",
          "Jaugeage électronique des cuves en direct",
          "Réconciliation automatique stocks / ventes",
          "Cartes clients & bons carburant RFID"
        ]
      },
      {
        name: "Réseau Multi-Stations", priceMonthly: 210000,
        badge: "Entreprise",
        subtitle: "Réseaux pétroliers & distributeurs",
        features: [
          "Tout Station Pro",
          "Supervision consolidée multi-stations",
          "Alertes anomalies & rupture de stock",
          "Interconnexion comptable & API Finira"
        ]
      }
    ],
    screenshots: [
      {
        shortTitle: "Station & Cuves",
        title: "Stations-service & cuves connectées",
        description: "Suivi automatisé des niveaux de cuves gasoil et essence en temps réel.",
        image: "/images/products/fueltrack/station-skid.jpg"
      },
      {
        shortTitle: "Pompe digitale",
        title: "Pompes digitales & télé-relève des ventes",
        description: "Capture automatique des index, litres servis par pistolet et clôture des shifts.",
        image: "/images/products/fueltrack/pompe-digitale.jpg"
      }
    ],
    sectors: ["Stations-Service", "Réseaux Pétroliers", "Dépôts Carburant", "Stations Privatives"]
  },
  {
    slug: "finira",
    name: "Finira",
    shortDesc: "Gestion financière, facturation & trésorerie",
    category: "Finance & Gestion",
    heroTitleBefore: "Maîtrisez votre",
    heroTitleHighlight: "trésorerie",
    tagline: "Facturation, suivi des dépenses, budgets et reporting financier en temps réel.",
    logo: "/images/products/logos/finira.svg",
    logoDarkBg: false,
    heroImage: null,
    features: [
      { icon: "account_balance_wallet", title: "Trésorerie en temps réel", description: "Suivi instantané des encaissements, décaissements et soldes multi-comptes." },
      { icon: "receipt_long", title: "Facturation & Devis", description: "Émission rapide de devis, factures, relances clients et suivi des impayés." },
      { icon: "payments", title: "Dépenses & Achats", description: "Validation des notes de frais, fournisseurs et pièces justificatives." },
      { icon: "pie_chart", title: "Budgets & Analytique", description: "Pilotage par projet, site ou département avec alertes de dépassement." },
      { icon: "currency_exchange", title: "Multi-devises & Taxes", description: "Gestion FCFA / EUR / USD et calcul automatique des taxes locales." },
      { icon: "summarize", title: "Reporting PDF & Excel", description: "Bilans périodiques, journaux et exports prêts pour votre comptable." }
    ],
    versions: [
      {
        name: "Finira Starter", priceMonthly: 35000,
        badge: "Essentiel",
        subtitle: "PME, startups & cabinets",
        features: [
          "Devis, factures & suivi paiements",
          "Suivi des dépenses & fournisseurs",
          "Tableau de bord trésorerie",
          "Exports PDF & Excel"
        ]
      },
      {
        name: "Finira Pro", priceMonthly: 80000,
        badge: "Populaire",
        featured: true,
        subtitle: "Entreprises en croissance",
        features: [
          "Tout Finira Starter",
          "Budgets par projet & analytique",
          "Circuits de validation d'achats",
          "Multi-comptes & multi-devises"
        ]
      },
      {
        name: "Finira Enterprise", priceMonthly: 175000,
        badge: "Multi-entités",
        subtitle: "Groupes & filiales",
        features: [
          "Tout Finira Pro",
          "Consolidation multi-sociétés",
          "Journaux d'audit & rôles avancés",
          "API ERP / Banques & support dédié"
        ]
      }
    ],
    screenshots: [],
    sectors: ["PME & ETI", "Services", "Industrie", "Distribution"]
  },
  {
    slug: "prodtrack",
    name: "ProdTrack",
    shortDesc: "Suivi de production, rendements & qualité",
    category: "Production & Industrie",
    heroTitleBefore: "Pilotez votre",
    heroTitleHighlight: "production live",
    tagline: "Traçabilité des lots, rendements machines, arrêts et contrôle qualité en direct.",
    logo: "/images/products/logos/prodtrack.svg",
    logoDarkBg: false,
    heroImage: null,
    features: [
      { icon: "precision_manufacturing", title: "Suivi de production live", description: "Ordres de fabrication, cadences et volumes produits par ligne et équipe." },
      { icon: "qr_code_2", title: "Traçabilité des lots", description: "Suivi complet des matières premières jusqu'au produit fini par lot." },
      { icon: "speed", title: "Rendements & TRS / OEE", description: "Mesure automatique de la performance, disponibilité et qualité." },
      { icon: "warning_amber", title: "Arrêts & Maintenance", description: "Déclaration des pannes, causes d'arrêt et suivi des interventions." },
      { icon: "verified", title: "Contrôle qualité", description: "Fiches de contrôle, non-conformités et suivi des actions correctives." },
      { icon: "sensors", title: "Connecté aux machines IoT", description: "Acquisition automatique des compteurs et capteurs via le Pôle Hardware." }
    ],
    versions: [
      {
        name: "ProdTrack Atelier", priceMonthly: 60000,
        badge: "Essentiel",
        subtitle: "PME industrielles & ateliers",
        features: [
          "Ordres de fabrication & suivi live",
          "Déclaration des quantités & rebuts",
          "Suivi des arrêts machines",
          "Rapports journaliers PDF"
        ]
      },
      {
        name: "ProdTrack Usine", priceMonthly: 135000,
        badge: "Populaire",
        featured: true,
        subtitle: "Usines & sites de transformation",
        features: [
          "Tout ProdTrack Atelier",
          "Traçabilité complète des lots",
          "Indicateurs TRS / OEE en direct",
          "Module Contrôle Qualité intégré"
        ]
      },
      {
        name: "ProdTrack Enterprise IoT", priceMonthly: 270000,
        badge: "Multi-usines",
        subtitle: "Groupes industriels & mines",
        features: [
          "Tout ProdTrack Usine",
          "Capteurs IoT & automates temps réel",
          "Supervision multi-usines consolidée",
          "API ERP / GMAO & support dédié"
        ]
      }
    ],
    screenshots: [],
    sectors: ["Agro-industrie", "Manufacture", "Mines & Carrières", "Énergie"]
  }
]

export function getProductBySlug(slug) {
  return products.find((item) => item.slug === slug)
}