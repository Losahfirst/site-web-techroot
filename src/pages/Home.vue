<template>
  <div class="home-waymo">
    <!-- Hero Section with Video Background -->
    <section class="hero-section">
      <video 
        autoplay 
        muted 
        loop 
        playsinline 
        class="hero-video-bg"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4">
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>
      <div class="hero-overlay"></div>
      
      <div class="container hero-container">
        <div class="hero-content-uber">
          <h1>L'Afrique <br/> invente son <span class="primary-text">futur</span></h1>
          <p class="hero-sub">
            Solutions Hardware, Software et Drones adaptées au continent.
          </p>
          <div class="hero-actions-clean">
            <router-link to="/projets" class="hero-btn-primary">
              <span>Découvrir nos solutions</span>
              <span class="material-symbols-outlined">arrow_forward</span>
            </router-link>
            <router-link to="/contact" class="hero-btn-outline">
              Nous contacter
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Expertise Section (3-Column Split Showcase) -->
    <section id="poles" class="expertise-section">

      <div class="expertise-split-grid">
        <div
          v-for="(pole, index) in poles"
          :key="index"
          class="expertise-panel"
          :class="'panel-' + pole.theme"
        >
          <div class="panel-header">
            <h3>{{ pole.title }}</h3>
            <p>{{ pole.description }}</p>
          </div>

          <div class="panel-visual" :class="'visual-' + pole.visualType">
            <div v-if="pole.visualType === 'laptop'" class="pole-laptop-mockup">
              <div class="laptop-lid">
                <div class="laptop-camera"></div>
                <div class="laptop-screen">
                  <img :src="pole.image" :alt="pole.title" loading="lazy" />
                </div>
              </div>
              <div class="laptop-base">
                <div class="laptop-notch"></div>
              </div>
            </div>
            <img v-else :src="pole.image" :alt="pole.title" class="pole-cutout-img" loading="lazy" />
          </div>

          <div class="panel-action">
            <router-link :to="pole.link" class="panel-pill-btn">
              {{ pole.cta }}
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Promed Lite Spotlight Banner -->
    <section class="promed-spotlight-section">
      <div class="container">
        <div class="promed-banner">
          <div class="promed-banner-content">
            <span class="promed-eyebrow">Solutions Biomédicales</span>
            <h2>
              Promed<sup>®</sup><br />
              Solutions &amp; équipements biomédicaux
            </h2>
            <p class="promed-subtitle">
              Logiciels médicaux, bornes de santé connectées et services biomédicaux dédiés aux centres de santé.
            </p>
            <router-link to="/promed" class="promed-discover-btn">
              Accéder à Promed
            </router-link>
          </div>

          <div class="promed-banner-visual" @click="openPromedModal(0)" role="button" tabindex="0" aria-label="Voir les captures de Promed Lite" @keydown.enter="openPromedModal(0)">
            <div class="promed-screen-stack">
              <div class="promed-screen promed-screen-back">
                <img src="/images/promed/consultations.jpg" alt="Promed Lite — Consultations et Admissions" loading="lazy" />
              </div>
              <div class="promed-screen promed-screen-front">
                <img src="/images/promed/dashboard.jpg" alt="Promed Lite — Tableau de bord et cartographie des pathologies" loading="lazy" />
              </div>
              <div class="promed-float-badge badge-top" aria-hidden="true">
                <span class="material-symbols-outlined">monitoring</span>
              </div>
              <div class="promed-float-badge badge-bottom" aria-hidden="true">
                <span class="material-symbols-outlined">keyboard_double_arrow_right</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TechRoot Software Ecosystem Banner (Dark Split Style) -->
    <section class="ecosystem-products-banner">
      <div class="container ecosystem-banner-inner">
        <div class="ecosystem-banner-left">
          <h2>Découvrez nos solutions logicielles métiers</h2>
          <router-link to="/projets" class="ecosystem-learn-btn">
            En savoir plus
          </router-link>
        </div>

        <div class="ecosystem-logos-row" role="list" aria-label="Nos produits logiciels">
          <router-link
            v-for="prod in flagshipProducts"
            :key="prod.slug"
            :to="'/solutions/' + prod.slug"
            class="ecosystem-logo-link"
            role="listitem"
            :title="'Découvrir ' + prod.name + ' — ' + prod.shortDesc"
          >
            <div class="eco-logo-mark" :class="{ 'eco-logo-light': prod.logoDarkBg }">
              <img :src="prod.logo" :alt="'Logo ' + prod.name" />
            </div>
            <span class="eco-logo-name">{{ prod.name }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Audience / Solutions Pillars Section (3 Tall Color-Blocked Cards) -->
    <section class="solutions-pillars-section">
      <div class="container">
        <div class="pillars-cards-grid">
          <div
            v-for="pillar in solutionPillars"
            :key="pillar.id"
            class="pillar-tall-card"
            :class="'pillar-' + pillar.theme"
          >
            <div class="pillar-card-content">
              <span class="pillar-badge" :style="{ backgroundColor: pillar.badgeBg, color: pillar.badgeColor }">
                {{ pillar.badge }}
              </span>
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.description }}</p>

              <div class="pillar-actions">
                <router-link :to="pillar.primaryLink" class="pillar-pill-btn">
                  {{ pillar.primaryLabel }}
                </router-link>
                <router-link v-if="pillar.secondaryLink" :to="pillar.secondaryLink" class="pillar-text-link">
                  {{ pillar.secondaryLabel }}
                </router-link>
              </div>
            </div>

            <div class="pillar-card-visual">
              <img :src="pillar.image" :alt="pillar.title" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- IoT Devices & Hardware Solutions Section (3 Featured Devices) -->
    <section id="hardware-iot" class="iot-devices-section">
      <div class="container">
        <div class="iot-section-header">
          <h2>Devices IoT &amp; Hardware</h2>
          <router-link to="/poles/hardware" class="iot-pole-link">
            <span>Pôle Hardware</span>
            <span class="material-symbols-outlined">north_east</span>
          </router-link>
        </div>

        <div class="iot-cards-grid">
          <router-link
            v-for="device in iotDevices"
            :key="device.slug"
            :to="'/hardware/' + device.slug"
            class="iot-news-card"
          >
            <div class="iot-card-thumb" :class="'thumb-' + device.stageTheme">
              <img
                :src="device.cardImage"
                :alt="device.name"
                class="iot-thumb-media"
                :class="{ 'thumb-studio-cutout': device.stageTheme === 'studio' }"
                loading="lazy"
              />
            </div>

            <div class="iot-news-body">
              <div class="iot-news-meta">
                <span class="iot-news-tag" :style="{ backgroundColor: device.tagColor }">
                  {{ device.tag }}
                </span>
                <span class="iot-news-sub">{{ device.metaLabel }}</span>
              </div>
              <h3>{{ device.cardTitle }}</h3>
            </div>
          </router-link>
        </div>
      </div>
    </section>
    <!-- Trusted Partners Section -->
    <section class="partners-trust-section">
      <div class="container">
        <div class="partners-header">
          <span class="partners-eyebrow">Ils nous font confiance</span>
          <h2>Nos partenaires &amp; clients industriels</h2>
        </div>

        <div class="partners-logos-grid">
          <div v-for="partner in partners" :key="partner.name" class="partner-logo-tile" :title="partner.name">
            <img :src="partner.logo" :alt="partner.name" :class="{ 'logo-dark-tint': partner.darkTint }" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <!-- Use Cases & Success Stories Section (Arduino Success Stories style) -->
    <section id="cas-usage" class="usecases-section">
      <div class="container">
        <div class="usecases-header">
          <div>
            <span class="badge-waymo">Domaines d'intervention</span>
            <h2>Cas d'usage &amp; Success Stories</h2>
          </div>
          <div class="usecases-arrows">
            <button type="button" class="uc-arrow-btn" @click="prevUseCaseSlide" :disabled="useCaseSlide === 0" aria-label="Cas précédents">
              <span class="material-symbols-outlined">chevron_left</span>
            </button>
            <button type="button" class="uc-arrow-btn" @click="nextUseCaseSlide" :disabled="useCaseSlide === maxUseCaseSlide" aria-label="Cas suivants">
              <span class="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <div class="usecases-grid">
          <router-link
            v-for="story in visibleUseCases"
            :key="story.slug"
            :to="'/cas-usage/' + story.slug"
            class="usecase-card"
          >
            <div class="usecase-card-top">
              <span class="usecase-tag" :style="{ backgroundColor: story.tagColor }">
                {{ story.domain }}
              </span>
              <h3>{{ story.title }}</h3>
            </div>
            <div class="usecase-card-image">
              <img :src="story.image" :alt="story.title" loading="lazy" />
            </div>
          </router-link>
        </div>

        <div class="usecases-pagination" role="tablist" aria-label="Pages de cas d'usage">
          <button
            v-for="idx in (maxUseCaseSlide + 1)"
            :key="idx"
            type="button"
            class="uc-dot"
            :class="{ active: useCaseSlide === idx - 1 }"
            @click="useCaseSlide = idx - 1"
            :aria-label="'Afficher le groupe ' + idx"
          ></button>
        </div>
      </div>
    </section>

    <!-- About TechRoot Split Showcase (Arduino What is / Mission & Start style) -->
    <section class="about-split-showcase">
      <div class="about-split-left">
        <div class="about-split-left-inner">
          <span class="about-split-eyebrow">Qu'est-ce que TechRoot ?</span>
          <h2>L'écosystème hardware et logiciel taillé pour l'Afrique</h2>
          <router-link to="/a-propos" class="about-split-btn">
            À propos de TechRoot
          </router-link>
        </div>
      </div>

      <div class="about-split-right">
        <div class="split-tile split-tile-top">
          <h3>Mission &amp; Vision</h3>
          <p>Créer des solutions technologiques souveraines pour propulser durablement les entreprises africaines.</p>
          <router-link to="/a-propos" class="split-arrow-link">
            <span>En savoir plus</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
        </div>

        <div class="split-tile split-tile-bottom">
          <h3>Démarrer un projet</h3>
          <p>Explorez nos logiciels métiers, nos pôles d'expertise et construisons ensemble votre solution.</p>
          <router-link to="/contact" class="split-arrow-link">
            <span>Commencer</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Final CTA Banner (Clean Editorial Split + Back-to-Top Bar) -->
    <section class="final-cta">
      <div class="container final-cta-inner">
        <div class="final-cta-left">
          <h2>Prêt à transformer votre entreprise ?</h2>
          <p>Contactez-nous pour discuter de vos besoins technologiques.</p>
          <router-link to="/contact" class="final-cta-btn">
            Discutons
          </router-link>
        </div>

        <div class="final-cta-illustration">
          <img src="/images/cta-transform.jpg" alt="Transformation industrielle et technologique TechRoot" class="final-cta-img" loading="lazy" />
        </div>
      </div>

      <div class="final-cta-bar">
        <div class="container final-cta-bar-inner">
          <router-link to="/" class="cta-bar-brand">
            <img src="/images/logo.png" alt="TechRoot Group" />
          </router-link>
          <button type="button" class="back-to-top-btn" @click="scrollToTop">
            <span class="material-symbols-outlined">arrow_circle_up</span>
            <span>Haut de page</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Project Modal -->
    <Teleport to="body">
      <div class="modal-overlay" v-if="selectedProject" @click="closeModal">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="closeModal">
            <span class="material-symbols-outlined">close</span>
          </button>
          <div class="modal-image">
            <img :src="selectedProject.image" :alt="selectedProject.title" />
          </div>
          <div class="modal-body">
            <span class="modal-category">{{ selectedProject.category }}</span>
            <h2>{{ selectedProject.title }}</h2>
            <p class="modal-description">{{ selectedProject.description }}</p>
            <div class="modal-info-grid">
              <div class="info-cell">
                <strong>Client</strong>
                <p>{{ selectedProject.client }}</p>
              </div>
              <div class="info-cell">
                <strong>Année</strong>
                <p>{{ selectedProject.year }}</p>
              </div>
            </div>
            <div class="modal-tags">
              <span v-for="tag in selectedProject.tags" :key="tag">#{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- Promed Lite Discovery Modal -->
      <div class="promed-modal-overlay" v-if="showPromedModal" @click="closePromedModal">
        <div class="promed-modal" @click.stop role="dialog" aria-modal="true" aria-label="Aperçu de Promed Lite">
          <div class="promed-modal-header">
            <div class="promed-modal-title-group">
              <span class="promed-modal-badge">Promed Lite • Logiciel Médical TechRoot</span>
              <h3>Aperçu de la plateforme</h3>
            </div>
            <button type="button" class="promed-modal-close" @click="closePromedModal" aria-label="Fermer">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <div class="promed-gallery-stage">
            <button type="button" class="gallery-nav prev" @click="prevPromedScreen" aria-label="Capture précédente">
              <span class="material-symbols-outlined">chevron_left</span>
            </button>

            <div class="gallery-image-frame">
              <transition name="fade" mode="out-in">
                <img
                  :key="activePromedIndex"
                  :src="promedScreens[activePromedIndex].image"
                  :alt="promedScreens[activePromedIndex].title"
                />
              </transition>
              <span class="gallery-counter">{{ activePromedIndex + 1 }} / {{ promedScreens.length }}</span>
            </div>

            <button type="button" class="gallery-nav next" @click="nextPromedScreen" aria-label="Capture suivante">
              <span class="material-symbols-outlined">chevron_right</span>
            </button>
          </div>

          <div class="promed-gallery-caption">
            <h4>{{ promedScreens[activePromedIndex].title }}</h4>
            <p>{{ promedScreens[activePromedIndex].description }}</p>
          </div>

          <div class="promed-thumbnails">
            <button
              v-for="(screen, idx) in promedScreens"
              :key="screen.image"
              type="button"
              class="promed-thumb"
              :class="{ active: activePromedIndex === idx }"
              @click="activePromedIndex = idx"
            >
              <img :src="screen.image" :alt="screen.title" />
              <span>{{ screen.shortTitle }}</span>
            </button>
          </div>

          <div class="promed-modal-footer">
            <div class="promed-feature-chips">
              <span v-for="feat in promedFeatures" :key="feat">{{ feat }}</span>
            </div>
            <div class="promed-modal-actions">
              <router-link to="/promed" class="promed-page-link" @click="closePromedModal">
                Page complète Promed
              </router-link>
              <router-link to="/contact" class="promed-demo-cta" @click="closePromedModal">
                <span>Demander une démo</span>
                <span class="material-symbols-outlined">arrow_forward</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { products as flagshipProducts } from '../data/products'
