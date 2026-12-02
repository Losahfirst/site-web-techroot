<template>
  <div class="pole-page">
    <!-- Hero Section -->
    <section class="pole-hero">
      <div class="container pole-hero-grid">
        <div class="pole-hero-content">
          <span class="pole-badge">PÔLE HARDWARE · CONCEPTION SUR-MESURE</span>
          <h1>Systèmes <span class="accent">physiques</span> &amp; électromécaniques</h1>
          <p class="pole-lead">
            Conception sur-mesure, fabrication et assemblage de cartes électroniques, capteurs IoT et systèmes électromécaniques adaptés à vos contraintes terrain.
          </p>
          <div class="pole-hero-actions">
            <a href="#services" class="btn-pole-primary">
              <span>Nos Expertises</span>
              <span class="material-symbols-outlined">south</span>
            </a>
            <router-link to="/contact" class="btn-pole-outline">
              Demander un devis
            </router-link>
          </div>
        </div>

        <div class="pole-hero-visual">
          <img src="/images/poles/hardware-board.png" alt="Carte électronique industrielle TechRoot" class="hero-cutout" />
        </div>
      </div>
    </section>

    <!-- Featured Devices Section -->
    <section class="pole-section soft-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Devices TechRoot</span>
          <h2>Nos Produits IoT &amp; Hardware</h2>
          <p>Des équipements conçus, assemblés et déployés par nos ingénieurs sur le terrain.</p>
        </div>

        <div class="devices-grid">
          <router-link
            v-for="device in hardwareDevices"
            :key="device.slug"
            :to="`/hardware/${device.slug}`"
            class="device-card"
          >
            <div class="device-stage" :class="device.stageTheme === 'studio' ? 'stage-studio' : 'stage-photo'">
              <img :src="device.cardImage" :alt="device.name" loading="lazy" />
            </div>
            <div class="device-body">
              <span class="device-tag" :style="{ backgroundColor: device.tagColor }">{{ device.tag }}</span>
              <h3>{{ device.name }}</h3>
              <p>{{ device.cardTitle }}</p>
              <span class="device-link">
                Voir la fiche produit
                <span class="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="pole-section white-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Nos Domaines</span>
          <h2>Expertise Matérielle Complète</h2>
          <p>Tout le cycle de vie d'une solution matérielle : conception, fabrication, assemblage, installation et maintenance.</p>
        </div>

        <div class="cards-grid-3">
          <div class="pole-card" v-for="(service, index) in services" :key="index">
            <div class="pole-icon">
              <span class="material-symbols-outlined">{{ service.icon }}</span>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <ul class="pole-checklist">
              <li v-for="feature in service.features" :key="feature">
                <span class="material-symbols-outlined">check_circle</span>
                <span>{{ feature }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="pole-section soft-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Notre Processus</span>
          <h2>Du Concept au Produit Fini</h2>
        </div>

        <div class="process-grid">
          <div class="process-step" v-for="(step, index) in processSteps" :key="index">
            <div class="step-num">{{ String(index + 1).padStart(2, '0') }}</div>
            <h4>{{ step.title }}</h4>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Value-Add Section -->
    <section class="pole-section white-bg">
      <div class="container split-showcase">
        <div class="split-text">
          <span class="section-eyebrow">Notre Valeur Ajoutée</span>
          <h2>Le Socle Technique de TechRoot</h2>
          <p>
            Le pôle Hardware est la base sur laquelle reposent les solutions IoT, logicielles et intelligentes du groupe.
          </p>

          <div class="features-mini-grid">
            <div class="feature-mini" v-for="(feature, index) in features" :key="index">
              <span class="material-symbols-outlined">{{ feature.icon }}</span>
              <div>
                <h4>{{ feature.title }}</h4>
                <p>{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="split-photo">
          <img src="/images/about-techroot-split.jpg" alt="Atelier ingénierie matérielle TechRoot" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Applications Section -->
    <section class="pole-section soft-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Applications</span>
          <h2>Secteurs d'Application</h2>
        </div>

        <div class="apps-grid">
          <button
            type="button"
            class="app-card"
            v-for="(app, index) in applications"
            :key="index"
            @click="openModal(app)"
          >
            <div class="app-image">
              <img :src="app.image" :alt="app.title" loading="lazy" />
            </div>
            <div class="app-content">
              <span class="material-symbols-outlined app-icon">{{ app.icon }}</span>
              <h4>{{ app.title }}</h4>
              <p>{{ app.description }}</p>
              <span class="app-more">
                Découvrir les solutions
                <span class="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- Application Modal -->
    <Teleport to="body">
      <div class="modal-overlay" v-if="selectedApp" @click.self="closeModal">
        <div class="modal-box">
          <button type="button" class="modal-close" @click="closeModal" aria-label="Fermer">
            <span class="material-symbols-outlined">close</span>
          </button>
          <div class="modal-hero-img">
            <img :src="selectedApp.image" :alt="selectedApp.title" />
          </div>
          <div class="modal-body">
            <div class="modal-head-row">
              <span class="material-symbols-outlined">{{ selectedApp.icon }}</span>
              <h2>{{ selectedApp.title }}</h2>
            </div>
            <p class="modal-desc">{{ selectedApp.description }}</p>

            <div class="modal-block">
              <h3>Nos Solutions</h3>
              <ul>
                <li v-for="(solution, idx) in selectedApp.solutions" :key="idx">
                  <span class="material-symbols-outlined">check_circle</span>
                  <span>{{ solution }}</span>
                </li>
              </ul>
            </div>

            <div class="modal-block" v-if="selectedApp.technologies">
              <h3>Technologies Utilisées</h3>
              <div class="tech-tags">
                <span v-for="tech in selectedApp.technologies" :key="tech">{{ tech }}</span>
              </div>
            </div>

            <router-link to="/contact" class="btn-pole-primary" @click="closeModal">
              <span>Discuter de ce Projet</span>
              <span class="material-symbols-outlined">arrow_forward</span>
            </router-link>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Conception sur-mesure -->
    <CustomDesignBanner
      title="Conception matérielle &amp; IoT 100 % sur-mesure"
      description="Vous avez un besoin industriel ou terrain spécifique ? Nos ingénieurs conçoivent votre carte électronique, boîtier mécanique, firmware et connectivité IoT de zéro selon votre cahier des charges."
      :highlights="[
        'Design PCB, schématique & firmware dédiés',
        'Prototypage rapide & fabrication en petite ou grande série',
        'Intégration complète avec vos logiciels & ERP'
      ]"
      ctaLabel="Concevoir mon équipement sur-mesure"
    />

    <!-- Clean Bottom CTA -->
    <section class="pole-cta-band">
      <div class="container pole-cta-inner">
        <div>
          <h2>Un projet électronique ou IoT en tête ?</h2>
          <p>Discutons de votre besoin et transformons-le en solution matérielle concrète.</p>
        </div>
        <router-link to="/contact" class="btn-pole-primary">
          <span>Parlons de Votre Projet</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CustomDesignBanner from '../../components/CustomDesignBanner.vue'
import { hardwareDevices } from '../../data/hardware'

const services = ref([
  {
    icon: 'developer_board',
    title: 'Électronique Embarquée',
    description: 'Conception et développement de cartes électroniques et systèmes embarqués sur-mesure.',
    features: ['Design PCB & Schématique', 'Firmware & Logiciel embarqué', 'Prototypage rapide']
  },
  {
    icon: 'precision_manufacturing',
    title: 'Mécatronique',
    description: 'Intégration de mécanique, électronique et informatique pour des systèmes intelligents.',
    features: ['Conception mécanique', 'Actionneurs & capteurs', 'Systèmes de contrôle']
  },
  {
    icon: 'bolt',
    title: 'Électricité & Automatisme',
    description: 'Installation électrique, automatisation et contrôle de processus industriels.',
    features: ['Armoires électriques', 'Automates programmables', 'Supervision SCADA']
  },
  {
    icon: 'smart_toy',
    title: 'Robotique',
    description: "Conception et intégration de solutions robotiques pour l'industrie et les services.",
    features: ['Robots industriels', 'Cobots & AGV', 'Programmation robot']
  },
  {
    icon: 'sensors',
    title: 'Systèmes Intelligents & IoT',
    description: 'Objets connectés et systèmes intelligents avec communication sans fil.',
    features: ['LoRa, WiFi, Bluetooth, 4G', 'Capteurs & actionneurs', 'Intégration cloud']
  },
  {
    icon: 'build',
    title: 'Maintenance & Évolution',
    description: 'Support technique, maintenance préventive et évolution de vos systèmes existants.',
    features: ['Diagnostic & réparation', 'Mise à niveau', 'Adaptation de systèmes']
  }
])

const processSteps = ref([
  { title: 'Analyse & Conception', description: 'Étude des besoins et architecture matérielle.' },
  { title: 'Prototypage', description: 'Fabrication et validation du prototype fonctionnel.' },
  { title: 'Fabrication & Assemblage', description: 'Production et intégration des composants.' },
  { title: 'Installation', description: 'Déploiement et mise en service sur site.' },
  { title: 'Maintenance & Évolution', description: 'Support continu et mises à niveau.' }
])

const features = ref([
  { icon: 'foundation', title: 'Socle Technique', description: 'Base sur laquelle reposent les solutions IoT et logicielles du groupe.' },
  { icon: 'public', title: 'Adapté au Terrain', description: 'Conçu pour les contraintes locales et environnementales.' },
  { icon: 'sync', title: 'Cycle Complet', description: 'De la conception à la maintenance, un accompagnement de bout en bout.' },
  { icon: 'lightbulb', title: 'Innovation Continue', description: 'Veille technologique et modernisation de vos équipements.' }
])

const applications = ref([
  {
    icon: 'agriculture',
    title: 'AgriTech',
    description: "Capteurs connectés pour l'agriculture intelligente : irrigation, météo et suivi des cultures.",
    image: 'https://www.agroressources.com/wp-content/uploads/20180427_1011560.jpg',
    solutions: [
      'Stations météo connectées avec capteurs de température, humidité et pluviométrie',
      "Systèmes d'irrigation automatisés basés sur l'analyse des sols",
      'Surveillance des cultures par capteurs et drones',
      'Suivi du bétail avec colliers GPS et capteurs de santé',
      'Gestion centralisée via dashboards et applications mobiles'
    ],
    technologies: ['LoRa', 'ESP32', 'Capteurs analogiques', 'MQTT', 'Solaire']
  },
  {
    icon: 'factory',
    title: 'Industrie 4.0',
    description: "Automatisation, monitoring temps réel et maintenance prédictive pour l'industrie.",
    image: 'https://www.shutterstock.com/image-photo/team-african-american-industrial-worker-600nw-2633530171.jpg',
    solutions: [
      'Capteurs de vibration et température pour maintenance prédictive',
      'Systèmes de comptage et monitoring de production',
      'Contrôle qualité automatisé par vision industrielle',
      'Automatisation de lignes de production',
      'Tableaux de bord temps réel pour superviseurs'
    ],
    technologies: ['PLC', 'Modbus', 'OPC-UA', 'Vision IA', 'SCADA']
  },
  {
    icon: 'solar_power',
    title: 'Énergie & Environnement',
    description: "Gestion intelligente de l'énergie solaire et surveillance environnementale.",
    image: 'https://www.aip.ci/wp-content/uploads/2025/08/pollution-plastique.jpg',
    solutions: [
      'Monitoring de panneaux solaires et onduleurs',
      'Gestion intelligente de la consommation énergétique',
      "Capteurs de qualité de l'air (CO2, particules, COV)",
      "Surveillance de la qualité de l'eau",
      "Systèmes d'alerte pollution et environnement"
    ],
    technologies: ['Capteurs environnementaux', 'LoRaWAN', 'Solaire', 'RS485', 'Cloud']
  },
  {
    icon: 'local_shipping',
    title: 'Logistique & Tracking',
    description: 'Solutions de géolocalisation, pesage connecté et traçabilité pour la supply chain.',
    image: '/images/hardware/balance-connectee.jpg',
    solutions: [
      'Trackers GPS pour véhicules et conteneurs',
      'Capteurs de température pour chaîne du froid',
      "Gestion d'inventaire par RFID et codes-barres",
      'Suivi en temps réel des livraisons et pesages',
      'Alertes intrusion et ouverture non autorisée'
    ],
    technologies: ['GPS', '4G/LTE', 'RFID', 'NFC', 'Bluetooth']
  }
])

const selectedApp = ref(null)

const openModal = (app) => {
  selectedApp.value = app
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedApp.value = null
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
  align-items: center;
}

.hero-cutout {
  width: 100%;
  max-width: 460px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 28px 34px rgba(0, 0, 0, 0.45));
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

/* Featured Hardware Devices */
.devices-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}

