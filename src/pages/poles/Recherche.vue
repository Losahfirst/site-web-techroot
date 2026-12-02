<template>
  <div class="pole-page">
    <!-- Hero Section -->
    <section class="pole-hero">
      <div class="container pole-hero-grid">
        <div class="pole-hero-content">
          <span class="pole-badge">PÔLE R&amp;D · CO-CONCEPTION &amp; PROTOTYPAGE SUR-MESURE</span>
          <h1>Explorer le <span class="accent">futur</span> &amp; inventer l'innovation</h1>
          <p class="pole-lead">
            Notre laboratoire R&amp;D co-conçoit sur-mesure vos prototypes IA, IoT, robotiques et énergétiques, de la preuve de concept jusqu'à l'industrialisation.
          </p>
          <div class="pole-hero-actions">
            <a href="#lab" class="btn-pole-primary">
              <span>Le DigiLab Innovation</span>
              <span class="material-symbols-outlined">south</span>
            </a>
            <router-link to="/contact" class="btn-pole-outline">
              Proposer un projet
            </router-link>
          </div>
        </div>

        <div class="pole-hero-visual">
          <img src="/images/pillars/robotique-rd.jpg" alt="Laboratoire Recherche et Développement TechRoot" class="hero-framed-img" />
        </div>
      </div>
    </section>

    <!-- Research Areas Section -->
    <section class="pole-section white-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Domaines de Recherche</span>
          <h2>Nos Axes d'Innovation</h2>
          <p>Nous explorons les technologies émergentes pour répondre aux grands défis industriels et sociétaux.</p>
        </div>

        <div class="cards-grid-4">
          <div class="pole-card" v-for="(area, index) in researchAreas" :key="index">
            <div class="pole-icon">
              <span class="material-symbols-outlined">{{ area.icon }}</span>
            </div>
            <h3>{{ area.title }}</h3>
            <p>{{ area.description }}</p>
            <div class="area-tags">
              <span v-for="tag in area.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DigiLab Section -->
    <section id="lab" class="pole-section soft-bg">
      <div class="container split-showcase">
        <div class="split-text">
          <span class="section-eyebrow">Notre Laboratoire</span>
          <h2>DigiLab Innovation</h2>
          <p>
            Notre laboratoire de R&amp;D réunit chercheurs, ingénieurs embarqués et spécialistes IA pour prototyper, tester et industrialiser rapidement.
          </p>
          <ul class="lab-features">
            <li>
              <span class="material-symbols-outlined">computer</span>
              <span>Stations de calcul IA haute performance</span>
            </li>
            <li>
              <span class="material-symbols-outlined">smart_toy</span>
              <span>Bancs d'essai IoT, électronique et robotique</span>
            </li>
            <li>
              <span class="material-symbols-outlined">view_in_ar</span>
              <span>Lab VR/AR immersif et simulation</span>
            </li>
            <li>
              <span class="material-symbols-outlined">print</span>
              <span>Imprimantes 3D industrielles &amp; prototypage rapide</span>
            </li>
          </ul>
        </div>

        <div class="split-photo">
          <img src="https://tpw.ch/wp-content/uploads/2022/06/Lokstadt_FabLab.jpeg" alt="DigiLab Innovation TechRoot" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Publications / R&D Projects Section -->
    <section class="pole-section white-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Projets R&amp;D</span>
          <h2>Nos Travaux de Recherche</h2>
          <p>Programmes menés avec nos partenaires universitaires et industriels.</p>
        </div>

        <div class="publications-grid">
          <button
            type="button"
            class="publication-card"
            v-for="(pub, index) in publications"
            :key="index"
            @click="openModal(pub)"
          >
            <div class="pub-top">
              <span class="pub-type">{{ pub.type }}</span>
              <span :class="['status-badge', pub.status]">
                <span class="material-symbols-outlined">
                  {{ pub.status === 'completed' ? 'check_circle' : pub.status === 'ongoing' ? 'sync' : 'hourglass_empty' }}
                </span>
                {{ pub.date }}
              </span>
            </div>
            <h3>{{ pub.title }}</h3>
            <p class="pub-authors">{{ pub.authors }}</p>
            <span class="pub-cta">
              Voir les détails
              <span class="material-symbols-outlined">arrow_forward</span>
            </span>
          </button>
        </div>
      </div>
    </section>

    <!-- Project Modal -->
    <Teleport to="body">
      <div class="modal-overlay" v-if="showModal && selectedProject" @click.self="closeModal">
        <div class="modal-box">
          <button type="button" class="modal-close" @click="closeModal" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>

          <div class="modal-header">
            <div class="pub-top">
              <span class="pub-type">{{ selectedProject.type }}</span>
              <span :class="['status-badge', selectedProject.status]">{{ selectedProject.date }}</span>
            </div>
            <h2>{{ selectedProject.title }}</h2>
            <p class="modal-partners">{{ selectedProject.authors }}</p>
          </div>

          <div class="modal-body">
            <div class="modal-block">
              <h4><span class="material-symbols-outlined">description</span> Description</h4>
              <p>{{ selectedProject.description }}</p>
            </div>

            <div class="modal-block">
              <h4><span class="material-symbols-outlined">checklist</span> Objectifs</h4>
              <ul>
                <li v-for="(obj, i) in selectedProject.objectives" :key="i">
                  <span class="material-symbols-outlined">check_circle</span>
                  <span>{{ obj }}</span>
                </li>
              </ul>
            </div>

            <div class="modal-block" v-if="selectedProject.technologies?.length">
              <h4><span class="material-symbols-outlined">code</span> Technologies</h4>
              <div class="tech-tags">
                <span v-for="tech in selectedProject.technologies" :key="tech">{{ tech }}</span>
              </div>
            </div>

            <div class="modal-impact" v-if="selectedProject.impact">
              <span class="material-symbols-outlined">trending_up</span>
              <span><strong>Impact :</strong> {{ selectedProject.impact }}</span>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Conception sur-mesure -->
    <CustomDesignBanner
      title="R&amp;D et prototypage sur-mesure avec notre DigiLab"
      description="Vous souhaitez transformer un défi technique ou une idée innovante en produit concret ? Nos chercheurs et ingénieurs co-conçoivent votre PoC et votre prototype industriel."
      :highlights="[
        'Étude de faisabilité & preuve de concept (PoC) rapide',
        'Co-conception IA, Edge Computing, IoT & mécatronique',
        'Transfert technologique & passage à l’échelle'
      ]"
      ctaLabel="Lancer une étude R&amp;D sur-mesure"
    />

    <!-- Clean Bottom CTA -->
    <section class="pole-cta-band">
      <div class="container pole-cta-inner">
        <div>
          <h2>Un projet de recherche ou de co-développement ?</h2>
          <p>Collaborons sur des prototypes ambitieux, de l'étude de faisabilité à l'industrialisation.</p>
        </div>
        <router-link to="/contact" class="btn-pole-primary">
          <span>Proposer un Projet</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CustomDesignBanner from '../../components/CustomDesignBanner.vue'