import { hardwareDevices as iotDevices } from '../data/hardware'
import { useCases as useCaseList } from '../data/usecases'

const poles = ref([
  {
    title: 'Pôle Hardware',
    description: 'Conception sur-mesure : électronique, IoT et systèmes embarqués.',
    image: '/images/poles/hardware-board.png',
    visualType: 'cutout',
    link: '/poles/hardware',
    cta: 'Découvrir Hardware',
    theme: 'light'
  },
  {
    title: 'Pôle Software',
    description: 'Applications web, mobiles et plateformes métiers sur-mesure.',
    image: '/images/products/boostcamp/dashboard.jpg',
    visualType: 'laptop',
    link: '/poles/software',
    cta: 'Découvrir Software',
    theme: 'dark'
  },
  {
    title: 'Pôle Drones',
    description: 'Missions aériennes, cartographie et solutions drones sur-mesure.',
    image: '/images/poles/drone-cutout.png',
    visualType: 'cutout',
    link: '/poles/drones',
    cta: 'Découvrir Drones',
    theme: 'accent'
  }
])

const projects = ref([
  {
    title: 'E-Commerce Marketplace',
    description: 'Solution complète multi-vendeurs avec logistique intégrée.',
    category: 'Digital',
    image: 'https://forbesafrique.com/wp-content/uploads/2024/03/E-Commerce-%C2%A9William-Potter_Shutterstock-Forbes-Afrique-Site-Web.jpg',
    client: 'Grand Distributeur CI',
    year: '2024',
    tags: ['Vue.js', 'PostgreSQL', 'Docker']
  },
  {
    title: 'Mobile Banking App',
    description: 'Application sécurisée avec authentification biométrique.',
    category: 'Fintech',
    image: 'https://www.shutterstock.com/image-photo/lugbe-abujanigeria-april-22nd-2024-600nw-2462296697.jpg',
    client: 'Banque Régionale',
    year: '2023',
    tags: ['React Native', 'Firebase']
  },
  {
    title: 'Health Management',
    description: 'Digitalisation hospitalière et télémédecine.',
    category: 'Health',
    image: 'https://www.wearetech.africa/media/k2/items/cache/6ee02b14a3c53cc476fcf7c4ed73b5d0_XL.jpg',
    client: 'CHU Abidjan',
    year: '2024',
    tags: ['Angular', 'Python', 'WebRTC']
  }
])

