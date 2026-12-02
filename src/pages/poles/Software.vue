<template>
  <div class="pole-page">
    <!-- Hero Section -->
    <section class="pole-hero">
      <div class="container pole-hero-grid">
        <div class="pole-hero-content">
          <span class="pole-badge">PÔLE SOFTWARE · DÉVELOPPEMENT SUR-MESURE</span>
          <h1>Développement &amp; <span class="accent">solutions intelligentes</span></h1>
          <p class="pole-lead">
            Suites prêtes à l'emploi et conception sur-mesure d'applications web, mobiles, desktop, ERP et plateformes IA adaptées à vos processus métier.
          </p>
          <div class="pole-hero-actions">
            <a href="#solutions" class="btn-pole-primary">
              <span>Nos Logiciels</span>
              <span class="material-symbols-outlined">south</span>
            </a>
            <router-link to="/contact" class="btn-pole-outline">
              Projet sur-mesure
            </router-link>
          </div>
        </div>

        <div class="pole-hero-visual">
          <div class="software-window">
            <div class="window-bar">
              <span></span><span></span><span></span>
              <small>TechRoot Software Suite</small>
            </div>
            <img src="/images/products/boostcamp/dashboard.jpg" alt="Interface logicielle TechRoot" />
          </div>
        </div>
      </div>
    </section>

    <!-- Flagship Software Suites -->
    <section id="solutions" class="pole-section soft-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Écosystème Logiciel</span>
          <h2>Nos Suites &amp; Plateformes</h2>
          <p>Téléchargez nos applications ou activez votre licence directement en ligne.</p>
        </div>

        <div class="suites-grid">
          <router-link
            v-for="product in products"
            :key="product.slug"
            :to="`/solutions/${product.slug}`"
            class="suite-card"
          >
            <div class="suite-top">
              <div class="suite-logo" :class="{ dark: product.logoDarkBg }">
                <img :src="product.logo" :alt="product.name" />
              </div>
              <span class="suite-cat">{{ product.category }}</span>
            </div>
            <h3>{{ product.name }}</h3>
            <p>{{ product.tagline }}</p>
            <div class="suite-footer">
              <span class="suite-link">
                Voir le produit
                <span class="material-symbols-outlined">arrow_forward</span>
              </span>
              <span v-if="product.downloads?.length" class="suite-badge-dl">
                Windows .exe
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
          <span class="section-eyebrow">Sur-Mesure</span>
          <h2>Solutions Logicielles Complètes</h2>
          <p>De la conception à la maintenance, nous développons des applications adaptées à vos métiers.</p>
        </div>

        <div class="cards-grid-4">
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

    <!-- Tech Stack Section -->
    <section class="pole-section soft-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Technologies</span>
          <h2>Notre Stack Technique</h2>
          <p>Des technologies éprouvées pour des applications rapides, fiables et évolutives.</p>
        </div>

        <div class="tech-grid">
          <div class="tech-category" v-for="(category, index) in techStack" :key="index">
            <h3>{{ category.name }}</h3>
            <div class="tech-items">
              <div class="tech-item" v-for="tech in category.items" :key="tech.name">
                <img :src="tech.logo" :alt="tech.name" class="tech-logo" loading="lazy" />
                <span class="tech-name">{{ tech.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="pole-section white-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Méthodologie</span>
          <h2>Processus de Développement</h2>
        </div>

        <div class="process-grid">
          <div class="process-card" v-for="(step, index) in process" :key="index">
            <div class="process-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Conception sur-mesure -->
    <CustomDesignBanner
      title="Un logiciel conçu sur-mesure pour votre métier"
      description="Au-delà de nos suites prêtes à l'emploi, nous développons des applications web, mobiles, desktop et IA entièrement personnalisées autour de vos workflows existants."
      :highlights="[
        'Architecture sur-mesure adaptée à vos processus',
        'Intégration avec vos outils, ERP et capteurs IoT',
        'Déploiement cloud, on-premise ou mode hors-ligne'
      ]"
      ctaLabel="Discuter de mon logiciel sur-mesure"
    />

    <!-- Clean Bottom CTA -->
    <section class="pole-cta-band">
      <div class="container pole-cta-inner">
        <div>
          <h2>Besoin d'un logiciel métier ou d'une licence ?</h2>
          <p>Déployez nos suites prêtes à l'emploi ou construisons votre plateforme sur-mesure.</p>
        </div>
        <div class="cta-actions">
          <router-link to="/licence" class="btn-pole-primary">
            <span>Acheter une licence</span>
            <span class="material-symbols-outlined">arrow_forward</span>
          </router-link>
          <router-link to="/contact" class="btn-pole-outline">
            Nous contacter
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CustomDesignBanner from '../../components/CustomDesignBanner.vue'
import { products } from '../../data/products'

const services = ref([
  {
    icon: 'web',
    title: 'Développement Web',
    description: "Sites web modernes, applications web progressives et portails d'entreprise.",
    features: ['Sites vitrines & institutionnels', 'Applications web (SPA/PWA)', 'Portails & Intranets']
  },
  {
    icon: 'smartphone',
    title: 'Applications Mobiles',
    description: 'Applications natives et hybrides pour iOS, Android et tablettes terrain.',
    features: ['Apps natives iOS/Android', 'Applications hybrides', 'Applications métier offline']
  },
  {
    icon: 'desktop_windows',
    title: 'Logiciels Desktop & ERP',
    description: 'Suites Windows haute performance avec synchronisation cloud et licences.',
    features: ['Installateurs Windows', 'Mode hors-ligne résilient', 'Tableaux de bord temps réel']
  },
  {
    icon: 'api',
    title: 'API & Backend',
    description: 'Services backend robustes, APIs sécurisées et intégrations IoT.',
    features: ['APIs RESTful & GraphQL', 'Microservices', 'Intégrations tierces & IoT']
  }
])

const techStack = ref([
  {
    name: 'Frontend',
    items: [
      { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Angular', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' }
    ]
  },
  {
    name: 'Backend',
    items: [
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' }
    ]
  },
  {
    name: 'Mobile',
    items: [
      { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg' },
      { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' }
    ]
  },
  {
    name: 'Cloud & DevOps',
    items: [
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
      { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' }
    ]
  }
])

const process = ref([
  { title: 'Découverte', description: 'Analyse de vos besoins métier et définition des objectifs du projet.' },
  { title: 'Conception', description: 'Design UX/UI et architecture technique de la solution.' },
  { title: 'Développement', description: 'Développement agile avec des sprints et livraisons régulières.' },
  { title: 'Tests', description: 'Tests approfondis pour garantir qualité, sécurité et performance.' },
  { title: 'Déploiement', description: 'Mise en production, formation équipes et accompagnement au lancement.' },
  { title: 'Support', description: 'Maintenance évolutive, mises à jour et support technique continu.' }
])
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
  grid-template-columns: 1.05fr 1fr;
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

.pole-hero-actions,
.cta-actions {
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

.software-window {
  width: 100%;
  max-width: 540px;
  background: #0f172a;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 28px 54px rgba(0, 0, 0, 0.48);
}

.window-bar {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 1rem;
  background: #1e293b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.window-bar span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.28);
}

.window-bar span:nth-child(1) { background: #ef4444; }
.window-bar span:nth-child(2) { background: #f59e0b; }
.window-bar span:nth-child(3) { background: #22c55e; }

.window-bar small {
  margin-left: 0.5rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.74rem;
  font-weight: 600;
}

.software-window img {
  display: block;
  width: 100%;
  height: 310px;
  object-fit: cover;
  object-position: top left;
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

/* Flagship Software Suites */
.suites-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.suite-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.suite-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.08);
}

.suite-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.suite-logo {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.45rem;
}

.suite-logo.dark {
  background: #0f172a;
  border-color: #0f172a;
}

.suite-logo img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.suite-cat {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #007d82;
  background: rgba(0, 125, 130, 0.09);
  padding: 0.26rem 0.6rem;
  border-radius: 9999px;
}

.suite-card h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.suite-card p {
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.55;
  margin-bottom: 1.2rem;
  flex: 1;
}

.suite-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.suite-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: #0f172a;
}

.suite-link .material-symbols-outlined {
  font-size: 1rem;
  color: var(--waymo-blue);
}

.suite-badge-dl {
  font-size: 0.72rem;
  font-weight: 700;
  color: #007d82;
  background: #eaf4f5;
  border: 1px solid #bae6fd;
  padding: 0.2rem 0.55rem;
  border-radius: 9999px;
}

/* Services */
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

/* Tech Stack */
.tech-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.tech-category {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.5rem;
}

.tech-category h3 {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: #0f172a;
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.tech-items {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.65rem 0.75rem;
  background: #f8fafc;
  border-radius: 10px;
}

.tech-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.tech-name {
  font-weight: 600;
  font-size: 0.9rem;
  color: #334155;
}

/* Process */
.process-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.process-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.75rem;
  position: relative;
  overflow: hidden;
}

.process-number {
  font-family: var(--font-heading);
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--waymo-blue);
  opacity: 0.25;
  margin-bottom: 0.5rem;
}

.process-card h3 {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: #0f172a;
  margin-bottom: 0.45rem;
}

.process-card p {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.55;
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
  .cards-grid-4,
  .tech-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 960px) {
  .pole-hero-grid {
    grid-template-columns: 1fr;
  }
  .suites-grid,
  .process-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .pole-hero {
    padding: 116px 0 64px;
  }
  .suites-grid,
  .cards-grid-4,
  .tech-grid,
  .process-grid {
    grid-template-columns: 1fr;
  }
}
</style>