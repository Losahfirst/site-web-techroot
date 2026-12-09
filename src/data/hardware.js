export const hardwareDevices = [
  {
    slug: "promed-borne",
    name: "Promed Borne",
    tag: "Promed Borne",
    tagColor: "#007d82",
    metaLabel: "Biomédical",
    category: "Borne de Santé Connectée · Promed",
    stageTheme: "studio",
    cardImage: "/images/hardware/promed-borne-angle.jpg",
    poster: "/images/hardware/promed-borne-angle.jpg",
    cardTitle: "Borne de santé autonome avec balance connectée et lecteur NFC",
    tagline: "Borne de santé connectée Promed : accueil patient automatisé, balance IMC, lecteur NFC/RFID et synchronisation directe.",
    quickSpecs: [
      { icon: "tablet_mac", label: "Écran tactile HD" },
      { icon: "contactless", label: "NFC / RFID" },
      { icon: "monitor_weight", label: "Balance connectée" },
      { icon: "videocam", label: "Caméra HD" }
    ],
    relatedLabel: "Accéder au portail Promed",
    relatedLink: "/promed",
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
    slug: "fueltrack-iot",
    name: "FuelTrack IoT",
    tag: "FuelTrack IoT",
    tagColor: "#ea580c",
    metaLabel: "Stations-Service",
    category: "Stations & Pompes Connectées",
    stageTheme: "dark",
    cardImage: "/images/products/fueltrack/station-skid.jpg",
    poster: "/images/products/fueltrack/station-skid.jpg",
    cardTitle: "Boîtiers de télé-relève pompes, sondes de cuves et stations skid connectées",
    tagline: "Connectez vos pompes digitales, pistolets et cuves carburant pour une supervision temps réel et zéro écart de stock.",
    quickSpecs: [
      { icon: "local_gas_station", label: "Télé-relève pompes" },
      { icon: "water_drop", label: "Sondes de cuves" },
      { icon: "gpp_maybe", label: "Anti-fraude" },
      { icon: "hub", label: "Sync FuelTrack" }
    ],
    relatedLabel: "Voir le logiciel FuelTrack",
    relatedLink: "/solutions/fueltrack",
    media: [
      { label: "Station & Cuves", type: "image", src: "/images/products/fueltrack/station-skid.jpg" },
      { label: "Pompe Digitale", type: "image", src: "/images/products/fueltrack/pompe-digitale.jpg" }
    ],
    features: [
      { icon: "local_gas_station", title: "Contrôleurs de pompes digitales", description: "Lecture directe des index, volumes distribués et montants sur chaque pistolet." },
      { icon: "water_drop", title: "Sondes de jaugeage de cuves", description: "Mesure continue haute précision du niveau de carburant, de la température et des dépotages." },
      { icon: "gpp_maybe", title: "Détection d'écarts & anti-fraude", description: "Alerte instantanée en cas de fuite, écart de stock ou distribution non autorisée." },
      { icon: "badge", title: "Identification RFID pompiste & client", description: "Autorisation de distribution par badge pompiste, carte carburant ou bon entreprise." },
      { icon: "analytics", title: "Réconciliation cuves / pompes", description: "Comparaison automatique entre livraisons citernes, stocks cuves et ventes enregistrées." },
      { icon: "hub", title: "Connecté à FuelTrack", description: "Synchronisation temps réel avec votre tableau de bord station et multi-stations FuelTrack." }
    ],
    versions: [
      {
        name: "Kit Télé-relève Pompes",
        badge: "Essentiel",
        subtitle: "Pompes & distributeurs existants",
        features: [
          "Boîtier d'acquisition multi-pompes",
          "Remontée automatique des index et ventes",
          "Clôture de shifts en temps réel",
          "Accès plateforme FuelTrack"
        ]
      },
      {
        name: "Pack Station Complète",
        badge: "Populaire",
        featured: true,
        subtitle: "Stations-service & stations skid",
        features: [
          "Tout Kit Télé-relève Pompes",
          "Sondes de jaugeage électronique de cuves",
          "Lecteurs RFID pompistes & clients",
          "Réconciliation automatique cuves / pompes"
        ]
      },
      {
        name: "Pack Réseau Multi-Stations",
        badge: "Enterprise",
        subtitle: "Réseaux pétroliers & grands dépôts",
        features: [
          "Tout Pack Station Complète",
          "Supervision consolidée multi-stations",
          "Interconnexion ERP / Finira",
          "Installation terrain & support 24/7"
        ]
      }
    ]
  }
]

export function getHardwareBySlug(slug) {
  return hardwareDevices.find((d) => d.slug === slug)
}