const activeProjectIndex = ref(0)
const selectedProject = ref(null)

const openProjectModal = (project) => {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedProject.value = null
  document.body.style.overflow = ''
}

const promedScreens = ref([
  {
    shortTitle: 'Tableau de bord',
    title: 'Tableau de bord & Cartographie des pathologies',
    description: 'Visualisation anatomique interactive des cas par système (paludisme, respiratoire, cardiovasculaire, digestif, traumatologie...), suivi mensuel Camp / Hors camp et export de rapports PDF.',
    image: '/images/promed/dashboard.jpg'
  },
  {
    shortTitle: 'Consultations',
    title: 'Consultations, Admissions & Prestations',
    description: 'Saisie rapide en mode Live, sélection des patients, spécialités, médecins et actes médicaux, gestion des soins infirmiers, MEO & hospitalisations, analyses, évacuations sanitaires et empreinte biométrique.',
    image: '/images/promed/consultations.jpg'
  },
  {
    shortTitle: 'Visites médicales',
    title: 'Visites médicales, Collaboration & Vaccinations',
    description: 'Planification et suivi complet des visites médicales par employé et département, examens prescrits, taux de progression en temps réel et génération de rapports détaillés.',
    image: '/images/promed/visites.png'
  },
  {
    shortTitle: 'Connexion',
    title: 'Portail sécurisé, Multi-sites & Bilingue FR/EN',
    description: 'Interface moderne multilingue (Français / Anglais), authentification sécurisée et connexion multi-serveurs / bases de données pour centraliser les dossiers médicaux sur tous vos sites.',
    image: '/images/promed/connexion.jpg'
  }
])

const promedFeatures = [
  'Cartographie des pathologies',
  'Consultations & Admissions',
  'Pharmacie & Stock',
  'Visites médicales & Vaccinations',
  'Rapports PDF & Supervision',
  'Bilingue FR / EN'
]

const showPromedModal = ref(false)
const activePromedIndex = ref(0)

const handlePromedKeydown = (e) => {
  if (!showPromedModal.value) return
  if (e.key === 'Escape') closePromedModal()
  else if (e.key === 'ArrowRight') nextPromedScreen()
  else if (e.key === 'ArrowLeft') prevPromedScreen()
}

const openPromedModal = (index = 0) => {
  activePromedIndex.value = index
  showPromedModal.value = true
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', handlePromedKeydown)
}

const closePromedModal = () => {
  showPromedModal.value = false
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handlePromedKeydown)
}

const nextPromedScreen = () => {
  activePromedIndex.value = (activePromedIndex.value + 1) % promedScreens.value.length
}

const prevPromedScreen = () => {
  activePromedIndex.value = (activePromedIndex.value - 1 + promedScreens.value.length) % promedScreens.value.length
}

const useCases = ref(useCaseList)
const useCaseSlide = ref(0)
const maxUseCaseSlide = computed(() => Math.max(0, useCases.value.length - 4))
const visibleUseCases = computed(() => useCases.value.slice(useCaseSlide.value, useCaseSlide.value + 4))

const nextUseCaseSlide = () => {
  if (useCaseSlide.value < maxUseCaseSlide.value) useCaseSlide.value++
}

const prevUseCaseSlide = () => {
  if (useCaseSlide.value > 0) useCaseSlide.value--
}
const solutionPillars = ref([
  {
    id: "enterprise-solutions",
    theme: "charcoal",
    badge: "Entreprises & Industrie",
    badgeBg: "#d9eb52",
    badgeColor: "#1e293b",
    title: "Digitalisez vos opérations critiques",
    description: "Des logiciels clé-en-main pour les mines, l'énergie et l'industrie.",
    primaryLabel: "Découvrir",
    primaryLink: "/projets",
    secondaryLabel: "Contacter l'équipe",
    secondaryLink: "/contact",
    image: "/images/pillars/industrie-data.jpg"
  },
  {
    id: "hardware-iot-drones",
    theme: "teal",
    badge: "Hardware, IoT & Drones",
    badgeBg: "#007d82",
    badgeColor: "#ffffff",
    title: "Construisons sur le terrain",
    description: "IoT, systèmes embarqués et drones conçus pour le terrain.",
    primaryLabel: "Découvrir",
    primaryLink: "/poles/hardware",
    secondaryLabel: null,
    secondaryLink: null,
    image: "/images/pillars/terrain-site.jpg"
  },
  {
    id: "innovation-rd-events",
    theme: "orange",
    badge: "Innovation, R&D & Events",
    badgeBg: "#f25c19",
    badgeColor: "#ffffff",
    title: "Inspirez le futur technologique",
    description: "Recherche appliquée, prototypage IA et formation pour demain.",
    primaryLabel: "Découvrir",
    primaryLink: "/poles/recherche",
    secondaryLabel: null,
    secondaryLink: null,
    image: "/images/pillars/robotique-rd.jpg"
  }
])