const researchAreas = ref([
  {
    icon: 'psychology',
    title: 'Intelligence Artificielle',
    description: 'Machine Learning, Deep Learning et vision par ordinateur pour des systèmes autonomes.',
    tags: ['ML / DL', 'NLP', 'Computer Vision']
  },
  {
    icon: 'sensors',
    title: 'Internet des Objets',
    description: "Solutions IoT connectées et basse consommation pour l'industrie et la ville intelligente.",
    tags: ['Smart City', 'Industrie 4.0', 'Capteurs']
  },
  {
    icon: 'hub',
    title: 'Traçabilité & Blockchain',
    description: 'Architectures sécurisées pour la certification de données et les chaînes logistiques.',
    tags: ['Smart Contracts', 'Certification', 'Traçabilité']
  },
  {
    icon: 'view_in_ar',
    title: 'Réalité Augmentée / VR',
    description: "Expériences immersives pour la formation technique, la maintenance et l'industrie.",
    tags: ['XR', 'Jumeau Numérique', 'Formation']
  }
])

const publications = ref([
  {
    type: 'Projet R&D',
    title: 'AgRECA – Dispositif intelligent de phénotypage et détection des maladies des plantes par IA',
    authors: 'TechRoot & REVA University',
    date: 'Terminé',
    status: 'completed',
    description: "Développement d'un système embarqué intelligent capable d'analyser en temps réel l'état de santé des plantes, de détecter précocement les maladies et de fournir des recommandations de traitement grâce à l'intelligence artificielle.",
    objectives: [
      "Conception d'un dispositif portable de phénotypage",
      "Développement d'algorithmes de détection de maladies par vision par ordinateur",
      "Création d'une base de données de référence des pathologies végétales",
      "Mise en place d'un système d'alertes et recommandations automatisées"
    ],
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Raspberry Pi', 'IoT'],
    impact: "Agriculture de précision en Afrique de l'Ouest"
  },
  {
    type: 'Projet R&D',
    title: 'Compteur électrique intelligent & plateforme web de gestion énergétique',
    authors: 'TechRoot & Eranove Academy / CIE',
    date: 'En cours',
    status: 'ongoing',
    description: 'Conception et développement de compteurs électriques intelligents avec communication à distance, couplés à une plateforme web permettant le suivi en temps réel de la consommation énergétique et la gestion optimisée des ressources.',
    objectives: [
      'Développement du hardware du compteur intelligent',
      'Mise en place de la communication IoT sécurisée',
      'Création du dashboard de visualisation temps réel',
      "Implémentation d'algorithmes de prédiction de consommation"
    ],
    technologies: ['ESP32', 'LoRaWAN', 'Vue.js', 'Node.js', 'MongoDB'],
    impact: "Transition énergétique et smart grid en Côte d'Ivoire"
  },
  {
    type: 'Innovation',
    title: "Gravity Power Generation – Système de production d'énergie par gravité",
    authors: 'TechRoot & CIPREL / ATINKOU',
    date: 'En négociation',
    status: 'negotiation',
    description: "Recherche et développement d'un système innovant de production d'énergie utilisant la force gravitationnelle comme source principale, une alternative écologique et durable aux énergies fossiles.",
    objectives: [
      'Étude de faisabilité et modélisation du système',
      'Conception du prototype mécanique',
      "Tests d'efficacité et optimisation du rendement",
      "Préparation de la phase d'industrialisation"
    ],
    technologies: ['CAO/FAO', 'Simulation énergétique', 'Électronique de puissance'],
    impact: "Énergie renouvelable innovante pour l'Afrique"
  },
  {
    type: 'Projet R&D',
    title: 'Balances connectées intelligentes pour traçabilité logistique',
    authors: 'TechRoot & DJOLI',
    date: 'En cours',
    status: 'ongoing',
    description: "Développement de balances industrielles connectées permettant la pesée automatisée, la traçabilité complète des produits et l'intégration avec les systèmes de gestion d'entrepôt et de logistique.",
    objectives: [
      'Conception électronique des capteurs de poids haute précision',
      'Développement du firmware embarqué',
      "Création de l'API d'intégration avec les ERP",
      'Mise en place du système de traçabilité cloud'
    ],
    technologies: ['STM32', 'MQTT', 'REST API', 'Vue.js', 'PostgreSQL'],
    impact: 'Digitalisation de la chaîne logistique en Afrique'
  },
  {
    type: 'Partenariat',
    title: "Compteurs d'eau intelligents – Production et assemblage",
    authors: 'TechRoot & HYDRODRIP (Afrique du Sud)',
    date: 'En cours',
    status: 'ongoing',
    description: "Partenariat stratégique pour la production et l'assemblage local de compteurs d'eau intelligents, permettant une gestion optimisée des ressources hydriques avec détection de fuites et facturation automatisée.",
    objectives: [
      'Transfert de technologie et formation des équipes',
      "Mise en place de la ligne d'assemblage locale",
      'Adaptation aux normes et réglementations locales',
      'Développement du réseau de distribution régional'
    ],
    technologies: ['NB-IoT', 'Capteurs ultrasoniques', 'Cloud computing'],
    impact: "Gestion durable de l'eau en Afrique de l'Ouest"
  },
  {
    type: 'Innovation',
    title: 'TV on Wheel – Écrans publicitaires intelligents avec analyse comportementale IA',
    authors: 'TechRoot & ADGroupe',
    date: 'Incubation',
    status: 'incubation',
    description: "Projet d'écrans publicitaires mobiles intelligents intégrant des capteurs et de l'IA pour analyser l'audience en temps réel, adapter le contenu diffusé et mesurer l'impact des campagnes publicitaires.",
    objectives: [
      "Développement du système de détection d'audience",
      "Création des algorithmes d'analyse comportementale",
      'Mise en place du système de diffusion adaptative',
      'Dashboard analytique pour les annonceurs'
    ],
    technologies: ['Computer Vision', 'Edge AI', 'Android', 'Cloud Analytics'],
    impact: 'Révolution de la publicité extérieure intelligente'
  }
])

