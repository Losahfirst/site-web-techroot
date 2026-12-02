export const useCases = [
  {
    slug: "mines-camp-logistique",
    domain: "Mines & Extraction",
    tagColor: "#0b7a7c",
    readTime: "3 min",
    title: "Digitaliser un camp minier isolé et sécuriser les convois JMP de bout en bout",
    image: "/images/usecases/mines.jpg",
    imageCaption: "Supervision des opérations minières, engins lourds et flux terrain en temps réel.",
    summary: "Déploiement conjoint de BoostCamp et de la télématique embarquée pour unifier hébergement, rotations du personnel et suivi des convois sur site minier.",
    metrics: [
      { value: "100 %", label: "Traçabilité séjours & JMP" },
      { value: "0", label: "Double réservation" },
      { value: "Live", label: "Supervision & IA" }
    ],
    challenge:
      "Sur un site minier isolé accueillant plusieurs centaines d'employés, sous-traitants et visiteurs, gérer les chambres, les rotations, les convois routiers (JMP) et les services du camp sur des tableurs dispersés entraînait conflits d'affectation, retards administratifs et manque de visibilité HSE.",
    solution:
      "TechRoot a déployé BoostCamp pour centraliser l'ensemble des opérations de la base-vie : planning Gantt visuel des chambres et lits, profils d'hôtes avec QR Code unique, registre des Voyages & JMP (véhicules, trajets, checkpoints, passagers) et Assistant IA intégré pour interroger les données en langage naturel.",
    gallery: [
      { image: "/images/products/boostcamp/dashboard.jpg", caption: "Tableau de bord BoostCamp : effectifs présents, lits occupés, voyages en cours et ventes." },
      { image: "/images/products/boostcamp/chambres-gantt.png", caption: "Planning Gantt mensuel des réservations de chambres par entreprise et département." },
      { image: "/images/products/boostcamp/voyages-jmp.png", caption: "Registre des Voyages & JMP avec véhicules, trajets prévus et suivi des passagers." }
    ],
    results: [
      "Visibilité instantanée sur chaque résident présent sur site et chaque chambre occupée",
      "Contrôle rigoureux des convois JMP (départs, arrivées, passagers présents ou absents)",
      "Édition en un clic des registres officiels et rapports de facturation client",
      "Décisions accélérées grâce à l'Assistant IA BoostCamp intégré"
    ],
    linkedSolutions: [
      { name: "BoostCamp", desc: "ERP de gestion de camp de vie & JMP", to: "/solutions/boostcamp" },
      { name: "FullTrack", desc: "Suivi GPS flotte & contrôle carburant", to: "/solutions/fulltrack" }
    ]
  },
  {
    slug: "energie-smart-grid",
    domain: "Énergie & Réseaux",
    tagColor: "#263038",
    readTime: "3 min",
    title: "Superviser les postes électriques et déployer des compteurs intelligents communicants",
    image: "/images/usecases/energie.jpg",
    imageCaption: "Inspection et modernisation des infrastructures électriques et réseaux de distribution.",
    summary: "Conception matérielle IoT, plateforme de télé-relève et inspection aérienne par drones pour fiabiliser la distribution énergétique.",
    metrics: [
      { value: "24/7", label: "Télé-relève continue" },
      { value: "-40 %", label: "Délai de diagnostic" },
      { value: "IoT", label: "Hardware conçu localement" }
    ],
    challenge:
      "Les acteurs du secteur énergétique font face à des pertes techniques difficiles à localiser, des relevés manuels coûteux et des inspections d'ouvrages haute tension longues et risquées pour les équipes terrain.",
    solution:
      "Le Pôle Hardware & IoT TechRoot a conçu des modules communicants et compteurs intelligents connectés à une plateforme web de supervision et de recharge à distance, complétés par des campagnes d'inspection aérienne menées par notre Pôle Drones.",
    gallery: [
      { image: "/images/poles/hardware-board.png", caption: "Cartes électroniques embarquées et modules IoT conçus pour les environnements sévères.", studio: true },
      { image: "/images/pillars/terrain-site.jpg", caption: "Supervision continue des installations industrielles et énergétiques de jour comme de nuit." }
    ],
    results: [
      "Détection rapide des anomalies et coupures sur le réseau de distribution",
      "Recharge et pilotage à distance via portail web sécurisé",
      "Réduction des coûts et risques liés aux inspections terrain",
      "Architecture matérielle et logicielle souveraine et évolutive"
    ],
    linkedSolutions: [
      { name: "Pôle Hardware & IoT", desc: "Électronique embarquée & compteurs communicants", to: "/poles/hardware" },
      { name: "Pôle Drones", desc: "Inspection industrielle & cartographie 4K", to: "/poles/drones" }
    ]
  },
  {
    slug: "securite-controle-acces",
    domain: "Sécurité & Industrie",
    tagColor: "#ea580c",
    readTime: "3 min",
    title: "Sécuriser les accès tourniquets et le pointage biométrique en temps réel sur site industriel",
    image: "/images/usecases/securite-acces.jpg",
    imageCaption: "Tourniquet pleine hauteur et contrôle d'accès physique déployés sur site sensible.",
    summary: "Contrôle d'accès par tourniquets, badges RFID, biométrie et supervision centralisée des flux employés et visiteurs avec SysPoint.",
    metrics: [
      { value: "Live", label: "Alertes accès & portes" },
      { value: "RFID + Bio", label: "Double authentification" },
      { value: "IA", label: "Assistant SysPoint" }
    ],
    challenge:
      "Maîtriser avec précision les entrées et sorties d'un site industriel multi-portes, tracer chaque visiteur et fiabiliser les feuilles d'assiduité sans fraude au pointage.",
    solution:
      "TechRoot a combiné des tourniquets et lecteurs biométriques/RFID avec le logiciel SysPoint : tableau de bord unifié Employés / Visiteurs / Portes, déverrouillage à distance (Remote Unlock), règles horaires et Assistant IA conversationnel.",
    gallery: [
      { image: "/images/products/syspoint/dashboard.jpg", caption: "Tableau de bord SysPoint : suivi simultané des employés, visiteurs et accès portes." },
      { image: "/images/products/syspoint/acces-portes.jpg", caption: "Journal temps réel des accès accordés/refusés par carte RFID et commandes superviseur." },
      { image: "/images/products/syspoint/assistant-ia.png", caption: "Assistant IA SysPoint pour interroger les retards, visites et alertes en direct." }
    ],
    results: [
      "Contrôle strict des accès zones sensibles avec journalisation complète",
      "Alerte immédiate en cas d'accès refusé ou de porte maintenue ouverte",
      "Feuilles de présence exportables en PDF prêtes pour le service paie",
      "Déverrouillage à distance sécurisé depuis le poste de supervision"
    ],
    linkedSolutions: [
      { name: "SysPoint", desc: "Pointage biométrique & contrôle d'accès", to: "/solutions/syspoint" }
    ]
  },
  {
    slug: "sante-hse-entreprise",
    domain: "Santé & HSE",
    tagColor: "#0d5ea6",
    readTime: "3 min",
    title: "Centraliser les consultations, visites HSE et la cartographie des pathologies en entreprise",
    image: "/images/promed/dashboard.jpg",
    imageCaption: "Cartographie anatomique interactive des pathologies et courbes d'évolution dans Promed.",
    summary: "Digitalisation complète des infirmeries et centres médicaux d'entreprise avec Promed et Promed Borne pour une prévention santé proactive.",
    metrics: [
      { value: "360°", label: "Dossier patient unifié" },
      { value: "FR / EN", label: "Interface bilingue" },
      { value: "PDF", label: "Rapports HSE en 1 clic" }
    ],
    challenge:
      "Les équipes médicales sur sites industriels et en clinique devaient suivre consultations, visites réglementaires, vaccinations, pharmacie et évolution du paludisme entre camp et hors-camp avec des outils fragmentés.",
    solution:
      "Déploiement de Promed (Lite & GCME) couplé à Promed Borne : cartographie visuelle des pathologies par organe, consultations Live avec empreinte biométrique, suivi des visites médicales par département et borne autonome avec balance connectée.",
    gallery: [
      { image: "/images/promed/consultations.jpg", caption: "Module Consultations & Admissions : saisie rapide, spécialités, actes et biométrie." },
      { image: "/images/promed/visites.png", caption: "Suivi structuré des visites médicales par employé, département et examens prescrits." },
      { image: "/images/hardware/promed-borne-angle.jpg", caption: "Promed Borne : accueil autonome avec lecteur NFC et balance connectée.", studio: true }
    ],
    results: [
      "Prise en charge patient plus rapide et historique médical immédiatement accessible",
      "Veille épidémiologique visuelle (paludisme, respiratoire, cardio, traumatologie...)",
      "Suivi rigoureux de la conformité HSE (visites médicales et campagnes de vaccination)",
      "Exports PDF périodiques prêts pour la direction et la médecine du travail"
    ],
    linkedSolutions: [
      { name: "Promed", desc: "Logiciel de gestion médicale & GCME", to: "/solutions/promed" },
      { name: "Promed Borne", desc: "Borne de santé connectée", to: "/hardware/promed-borne" }
    ]
  },
  {
    slug: "petrole-gaz-flottes",
    domain: "Pétrole, Gaz & Flottes",
    tagColor: "#0f766e",
    readTime: "3 min",
    title: "Contrôler la consommation de carburant et sécuriser les flottes d'engins lourds en zone isolée",
    image: "/images/usecases/petrole-carburant.jpg",
    imageCaption: "Stations skid diesel et essence connectées pour le contrôle carburant sur sites isolés.",
    summary: "Télématique GPS, sondes carburant haute précision et pompes digitales connectées pour éliminer les pertes carburant.",
    metrics: [
      { value: "-25 %", label: "Pertes carburant évitées" },
      { value: "24/7", label: "Alertes anti-siphonnage" },
      { value: "RFID", label: "Contrôle par véhicule" }
    ],
    challenge:
      "Dans les secteurs minier, pétrolier et BTP, le carburant représente l'un des premiers postes de coût. Les écarts de cuves, siphonnages et trajets non contrôlés pèsent lourdement sur la rentabilité.",
    solution:
      "Déploiement de FullTrack et FullTrack IoT : jaugeage électronique des cuves skid, pompes digitales avec identification RFID véhicule/chauffeur, boîtiers GPS et alertes anti-siphonnage instantanées.",
    gallery: [
      { image: "/images/products/fulltrack/station-skid.jpg", caption: "Stations carburant industrielles skid équipées de capteurs de niveau connectés." },
      { image: "/images/products/fulltrack/pompe-digitale.jpg", caption: "Distributeur digital connecté avec télé-relève automatique des volumes." }
    ],
    results: [
      "Réconciliation automatique entre stocks cuves et litres distribués",
      "Alerte immédiate en cas de baisse anormale ou soutirage non autorisé",
      "Meilleure disponibilité des engins grâce au suivi de maintenance préventive",
      "Reporting précis des coûts kilométriques et consommations par chantier"
    ],
    linkedSolutions: [
      { name: "FullTrack", desc: "Plateforme GPS, flotte & carburant", to: "/solutions/fulltrack" },
      { name: "FullTrack IoT", desc: "Stations skid & pompes connectées", to: "/hardware/fulltrack-iot" }
    ]
  },
  {
    slug: "drones-cartographie",
    domain: "Drones & Territoires",
    tagColor: "#047857",
    readTime: "3 min",
    title: "Cartographier et inspecter des milliers d'hectares industriels et agricoles par drones",
    image: "https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=1000&q=80",
    imageCaption: "Mission aérienne par drone professionnel pour cartographie et inspection haute précision.",
    summary: "Missions aériennes 4K, photogrammétrie centimétrique et analyse par vision IA pour l'industrie, le BTP et l'agriculture.",
    metrics: [
      { value: "10 000+", label: "Hectares couverts" },
      { value: "4K", label: "Imagerie haute précision" },
      { value: "5×", label: "Plus rapide sur le terrain" }
    ],
    challenge:
      "Relever la topographie de grandes emprises minières, agricoles ou BTP et inspecter des ouvrages difficiles d'accès mobilisait auparavant des équipes lourdes pendant plusieurs semaines.",
    solution:
      "Intervention de la flotte professionnelle du Pôle Drones TechRoot équipée de capteurs haute résolution, combinée aux algorithmes de traitement et d'analyse de notre Pôle Recherche & R&D.",
    gallery: [
      { image: "/images/poles/drone-cutout.png", caption: "Flotte drones professionnels dédiée à la photogrammétrie et à l'inspection technique.", studio: true },
      { image: "/images/home-showcase.jpg", caption: "Couverture aérienne rapide de grandes surfaces agricoles et industrielles." }
    ],
    results: [
      "Plus de 10 000 hectares cartographiés avec une précision centimétrique",
      "Délais d'inspection technique divisés par cinq",
      "Livrables exploitables immédiatement (orthophotos, modèles 3D, rapports d'anomalies)",
      "Sécurité maximale grâce à l'inspection sans exposition humaine en hauteur"
    ],
    linkedSolutions: [
      { name: "Pôle Drones", desc: "Cartographie, inspection & formation", to: "/poles/drones" },
      { name: "Recherche & R&D", desc: "Vision IA & innovation appliquée", to: "/poles/recherche" }
    ]
  }
]

export function getUseCaseBySlug(slug) {
  return useCases.find((u) => u.slug === slug)
}