const partners = ref([
  { name: "Roxgold", logo: "/images/partners/roxgold.png" },
  { name: "Fortuna Mining", logo: "/images/partners/fortuna.png" },
  { name: "Elton", logo: "/images/partners/elton.png" },
  { name: "Djoli", logo: "/images/partners/djoli.png" },
  { name: "Eranove", logo: "/images/partners/eranove.png" },
  { name: "Atinkou", logo: "/images/partners/atinkou.png" },
  { name: "REVA University", logo: "/images/partners/reva-university.png", darkTint: true },
  { name: "Clinique Médicale Le Grand Centre", logo: "/images/partners/clinique-grand-centre.png" }
])

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handlePromedKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Base Sections */
section {
  padding: 100px 0;
  overflow: hidden;
}

/* About TechRoot Split Showcase */
.about-split-showcase {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  width: 100%;
  min-height: 520px;
  padding: 0;
}

.about-split-left {
  position: relative;
  display: flex;
  align-items: center;
  padding: 4.5rem 8%;
  color: #ffffff;
  background-image:
    linear-gradient(95deg, rgba(10, 18, 28, 0.82) 0%, rgba(10, 18, 28, 0.5) 60%, rgba(10, 18, 28, 0.32) 100%),
    url('/images/about-techroot-split.jpg');
  background-size: cover;
  background-position: center;
}

.about-split-left-inner {
  max-width: 540px;
}

.about-split-eyebrow {
  display: block;
  font-size: 0.98rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.88);
  margin-bottom: 0.85rem;
}

.about-split-left h2 {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  line-height: 1.14;
  color: #ffffff;
  margin-bottom: 2rem;
}

.about-split-btn {
  display: inline-block;
  padding: 0.82rem 2rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.about-split-btn:hover {
  background: #006468;
  transform: translateY(-2px);
}

.about-split-right {
  display: grid;
  grid-template-rows: 1fr 1fr;
}

.split-tile {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem 12%;
  color: #ffffff;
}

.split-tile-top {
  background: #007d82;
}

.split-tile-bottom {
  background: #006468;
}

.split-tile h3 {
  font-family: var(--font-heading);
  font-size: clamp(1.45rem, 2.1vw, 1.85rem);
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.split-tile p {
  font-size: 0.95rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.88);
  max-width: 390px;
  margin-bottom: 1.65rem;
}

.split-arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: gap 0.25s ease, opacity 0.2s ease;
}

.split-arrow-link .material-symbols-outlined {
  font-size: 1.1rem;
}

.split-arrow-link:hover {
  gap: 0.8rem;
  opacity: 0.9;
}

/* Hero Section with Video */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 140px;
  color: white;
  overflow: hidden;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 18vh;
  background: linear-gradient(to bottom, transparent, rgba(0, 10, 26, 0.6));
  pointer-events: none;
  z-index: 2;
}

.hero-video-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, rgba(0,10,26,0.85) 0%, rgba(0,10,26,0.5) 100%);
}

.hero-container {
  position: relative;
  z-index: 10;
}

.hero-content-uber {
  max-width: 800px;
}

.hero-content-uber h1 {
  font-size: clamp(3rem, 6vw, 5.5rem);
  line-height: 1.1;
  color: white;
  margin-bottom: 1.5rem;
  font-family: var(--font-heading);
}

.primary-text {
  color: var(--waymo-blue);
}

.hero-sub {
  color: rgba(255,255,255,0.9);
  font-size: 1.5rem;
  margin-bottom: 3rem;
  font-weight: 400;
}

/* Clean Hero CTA Buttons */
.hero-actions-clean {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.9rem 1.85rem;
  border-radius: 9999px;
  background: var(--waymo-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.hero-btn-primary:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}

.hero-btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 0.88rem 1.75rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  backdrop-filter: blur(6px);
  transition: background-color 0.2s ease;
}

.hero-btn-outline:hover {
  background: rgba(255, 255, 255, 0.12);
}

/* Mission Section (Blue) */
.mission-section {
  background-color: var(--waymo-blue);
  color: white;
}

.mission-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 4rem;
  align-items: center;
}

.mission-text h2 {
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.1;
  margin-bottom: 2rem;
}

.mission-text p {
  font-size: 1.25rem;
  opacity: 0.9;
  line-height: 1.6;
}

.mission-links {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.waymo-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  color: white;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 500;
}

.icon-circle.small {
  width: 40px;
  height: 40px;
  background: white;
  color: var(--waymo-blue);
}

/* Expertise Section */
.expertise-section {
  background: #ffffff;
  color: #111827;
  padding: 0;
}

.expertise-header {
  padding: 4.5rem 0 3rem;
  text-align: center;
  background: #ffffff;
}

.expertise-header h2 {
  font-size: clamp(1.85rem, 3.2vw, 2.75rem);
  line-height: 1.15;
  color: #111827;
}

.section-header-waymo h2 {
  color: #111827;
}

.section-header-waymo {
  margin-bottom: 4rem;
}

.badge-waymo {
  display: inline-block;
  color: var(--waymo-blue);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

.section-header-waymo h2 {
  font-size: clamp(2rem, 4vw, 4rem);
  line-height: 1.1;
}

.expertise-split-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  width: 100%;
}

.expertise-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  padding: 4.25rem 2.5rem 3.75rem;
  min-height: 470px;
  transition: filter 0.3s ease;
}

.panel-light {
  background-color: #f1f4f6;
  color: #1e293b;
}

.panel-dark {
  background-color: #2b2d2f;
  color: #ffffff;
}

.panel-accent {
  background-color: #dde4e8;
  color: #c2410c;
}

.panel-header {
  max-width: 340px;
}

.panel-header h3 {
  font-family: var(--font-heading);
  font-size: clamp(1.6rem, 2.2vw, 2rem);
  font-weight: 700;
  margin-bottom: 0.65rem;
  letter-spacing: -0.02em;
}

.panel-header p {
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}

.panel-light .panel-header p {
  color: #475569;
}

.panel-dark .panel-header p {
  color: rgba(255, 255, 255, 0.78);
}

.panel-accent .panel-header p {
  color: #9a3412;
}

.panel-visual {
  width: 100%;
  max-width: 300px;
  height: 210px;
  margin: 1.75rem auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.expertise-panel:hover .panel-visual {
  transform: translateY(-7px) scale(1.04);
}

.pole-cutout-img {
  max-width: 100%;
  max-height: 205px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 18px 22px rgba(15, 23, 42, 0.22));
}

/* Sleek Floating Laptop Mockup for Pôle Software */
.pole-laptop-mockup {
  width: 100%;
  max-width: 270px;
  display: flex;
  flex-direction: column;
  align-items: center;
  filter: drop-shadow(0 22px 28px rgba(0, 0, 0, 0.55));
}

.laptop-lid {
  width: 86%;
  background: #0d1117;
  border: 2px solid #4b5563;
  border-bottom: none;
  border-radius: 11px 11px 2px 2px;
  padding: 7px 7px 6px;
  position: relative;
}