const showModal = ref(false)
const selectedProject = ref(null)

const openModal = (project) => {
  selectedProject.value = project
  showModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  showModal.value = false
  selectedProject.value = null
  document.body.style.overflow = ''
}
</script>
<style scoped>
.pole-page {
  background: #ffffff;
  color: #1e293b;
}

.pole-hero {
  background: linear-gradient(100deg, #0d131a 0%, #161f2c 55%, #1e293b 100%);
  color: #ffffff;
  padding: 136px 0 88px;
}

.pole-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 3.5rem;
  align-items: center;
}

.pole-badge {
  display: inline-block;
  color: var(--waymo-blue);
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.pole-hero-content h1 {
  font-family: var(--font-heading);
  font-size: clamp(2.3rem, 4.4vw, 3.8rem);
  line-height: 1.08;
  color: #ffffff;
  margin-bottom: 1.25rem;
}

.pole-hero-content .accent {
  color: var(--waymo-blue);
}

.pole-lead {
  font-size: 1.12rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.82);
  max-width: 540px;
  margin-bottom: 2.25rem;
}

.pole-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.btn-pole-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 1.85rem;
  border-radius: 9999px;
  background: var(--waymo-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.btn-pole-primary:hover {
  transform: translateY(-2px);
  opacity: 0.92;
}

.btn-pole-outline {
  display: inline-flex;
  align-items: center;
  padding: 0.83rem 1.7rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: background-color 0.2s ease;
}

.btn-pole-outline:hover {
  background: rgba(255, 255, 255, 0.1);
}

.pole-hero-visual {
  display: flex;
  justify-content: center;
}

.hero-framed-img {
  width: 100%;
  max-width: 480px;
  height: 360px;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
}

.pole-section {
  padding: 5.5rem 0;
}

.white-bg {
  background: #ffffff;
}

.soft-bg {
  background: #f8fafc;
}

.pole-head {
  max-width: 680px;
  margin-bottom: 3rem;
}

.pole-head.center {
  text-align: center;
  margin-left: auto;
  margin-right: auto;
}

.section-eyebrow {
  display: inline-block;
  color: #007d82;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.6rem;
}

.pole-head h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.85rem, 3vw, 2.5rem);
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.pole-head p {
  color: #64748b;
  font-size: 1.05rem;
  line-height: 1.6;
}

