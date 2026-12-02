export const hardwareDevices = [
  {
    slug: "promed-borne",
    name: "Promed Borne",
    tag: "Promed Borne",
    tagColor: "#007d82",
    metaLabel: "Santé IoT",
    category: "Borne de Santé Connectée",
    stageTheme: "studio",
    cardImage: "/images/hardware/promed-borne-angle.jpg",
    poster: "/images/hardware/promed-borne-angle.jpg",
    cardTitle: "Borne de santé autonome avec balance connectée et lecteur NFC",
    tagline: "Accueil patient automatisé, mesure poids & IMC, lecture de badge NFC/RFID et synchronisation directe avec Promed.",
    quickSpecs: [
      { icon: "tablet_mac", label: "Écran tactile HD" },
      { icon: "contactless", label: "NFC / RFID" },
      { icon: "monitor_weight", label: "Balance connectée" },
      { icon: "videocam", label: "Caméra HD" }
    ],
    relatedLabel: "Voir le logiciel Promed",
    relatedLink: "/solutions/promed",
    media: [
      { label: "Vue 3/4", type: "image", src: "/images/hardware/promed-borne-angle.jpg" },
      { label: "Face", type: "image", src: "/images/hardware/promed-borne-front.jpg" },
      { label: "Vidéo", type: "video", src: "/videos/promed-borne.webm" }
    ],
    features: [
      { icon: "contactless", title: "Identification NFC & RFID", description: "Reconnaissance instantanée du patient ou employé par badge sans contact." },
      { icon: "monitor_weight", title: "Balance & calcul IMC", description: "Plateau de pesée connecté intégré avec envoi automatique dans le dossier médical." },
      { icon: "videocam", title: "Caméra téléconsultation", description: "Caméra HD orientable pour pré-accueil, photo patient et téléconsultation." },
      { icon: "print", title: "Impression de ticket", description: "Édition de ticket de passage, numéro de file ou récapitulatif de constantes." },
      { icon: "sync", title: "Synchronisé Promed", description: "Remontée temps réel vers Promed Lite & Promed GCME sans ressaisie." },
      { icon: "shield", title: "Châssis industriel robuste", description: "Conception métallique durable adaptée aux cliniques, mines et sites d'entreprise." }
    ],
    versions: [
      {
        name: "Borne Accueil",
        badge: "Essentiel",
        subtitle: "Cliniques & cabinets médicaux",
        features: [
          "Écran tactile HD & interface bilingue",
          "Lecteur NFC / RFID sans contact",
          "Impression ticket de file d'attente",
          "Connexion Promed Lite"
        ]
      },
      {
        name: "Borne Santé Pro",
        badge: "Populaire",
        featured: true,
        subtitle: "Centres médicaux & infirmeries HSE",
        features: [
          "Tout Borne Accueil",
          "Balance médicale connectée (poids & IMC)",
          "Caméra HD & capture photo patient",
          "Synchronisation complète Promed GCME"
        ]
      },
      {
        name: "Borne Enterprise",
        badge: "Sur-mesure",
        subtitle: "Sites miniers & réseaux multi-sites",
        features: [
          "Tout Borne Santé Pro",
          "Capteurs additionnels (tension, température)",
          "Personnalisation aux couleurs client",
          "Installation sur site, maintenance & SLA"
        ]
      }
    ]
  },
  {
    slug: "balances-connectees",
    name: "Balances Connectées Intelligentes",
    tag: "Pesage IoT",
    tagColor: "#0f766e",
    metaLabel: "Industrie",
    category: "Pesage IoT Industriel",
    stageTheme: "dark",
    cardImage: "/images/hardware/balance-connectee.jpg",
    poster: "/images/hardware/balance-connectee.jpg",
    cardTitle: "Balances connectées intelligentes avec afficheur LED et remontée ERP",
    tagline: "Adaptez vos balances industrielles existantes avec afficheur LED géant et transmission automatique des pesées.",
    quickSpecs: [
      { icon: "display_settings", label: "Afficheur LED géant" },
      { icon: "wifi", label: "Wi-Fi / Ethernet" },
      { icon: "sync_alt", label: "API ERP Live" },
      { icon: "precision_manufacturing", label: "Rétrofit industriel" }
    ],
    relatedLabel: "Voir le Pôle Hardware",
    relatedLink: "/poles/hardware",
    media: [
      { label: "Afficheur LED", type: "image", src: "/images/hardware/balance-connectee.jpg" }
    ],
    features: [
      { icon: "build", title: "Rétrofit balances existantes", description: "Connexion directe sur vos balances et ponts-bascules déjà installés sans tout remplacer." },
      { icon: "visibility", title: "Afficheur LED grand format", description: "Lecture instantanée à longue distance en entrepôt, quai ou zone de production." },
      { icon: "cloud_upload", title: "Transmission temps réel", description: "Envoi automatique de chaque pesée vers votre ERP, logiciel de commandes ou facturation." },
      { icon: "verified", title: "Zéro erreur de saisie", description: "Suppression complète des relevés papier et sécurisation des données de poids." },
      { icon: "receipt_long", title: "Traçabilité par lot & client", description: "Horodatage automatique, association produit/opérateur et génération de bons." },
      { icon: "router", title: "Connectivité multi-protocoles", description: "Compatible RS232, Ethernet, Wi-Fi, 4G et fonctionnement hors-ligne avec tampon local." }
    ],
    versions: [
      {
        name: "Kit Rétrofit IoT",
        badge: "Essentiel",
        subtitle: "1 balance existante à connecter",
        features: [
          "Boîtier d'acquisition IoT TechRoot",
          "Connexion RS232 / port série",
          "Envoi des pesées via Wi-Fi / Ethernet",
          "Export API / webhook temps réel"
        ]
      },
      {
        name: "Pack Industriel LED",
        badge: "Populaire",
        featured: true,
        subtitle: "Entrepôts, distribution & agro",
        features: [
          "Tout Kit Rétrofit IoT",
          "Afficheur déporté LED haute visibilité",
          "Intégration ERP / gestion des commandes",
          "Mode hors-ligne & reprise automatique"
        ]
      },
      {
        name: "Pack Usine Multi-postes",
        badge: "Multi-lignes",
        subtitle: "Industries & plateformes logistiques",
        features: [
          "Tout Pack Industriel LED",
          "Supervision centralisée multi-balances",
          "Couplage ProdTrack / imprimantes étiquettes",
          "Déploiement sur site & maintenance dédiée"
        ]
      }
    ]
  },
  {
    slug: "fulltrack-iot",
    name: "FullTrack IoT",
    tag: "FullTrack IoT",
    tagColor: "#ea580c",
    metaLabel: "Carburant",
    category: "Stations & Pompes Connectées",
    stageTheme: "dark",
    cardImage: "/images/products/fulltrack/station-skid.jpg",
    poster: "/images/products/fulltrack/station-skid.jpg",
    cardTitle: "Stations skid et pompes digitales connectées anti-siphonnage",
    tagline: "Contrôlez vos cuves diesel/essence, pompes digitales et flottes en temps réel sur sites isolés.",
    quickSpecs: [
      { icon: "local_gas_station", label: "Sondes carburant" },
      { icon: "notifications_active", label: "Anti-siphonnage" },
      { icon: "badge", label: "RFID véhicule" },
      { icon: "my_location", label: "Sync FullTrack" }
    ],
    relatedLabel: "Voir le logiciel FullTrack",
    relatedLink: "/solutions/fulltrack",
    media: [
      { label: "Station Skid", type: "image", src: "/images/products/fulltrack/station-skid.jpg" },
      { label: "Pompe Digitale", type: "image", src: "/images/products/fulltrack/pompe-digitale.jpg" }
    ],
    features: [
      { icon: "water_drop", title: "Sondes capacitives haute précision", description: "Mesure continue du niveau de carburant dans vos cuves et réservoirs d'engins." },
      { icon: "gpp_maybe", title: "Alertes anti-siphonnage", description: "Notification immédiate en cas de baisse anormale ou soutirage non autorisé." },
      { icon: "local_gas_station", title: "Pompes digitales connectées", description: "Télé-relève automatique des litres distribués à chaque ravitaillement." },
      { icon: "badge", title: "Autorisation RFID chauffeur", description: "Déblocage de la pompe uniquement sur badge véhicule ou conducteur autorisé." },
      { icon: "analytics", title: "Bilan entrées / sorties", description: "Réconciliation automatique entre livraisons cuves et consommations par engin." },
      { icon: "satellite_alt", title: "Connecté FullTrack", description: "Synchronisation native avec la plateforme GPS et télématique FullTrack." }
    ],
    versions: [
      {
        name: "Module Sonde & GPS",
        badge: "Essentiel",
        subtitle: "Véhicules & groupes électrogènes",
        features: [
          "Boîtier GPS industriel TechRoot",
          "Sonde carburant haute précision",
          "Alertes de siphonnage temps réel",
          "Accès plateforme FullTrack"
        ]
      },
      {
        name: "Pack Station Skid",
        badge: "Populaire",
        featured: true,
        subtitle: "Sites miniers, BTP & dépôts",
        features: [
          "Jaugeage électronique de cuves",
          "Pompe digitale avec lecteur RFID",
          "Quotas carburant par véhicule",
          "Rapports automatiques de consommation"
        ]
      },
      {
        name: "Pack Multi-dépôts",
        badge: "Enterprise",
        subtitle: "Groupes pétroliers & multi-sites",
        features: [
          "Tout Pack Station Skid",
          "Supervision consolidée multi-stations",
          "Interconnexion ERP / Finira / BoostCamp",
          "Installation terrain & support 24/7"
        ]
      }
    ]
  }
]

export function getHardwareBySlug(slug) {
  return hardwareDevices.find((d) => d.slug === slug)
}