.laptop-camera {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #374151;
  margin: 0 auto 4px;
}

.laptop-screen {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 3px;
  overflow: hidden;
  background: #ffffff;
}

.laptop-screen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.laptop-base {
  width: 100%;
  height: 11px;
  background: linear-gradient(180deg, #e5e7eb 0%, #cbd5e1 65%, #94a3b8 100%);
  border-radius: 2px 2px 10px 10px;
  position: relative;
  display: flex;
  justify-content: center;
}

.laptop-notch {
  width: 44px;
  height: 4px;
  background: #94a3b8;
  border-radius: 0 0 4px 4px;
}

.panel-pill-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  border: 1.5px solid currentColor;
  background: transparent;
  transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

.panel-pill-btn:hover {
  transform: translateY(-2px);
}

.panel-light .panel-pill-btn {
  color: #1e293b;
  border-color: #1e293b;
}

.panel-light .panel-pill-btn:hover {
  background-color: #1e293b;
  color: #ffffff;
}

.panel-dark .panel-pill-btn {
  color: #ffffff;
  border-color: #ffffff;
}

.panel-dark .panel-pill-btn:hover {
  background-color: #ffffff;
  color: #1e293b;
}

.panel-accent .panel-pill-btn {
  color: #c2410c;
  border-color: #c2410c;
}

.panel-accent .panel-pill-btn:hover {
  background-color: #c2410c;
  color: #ffffff;
}

/* Projects Showcase V2 (Tesla Style) */
.projects-showcase-v2 {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.featured-project-display {
  width: 100%;
  aspect-ratio: 21/9;
  background: #f4f4f4;
  border-radius: 24px;
  overflow: hidden;
}

.featured-project-display img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.projects-selector-v2 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.selector-item {
  cursor: pointer;
  padding-top: 1.5rem;
  opacity: 0.4;
  transition: opacity 0.3s;
}

.selector-item.active {
  opacity: 1;
}

.selector-line-box {
  width: 100%;
  height: 2px;
  background: #e5e7eb;
  margin-bottom: 1.5rem;
  position: relative;
}

.selector-line {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 0;
  background: #111827;
  transition: width 0.3s ease;
}

.selector-item.active .selector-line {
  width: 100%;
}

.selector-item h3 {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
  font-weight: 600;
  color: #111827;
}

.selector-item p {
  font-size: 0.95rem;
  line-height: 1.5;
  color: #4b5563;
}

/* Fade Transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.section-header-waymo.light h2 { color: #111827; }

/* Final CTA Banner (Clean Editorial Split + Back-to-Top Bar) */
.final-cta {
  background: #edf2f4;
  padding: 0;
  color: #1e293b;
}

.final-cta-inner {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: 3rem;
  padding-top: 4.5rem;
  padding-bottom: 4.5rem;
}

.final-cta-left h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.75rem, 2.8vw, 2.4rem);
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
  margin-bottom: 0.85rem;
}

.final-cta-left p {
  font-size: 1rem;
  color: #334155;
  line-height: 1.55;
  margin-bottom: 2rem;
  max-width: 480px;
}

.final-cta-btn {
  display: inline-block;
  padding: 0.72rem 2.1rem;
  border-radius: 9999px;
  border: 1.5px solid #007d82;
  background: transparent;
  color: #007d82;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

.final-cta-btn:hover {
  background: #007d82;
  color: #ffffff;
  transform: translateY(-2px);
}

.final-cta-illustration {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.final-cta-img {
  width: 100%;
  max-width: 560px;
  height: auto;
  display: block;
  mix-blend-mode: multiply;
}

.final-cta-bar {
  border-top: 1px solid #cbd5e1;
  background: #e6ecef;
}

.final-cta-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 58px;
}

.cta-bar-brand {
  display: inline-flex;
  align-items: center;
}

.cta-bar-brand img {
  height: 22px;
  width: auto;
  display: block;
}

.back-to-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 58px;
  padding: 0 0 0 1.75rem;
  border: none;
  border-left: 1px solid #cbd5e1;
  background: transparent;
  color: #334155;
  font-family: var(--font-main);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.back-to-top-btn .material-symbols-outlined {
  font-size: 1.2rem;
}

.back-to-top-btn:hover {
  color: #007d82;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  backdrop-filter: blur(10px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.modal-content {
  background: white;
  width: 100%;
  max-width: 1000px;
  border-radius: 40px;
  overflow: hidden;
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(0,0,0,0.1);
  cursor: pointer;
  z-index: 10;
}

.modal-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-body {
  padding: 4rem;
}

.modal-category {
  color: var(--waymo-blue);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.8rem;
}

.modal-body h2 {
  font-size: 2.5rem;
  margin: 1rem 0 2rem;
}

.modal-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 3rem;
}

.modal-tags {
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.modal-tags span {
  font-size: 0.85rem;
  color: #636366;
}

/* Promed Lite Spotlight Banner (Arduino VENTUNO Q inspired) */
.promed-spotlight-section {
  background: #ffffff;
  padding: 4.5rem 0;
}

.promed-banner {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 410px;
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  align-items: center;
  background: linear-gradient(112deg, #f6f7f9 0%, #f1f5f9 44%, #d5ebf4 64%, #4f9ed8 84%, #2c4ec7 100%);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
}

.promed-banner::before {
  content: '';
  position: absolute;
  top: -20%;
  right: 16%;
  width: 34%;
  height: 150%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.06));
  transform: skewX(-22deg);
  pointer-events: none;
  z-index: 1;
}

.promed-banner::after {
  content: '';
  position: absolute;
  top: -20%;
  right: -6%;
  width: 24%;
  height: 150%;
  background: linear-gradient(180deg, rgba(29, 78, 216, 0.28), rgba(14, 165, 233, 0.08));
  transform: skewX(-22deg);
  pointer-events: none;
  z-index: 1;
}

.promed-banner-content {
  position: relative;
  z-index: 2;
  padding: 3.5rem 2rem 3.5rem 4.25rem;
}

.promed-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #007d82;
  margin-bottom: 0.85rem;
}

.promed-banner-content h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.85rem, 3vw, 2.75rem);
  line-height: 1.16;
  color: #1f2937;
  font-weight: 700;
  margin-bottom: 1rem;
}

.promed-banner-content h2 sup {
  font-size: 0.55em;
  font-weight: 600;
}

.promed-subtitle {
  color: #475569;
  font-size: 0.98rem;
  line-height: 1.55;
  max-width: 460px;
  margin-bottom: 2rem;
}

.promed-discover-btn {
  display: inline-block;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 2.25rem;
  border-radius: 9999px;
  border: none;
  background: #007d82;
  color: #ffffff;
  font-family: var(--font-main);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(11, 122, 124, 0.28);
  transition: background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}

.promed-discover-btn:hover {
  background: #086264;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(11, 122, 124, 0.36);
}

.promed-banner-visual {
  position: relative;
  z-index: 2;
  padding: 2.5rem 3.5rem 2.5rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.promed-screen-stack {
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 310px;
}

.promed-screen {
  position: absolute;
  border-radius: 14px;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.85);
  background: #ffffff;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.promed-screen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.promed-screen-back {
  width: 78%;
  height: 220px;
  top: 6px;
  right: 0;
  transform: perspective(1000px) rotateY(-12deg) rotateX(4deg);
  box-shadow: 0 22px 45px rgba(15, 23, 42, 0.25);
  opacity: 0.94;
}