/* Research Areas Grid */
.cards-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.pole-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.pole-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.07);
}

.pole-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(255, 107, 0, 0.1);
  color: var(--waymo-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.15rem;
}

.pole-card h3 {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: #0f172a;
  margin-bottom: 0.6rem;
}

.pole-card p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.55;
  margin-bottom: 1.25rem;
  flex: 1;
}

.area-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.area-tags span {
  background: #f1f5f9;
  color: #334155;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.28rem 0.6rem;
  border-radius: 9999px;
}

/* DigiLab Split */
.split-showcase {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3.5rem;
  align-items: center;
}

.split-text h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.85rem, 3vw, 2.4rem);
  color: #0f172a;
  margin-bottom: 0.9rem;
}

.split-text > p {
  color: #64748b;
  font-size: 1.02rem;
  line-height: 1.65;
  margin-bottom: 1.5rem;
}

.lab-features {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.lab-features li {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.1rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.94rem;
  font-weight: 500;
  color: #1e293b;
}

.lab-features .material-symbols-outlined {
  color: var(--waymo-blue);
  font-size: 1.3rem;
}

.split-photo img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.12);
}

/* Publications Grid */
.publications-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.publication-card {
  text-align: left;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.6rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.publication-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.08);
}

.pub-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
  flex-wrap: wrap;
}