.device-card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.device-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.08);
}

.device-stage {
  height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.device-stage.stage-studio {
  background: #f1f5f9;
  padding: 1rem;
}

.device-stage.stage-studio img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.device-stage.stage-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.device-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.device-tag {
  align-self: flex-start;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 0.28rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 0.75rem;
}

.device-body h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.device-body p {
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.55;
  margin-bottom: 1.15rem;
  flex: 1;
}

.device-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #007d82;
  font-weight: 700;
  font-size: 0.85rem;
}

.device-link .material-symbols-outlined {
  font-size: 1rem;
}

/* Services Grid */
.cards-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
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
  font-size: 0.92rem;
  line-height: 1.55;
  margin-bottom: 1.15rem;
}

.pole-checklist {
  list-style: none;
  padding: 0;
  margin: auto 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.pole-checklist li {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: #334155;
}

.pole-checklist .material-symbols-outlined {
  font-size: 1rem;
  color: #007d82;
}

/* Process */
.process-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.25rem;
}

.process-step {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.5rem 1.25rem;
}

.step-num {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--waymo-blue);
  margin-bottom: 0.65rem;
}

.process-step h4 {
  font-family: var(--font-heading);
  font-size: 1.02rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.process-step p {
  font-size: 0.86rem;
  color: #64748b;
  line-height: 1.5;
}

/* Value-add split */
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
  margin-bottom: 1.75rem;
}