.promed-screen-front {
  width: 82%;
  height: 235px;
  bottom: 6px;
  left: 0;
  transform: perspective(1000px) rotateY(-10deg) rotateX(3deg);
  box-shadow: 0 28px 55px rgba(15, 23, 42, 0.32);
}

.promed-banner-visual:hover .promed-screen-front {
  transform: perspective(1000px) rotateY(-6deg) rotateX(1deg) translateY(-6px);
}

.promed-banner-visual:hover .promed-screen-back {
  transform: perspective(1000px) rotateY(-8deg) rotateX(2deg) translate(6px, -6px);
}

.promed-float-badge {
  position: absolute;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, rgba(94, 211, 209, 0.9), rgba(14, 148, 152, 0.88));
  border: 1.5px solid rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(10px);
  box-shadow: 0 12px 26px rgba(11, 122, 124, 0.35);
  z-index: 4;
}

.promed-float-badge .material-symbols-outlined {
  font-size: 1.65rem;
}

.promed-float-badge.badge-top {
  top: 38px;
  left: 34px;
}

.promed-float-badge.badge-bottom {
  bottom: 34px;
  right: 18px;
}

/* Promed Lite Discovery Modal */
.promed-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.82);
  backdrop-filter: blur(10px);
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;
}

.promed-modal {
  background: #ffffff;
  width: 100%;
  max-width: 1040px;
  max-height: 92vh;
  overflow-y: auto;
  border-radius: 24px;
  padding: 1.75rem 2rem 2rem;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.promed-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.promed-modal-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #007d82;
  margin-bottom: 0.25rem;
}

.promed-modal-title-group h3 {
  font-size: 1.5rem;
  color: #0f172a;
}

.promed-modal-close {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #1e293b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.promed-modal-close:hover {
  background: #e2e8f0;
}

.promed-gallery-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery-image-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0f172a;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.gallery-image-frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.gallery-counter {
  position: absolute;
  bottom: 12px;
  right: 14px;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
}

.gallery-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.22);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.gallery-nav:hover {
  background: #ffffff;
  transform: translateY(-50%) scale(1.08);
}

.gallery-nav.prev { left: 14px; }
.gallery-nav.next { right: 14px; }

.promed-gallery-caption {
  padding: 0.25rem 0.25rem 0;
}

.promed-gallery-caption h4 {
  font-size: 1.15rem;
  color: #0f172a;
  margin-bottom: 0.35rem;
}

.promed-gallery-caption p {
  color: #475569;
  font-size: 0.92rem;
  line-height: 1.55;
}

.promed-thumbnails {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.promed-thumb {
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 0.35rem;
  background: #f8fafc;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, transform 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.promed-thumb img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}

.promed-thumb span {
  font-size: 0.78rem;
  font-weight: 600;
  color: #334155;
  padding: 0 0.2rem;
}

.promed-thumb.active {
  border-color: #007d82;
  background: #eaf4f5;
}

.promed-thumb.active span {
  color: #007d82;
}

.promed-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}

.promed-feature-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.promed-feature-chips span {
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: #f1f5f9;
  color: #334155;
  font-size: 0.78rem;
  font-weight: 600;
}

.promed-demo-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.promed-demo-cta:hover {
  background: #086264;
  transform: translateY(-1px);
}

/* TechRoot Software Ecosystem Banner (Dark Split Style) */
.ecosystem-products-banner {
  padding: 4rem 0;
  background: linear-gradient(96deg, #10151b 0%, #151c24 38%, #22263f 72%, #31345c 100%);
  color: #ffffff;
  position: relative;
  overflow: hidden;
}

.ecosystem-banner-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
}

.ecosystem-banner-left {
  max-width: 460px;
  flex-shrink: 0;
}

.ecosystem-banner-left h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2.5vw, 2.05rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.25;
  margin-bottom: 1.5rem;
}

.ecosystem-learn-btn {
  display: inline-block;
  padding: 0.72rem 1.85rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}

.ecosystem-learn-btn:hover {
  background: #ffffff;
  color: #10151b;
  transform: translateY(-2px);
}

.ecosystem-logos-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(175px, 1fr));
  gap: 0.85rem;
}

.ecosystem-logo-link {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.75rem 1.1rem;
  text-decoration: none;
  color: #ffffff;
  position: relative;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.ecosystem-logo-link:hover {
  border-color: rgba(255, 255, 255, 0.22);
}

.ecosystem-logo-link:hover {
  background: rgba(255, 255, 255, 0.08);
  transform: translateY(-3px);
}

.eco-logo-mark {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

.eco-logo-mark.eco-logo-light {
  background: #ffffff;
  padding: 6px;
}

.ecosystem-logo-link:hover .eco-logo-mark {
  transform: scale(1.06);
}

.eco-logo-mark img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.eco-logo-text {
  display: flex;
  flex-direction: column;
}

.eco-logo-name {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.01em;
}

.eco-logo-hint {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.62);
  transition: color 0.25s ease;
}

.ecosystem-logo-link:hover .eco-logo-hint {
  color: #7dd3fc;
}

.promed-modal-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.promed-page-link {
  display: inline-flex;
  align-items: center;
  padding: 0.72rem 1.3rem;
  border-radius: 9999px;
  border: 1.5px solid #007d82;
  color: #007d82;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 700;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.promed-page-link:hover {
  background: #eaf4f5;
}

/* Use Cases & Success Stories Section (Arduino style) */
.usecases-section {
  background: #ffffff;
  padding: 5.5rem 0;
}

.usecases-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.usecases-header h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.9rem, 3vw, 2.5rem);
  font-weight: 700;
  color: #1e293b;
  line-height: 1.15;
}

.usecases-arrows {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.uc-arrow-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #1e293b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
}

.uc-arrow-btn:hover:not(:disabled) {
  background: #f1f5f9;
  border-color: #64748b;
}

.uc-arrow-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.usecases-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.usecase-card {
  text-decoration: none;
  color: inherit;
  background: #f1f4f6;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  cursor: pointer;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, background-color 0.28s ease;
}

.usecase-card:hover {
  transform: translateY(-5px);
  background: #f8fafc;
  border-color: #cbd5e1;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
}

.usecase-card-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.05rem;
}

.usecase-tag {
  display: inline-block;
  padding: 0.3rem 0.68rem;
  border-radius: 5px;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.usecase-card h3 {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.42;
  color: #1e293b;
}

.usecase-card-image {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  overflow: hidden;
  background: #e2e8f0;
}

.usecase-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.usecase-card:hover .usecase-card-image img {
  transform: scale(1.05);
}

.usecases-pagination {
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
}

.uc-dot {
  width: 9px;
  height: 9px;
  border-radius: 9999px;
  border: 1.5px solid #94a3b8;
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: width 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
}

.uc-dot.active {
  width: 34px;
  background: #64748b;
  border-color: #64748b;
}

/* Use Case Detail Modal */
.uc-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
  z-index: 2200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  overflow-y: auto;
}