.pub-type {
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #007d82;
  background: rgba(0, 125, 130, 0.1);
  padding: 0.28rem 0.65rem;
  border-radius: 9999px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.26rem 0.65rem;
  border-radius: 9999px;
}

.status-badge .material-symbols-outlined {
  font-size: 0.9rem;
}

.status-badge.completed {
  background: #dcfce7;
  color: #166534;
}

.status-badge.ongoing {
  background: #dbeafe;
  color: #1e40af;
}

.status-badge.negotiation,
.status-badge.incubation {
  background: #fef3c7;
  color: #92400e;
}

.publication-card h3 {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  line-height: 1.35;
  color: #0f172a;
  margin-bottom: 0.65rem;
  flex: 1;
}

.pub-authors {
  font-size: 0.86rem;
  color: #64748b;
  margin-bottom: 1.15rem;
}

.pub-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--waymo-blue);
  font-weight: 700;
  font-size: 0.84rem;
}

.pub-cta .material-symbols-outlined {
  font-size: 0.98rem;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.modal-box {
  position: relative;
  background: #ffffff;
  border-radius: 18px;
  max-width: 680px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 1.15rem;
  right: 1.15rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.modal-header {
  padding-right: 2.5rem;
  margin-bottom: 1.4rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h2 {
  font-family: var(--font-heading);
  font-size: 1.45rem;
  line-height: 1.3;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.modal-partners {
  color: #64748b;
  font-size: 0.92rem;
  font-weight: 600;
}

.modal-block {
  margin-bottom: 1.3rem;
}

.modal-block h4 {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-heading);
  font-size: 1rem;
  color: #0f172a;
  margin-bottom: 0.55rem;
}

.modal-block h4 .material-symbols-outlined {
  color: var(--waymo-blue);
  font-size: 1.15rem;
}

.modal-block p {
  color: #475569;
  font-size: 0.94rem;
  line-height: 1.6;
}

.modal-block ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.modal-block li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: #334155;
}

.modal-block li .material-symbols-outlined {
  color: #007d82;
  font-size: 1.05rem;
  margin-top: 0.1rem;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tech-tags span {
  padding: 0.32rem 0.72rem;
  border-radius: 9999px;
  background: #f1f5f9;
  color: #0f172a;
  font-size: 0.8rem;
  font-weight: 600;
}

.modal-impact {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(0, 125, 130, 0.08);
  color: #0f172a;
  padding: 0.9rem 1.1rem;
  border-radius: 12px;
  font-size: 0.9rem;
}

.modal-impact .material-symbols-outlined {
  color: #007d82;
}

/* Bottom CTA Band */
.pole-cta-band {
  background: #0f172a;
  color: #ffffff;
  padding: 4.5rem 0;
}

.pole-cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.pole-cta-inner h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.65rem, 2.8vw, 2.25rem);
  color: #ffffff;
  margin-bottom: 0.45rem;
}

.pole-cta-inner p {
  color: rgba(255, 255, 255, 0.78);
  font-size: 1rem;
}

@media (max-width: 1100px) {
  .cards-grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 960px) {
  .pole-hero-grid,
  .split-showcase {
    grid-template-columns: 1fr;
  }
  .publications-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .pole-hero {
    padding: 116px 0 64px;
  }
  .cards-grid-4,
  .publications-grid {
    grid-template-columns: 1fr;
  }
}
</style>