.features-mini-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.1rem;
}

.feature-mini {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem;
}

.feature-mini .material-symbols-outlined {
  color: var(--waymo-blue);
  font-size: 1.35rem;
  margin-top: 0.1rem;
}

.feature-mini h4 {
  font-size: 0.95rem;
  color: #0f172a;
  margin-bottom: 0.25rem;
}

.feature-mini p {
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.45;
}

.split-photo img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  border-radius: 16px;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.12);
}

/* Applications */
.apps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.app-card {
  text-align: left;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.app-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.08);
}

.app-image {
  width: 100%;
  height: 180px;
  overflow: hidden;
  background: #e2e8f0;
}

.app-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.app-card:hover .app-image img {
  transform: scale(1.04);
}

.app-content {
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.app-icon {
  color: var(--waymo-blue);
  font-size: 1.5rem;
  margin-bottom: 0.55rem;
}

.app-content h4 {
  font-family: var(--font-heading);
  font-size: 1.1rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.app-content p {
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 1rem;
  flex: 1;
}

.app-more {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #007d82;
  font-size: 0.82rem;
  font-weight: 700;
}

.app-more .material-symbols-outlined {
  font-size: 0.95rem;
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
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 2;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.75);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.modal-hero-img {
  height: 220px;
  overflow: hidden;
}

.modal-hero-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-body {
  padding: 1.75rem 2rem 2rem;
}

.modal-head-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.6rem;
}

.modal-head-row .material-symbols-outlined {
  color: var(--waymo-blue);
  font-size: 1.75rem;
}

.modal-head-row h2 {
  font-family: var(--font-heading);
  font-size: 1.55rem;
  color: #0f172a;
}

.modal-desc {
  color: #475569;
  font-size: 0.96rem;
  line-height: 1.6;
  margin-bottom: 1.35rem;
}

.modal-block {
  margin-bottom: 1.35rem;
}

.modal-block h3 {
  font-family: var(--font-heading);
  font-size: 1rem;
  color: #0f172a;
  margin-bottom: 0.6rem;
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
  gap: 0.5rem;
}

.tech-tags span {
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: #f1f5f9;
  color: #0f172a;
  font-size: 0.8rem;
  font-weight: 600;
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
  .process-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .apps-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 960px) {
  .pole-hero-grid,
  .split-showcase {
    grid-template-columns: 1fr;
  }
  .devices-grid,
  .cards-grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .pole-hero {
    padding: 116px 0 64px;
  }
  .devices-grid,
  .cards-grid-3,
  .process-grid,
  .apps-grid,
  .features-mini-grid {
    grid-template-columns: 1fr;
  }
}
</style>