.uc-modal {
  position: relative;
  width: 100%;
  max-width: 820px;
  max-height: 92vh;
  overflow-y: auto;
  background: #ffffff;
  border-radius: 22px;
  box-shadow: 0 30px 65px rgba(0, 0, 0, 0.35);
}

.uc-modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 4;
}

.uc-modal-hero {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 8;
  overflow: hidden;
  background: #0f172a;
}

.uc-modal-hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.uc-modal-tag {
  position: absolute;
  bottom: 1rem;
  left: 1.5rem;
}

.uc-modal-body {
  padding: 2rem;
}

.uc-modal-body h3 {
  font-size: 1.55rem;
  color: #0f172a;
  line-height: 1.25;
  margin-bottom: 0.75rem;
}

.uc-modal-lead {
  color: #475569;
  font-size: 0.98rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.uc-story-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.uc-story-box {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.1rem;
}

.uc-story-box.highlight {
  background: #eaf4f5;
  border-color: #99f6e4;
}

.uc-story-label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #007d82;
  margin-bottom: 0.45rem;
}

.uc-story-box p {
  font-size: 0.86rem;
  line-height: 1.55;
  color: #334155;
}

.uc-modal-footer {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
  padding-top: 1.25rem;
  border-top: 1px solid #e2e8f0;
}

.uc-primary-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  border-radius: 9999px;
  background: var(--waymo-blue);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 700;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.uc-primary-link:hover {
  transform: translateY(-1px);
  opacity: 0.92;
}

.uc-secondary-link {
  display: inline-flex;
  align-items: center;
  padding: 0.78rem 1.4rem;
  border-radius: 9999px;
  border: 1.5px solid #cbd5e1;
  color: #1e293b;
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.uc-secondary-link:hover {
  background: #f8fafc;
}

/* Solutions Pillars Section (3 Tall Color-Blocked Cards) */
.solutions-pillars-section {
  background: #ffffff;
  padding: 5rem 0 2rem;
}

.pillars-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.35rem;
}

.pillar-tall-card {
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 540px;
  color: #ffffff;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.pillar-tall-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.16);
}

.pillar-charcoal {
  background-color: #2b2d2f;
  --pillar-bg: #2b2d2f;
}

.pillar-teal {
  background-color: #005c63;
  --pillar-bg: #005c63;
}

.pillar-orange {
  background-color: #a83b05;
  --pillar-bg: #a83b05;
}

.pillar-card-content {
  padding: 2.25rem 2rem 1.75rem;
  position: relative;
  z-index: 2;
}

.pillar-badge {
  display: inline-block;
  padding: 0.32rem 0.72rem;
  border-radius: 5px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.pillar-card-content h3 {
  font-family: var(--font-heading);
  font-size: clamp(1.55rem, 2.2vw, 1.95rem);
  font-weight: 700;
  line-height: 1.2;
  color: #ffffff;
  margin-bottom: 0.9rem;
}

.pillar-card-content p {
  font-size: 0.95rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.84);
  margin-bottom: 1.75rem;
}

.pillar-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.pillar-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.65rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.88);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.pillar-pill-btn:hover {
  background: #ffffff;
  color: var(--pillar-bg);
}

.pillar-text-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: opacity 0.2s ease;
}

.pillar-text-link:hover {
  opacity: 0.75;
  text-decoration: underline;
}

.pillar-card-visual {
  position: relative;
  width: 100%;
  height: 235px;
  margin-top: auto;
  overflow: hidden;
}

.pillar-card-visual::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 90px;
  background: linear-gradient(to bottom, var(--pillar-bg) 0%, transparent 100%);
  z-index: 2;
  pointer-events: none;
}

.pillar-card-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}

.pillar-tall-card:hover .pillar-card-visual img {
  transform: scale(1.06);
}

/* IoT Devices & Hardware Solutions Section (3 Featured Devices) */
.iot-devices-section {
  background: #ffffff;
  padding: 4.5rem 0 2.5rem;
}

.iot-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.iot-section-header h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.85rem, 2.8vw, 2.35rem);
  font-weight: 700;
  color: #1e293b;
  line-height: 1.15;
}

.iot-pole-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #007d82;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: opacity 0.2s ease;
}

.iot-pole-link .material-symbols-outlined {
  font-size: 1rem;
}

.iot-pole-link:hover {
  opacity: 0.75;
}

.iot-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}

.iot-news-card {
  text-decoration: none;
  color: inherit;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.iot-news-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.08);
}

.iot-card-thumb {
  width: 100%;
  height: 270px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.iot-card-thumb.thumb-studio {
  background: radial-gradient(circle at 50% 45%, #f8fafb 0%, #e7eef1 100%);
  padding: 0.85rem 1rem 0.5rem;
}

.iot-card-thumb.thumb-dark {
  background: #0f172a;
}

.iot-thumb-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.iot-thumb-media.thumb-studio-cutout {
  width: auto;
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.iot-news-card:hover .iot-thumb-media {
  transform: scale(1.04);
}

.iot-news-body {
  padding: 1.35rem 1.4rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  flex: 1;
}

.iot-news-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.iot-news-tag {
  display: inline-block;
  padding: 0.26rem 0.65rem;
  border-radius: 4px;
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.iot-news-sub {
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  white-space: nowrap;
}

.iot-news-body h3 {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.4;
  color: #1e293b;
}

.iot-device-badge {
  display: inline-block;
  align-self: flex-start;
  color: #007d82;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.55rem;
}

.iot-media-switcher {
  position: absolute;
  bottom: 14px;
  right: 14px;
  display: flex;
  gap: 0.35rem;
  padding: 0.25rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(8px);
}

.media-tab-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.78);
  padding: 0.32rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.media-tab-btn.active {
  background: #ffffff;
  color: #0f172a;
}
/* IoT Device Modal */
.iot-modal {
  position: relative;
  width: 100%;
  max-width: 920px;
  max-height: 92vh;
  overflow-y: auto;
  background: #ffffff;
  border-radius: 22px;
  box-shadow: 0 30px 65px rgba(0, 0, 0, 0.38);
}

.iot-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
}

.iot-modal-media {
  position: relative;
  min-height: 380px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.iot-modal-media.stage-light, .iot-modal-media.stage-studio {
  background: #ffffff;
  padding: 1.25rem;
  border-right: 1px solid #f1f5f9;
}

.iot-modal-media.stage-dark {
  background: #111827;
}

.iot-modal-media-el {
  width: 100%;
  height: 100%;
  max-height: 440px;
  object-fit: contain;
  display: block;
}

.iot-modal-media-el.media-cover {
  object-fit: cover;
}

.iot-modal-body {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.iot-modal-body h3 {
  font-size: 1.7rem;
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.iot-modal-desc {
  color: #475569;
  font-size: 0.95rem;
  line-height: 1.58;
  margin-bottom: 1.5rem;
}

.iot-modal-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.iot-modal-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: #334155;
  line-height: 1.45;
}

.iot-modal-list .material-symbols-outlined {
  font-size: 1.15rem;
  color: #007d82;
  flex-shrink: 0;
  margin-top: 1px;
}

.iot-modal-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

/* Trusted Partners Section */
.partners-trust-section {
  background: #f4f7f8;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  padding: 4rem 0;
}

.partners-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.partners-eyebrow {
  display: inline-block;
  color: #007d82;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.45rem;
}

.partners-header h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 700;
  color: #1e293b;
}

.partners-logos-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  align-items: center;
}

.partner-logo-tile {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  height: 92px;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.partner-logo-tile:hover {
  transform: translateY(-3px);
  border-color: #cbd5e1;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.06);
}

.partner-logo-tile img {
  max-width: 100%;
  max-height: 54px;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

.partner-logo-tile img.logo-dark-tint {
  filter: brightness(0) opacity(0.84);
}

@media (max-width: 1024px) {
  section {
    padding: 60px 0;
  }
  .hero-section {
    padding-top: 100px;
    text-align: center;
  }
  .hero-content-uber {
    margin: 0 auto;
  }
  .hero-actions-clean {
    justify-content: center;
  }
  .hero-search-bar {
    flex-direction: column;
    background: transparent;
    box-shadow: none;
    padding: 0;
  }
  .input-group, .select-group {
    border-radius: 4px;
    margin-bottom: 8px;
  }
  .search-btn {
    width: 100%;
    padding: 16px;
    border-radius: 4px;
  }
  .expertise-split-grid, .projects-selector-v2, .modal-content {
    grid-template-columns: 1fr;
  }
  .expertise-panel {
    min-height: auto;
    padding: 3.5rem 1.5rem;
  }
  .featured-project-display {
    aspect-ratio: 16/10;
  }
  .selector-item {
    padding: 1.5rem 0;
    border-bottom: 1px solid rgba(0,0,0,0.05);
  }
  .selector-item:last-child {
    border-bottom: none;
  }
  .selector-line-box {
    margin-bottom: 1rem;
  }
  .promed-spotlight-section {
    padding: 3rem 0;
  }
  .promed-banner {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .promed-banner-content {
    padding: 2.5rem 1.75rem 1.5rem;
    text-align: center;
  }
  .promed-subtitle {
    margin-left: auto;
    margin-right: auto;
  }
  .promed-banner-visual {
    padding: 1rem 1.5rem 2.5rem;
  }
  .promed-screen-stack {
    max-width: 400px;
    height: 240px;
  }
  .promed-screen-back {
    height: 170px;
  }
  .promed-screen-front {
    height: 185px;
  }
  .promed-float-badge {
    width: 44px;
    height: 44px;
  }
  .promed-modal {
    padding: 1.25rem;
  }
  .promed-thumbnails {
    grid-template-columns: repeat(2, 1fr);
  }
  .ecosystem-products-banner {
    padding: 3.25rem 0;
  }
  .ecosystem-banner-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
  }
  .ecosystem-logos-row {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  .ecosystem-logo-link {
    padding: 0.75rem;
    background: rgba(255, 255, 255, 0.05);
  }
  .ecosystem-logo-link + .ecosystem-logo-link::before {
    display: none;
  }
  .usecases-section {
    padding: 3.75rem 0;
  }
  .usecases-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .uc-story-grid {
    grid-template-columns: 1fr;
  }
  .final-cta-inner {
    grid-template-columns: 1fr;
    padding-top: 3.25rem;
    padding-bottom: 3.25rem;
    gap: 2rem;
  }
  .final-cta-illustration {
    justify-content: center;
  }
  .about-split-showcase {
    grid-template-columns: 1fr;
  }
  .about-split-left {
    min-height: 380px;
    padding: 3.5rem 6%;
  }
  .split-tile {
    padding: 2.5rem 6%;
  }
  .iot-devices-section {
    padding: 3.75rem 0;
  }
  .partners-logos-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .iot-cards-grid {
    grid-template-columns: 1fr;
  }
  .iot-modal-grid {
    grid-template-columns: 1fr;
  }
  .pillars-cards-grid {
    grid-template-columns: 1fr;
  }
  .pillar-tall-card {
    min-height: 460px;
  }
}

@media (max-width: 640px) {
  section {
    padding: 48px 0;
  }
  .hero-section {
    min-height: 78vh;
    padding: 108px 0 60px;
  }
  .hero-content-uber h1 {
    font-size: clamp(2.15rem, 8.5vw, 3rem);
    margin-bottom: 1rem;
  }
  .hero-sub {
    font-size: 1.05rem;
    line-height: 1.5;
    margin-bottom: 1.75rem;
  }
  .hero-actions-clean {
    justify-content: center;
    gap: 0.75rem;
  }
  .hero-btn-primary,
  .hero-btn-outline {
    width: 100%;
    justify-content: center;
    padding: 0.85rem 1.4rem;
    font-size: 0.9rem;
  }
  .expertise-header {
    padding: 2.5rem 0 1.75rem;
  }
  .expertise-panel {
    padding: 2.5rem 1.25rem;
  }
  .panel-visual {
    max-width: 100%;
    overflow: hidden;
  }
  .pole-cutout-img {
    max-width: 85%;
    max-height: 210px;
  }
  .pole-laptop-mockup {
    max-width: 290px;
  }
  .promed-banner-content {
    padding: 2rem 1.25rem 1.25rem;
  }
  .promed-banner-content h2 {
    font-size: 1.7rem;
  }
  .promed-banner-visual {
    padding: 0.75rem 1rem 2rem;
    overflow: hidden;
  }
  .promed-screen-stack {
    max-width: 100%;
    height: 205px;
  }
  .promed-screen-back {
    width: 78%;
    height: 145px;
  }
  .promed-screen-front {
    width: 82%;
    height: 160px;
  }
  .promed-float-badge {
    width: 36px;
    height: 36px;
  }
  .ecosystem-products-banner {
    padding: 2.5rem 0;
  }
  .ecosystem-banner-left h2 {
    font-size: 1.5rem;
  }
  .ecosystem-logos-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.65rem;
  }
  .ecosystem-logo-link {
    padding: 0.7rem 0.5rem;
  }
  .pillar-tall-card {
    min-height: 350px;
  }
  .pillar-tall-content {
    padding: 1.5rem;
  }
  .iot-card-stage {
    height: 210px;
  }
  .partners-section {
    padding: 3rem 0;
  }
  .partners-logos-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  .partner-logo-tile {
    height: 76px;
    padding: 0.75rem;
  }
  .usecases-header {
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .usecases-header h2 {
    font-size: 1.6rem;
  }
  .usecases-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .usecase-card {
    min-height: auto;
    padding: 1.25rem;
  }
  .usecase-card h3 {
    font-size: 1.05rem;
    margin-bottom: 1rem;
  }
  .usecase-card-image {
    height: 180px;
  }
  .iot-cards-grid {
    grid-template-columns: 1fr;
  }
  .about-split-left {
    min-height: 320px;
    padding: 2.5rem 1.25rem;
  }
  .about-split-left h2 {
    font-size: 1.75rem;
  }
  .split-tile {
    padding: 2rem 1.25rem;
  }
  .final-cta-inner {
    padding-top: 2.5rem;
    padding-bottom: 2.5rem;
    text-align: center;
  }
  .final-cta-left p {
    margin-left: auto;
    margin-right: auto;
  }
  .final-cta-img {
    max-width: 100%;
    height: auto;
  }
  .final-cta-bar-inner {
    flex-wrap: wrap;
    gap: 0.75rem;
  }
}
</style>
