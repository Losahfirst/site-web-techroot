<template>
  <div class="pole-page">
    <!-- Hero Section -->
    <section class="pole-hero">
      <div class="container pole-hero-grid">
        <div class="pole-hero-content">
          <span class="pole-badge">PÔLE DRONES · SOLUTIONS &amp; INTÉGRATION SUR-MESURE</span>
          <h1>Solutions <span class="accent">aériennes</span> &amp; innovations drones</h1>
          <p class="pole-lead">
            Missions aériennes de précision et conception sur-mesure de configurations drones, capteurs embarqués et workflows d'inspection adaptés à vos sites.
          </p>
          <div class="pole-hero-actions">
            <a href="#services" class="btn-pole-primary">
              <span>Missions &amp; Services</span>
              <span class="material-symbols-outlined">south</span>
            </a>
            <router-link to="/contact" class="btn-pole-outline">
              Demander un devis
            </router-link>
          </div>
        </div>

        <div class="pole-hero-visual">
          <img src="/images/poles/drone-cutout.png" alt="Drone professionnel TechRoot" class="hero-cutout" />
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="pole-section white-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Nos Services</span>
          <h2>Applications Drones</h2>
          <p>Des solutions aériennes de précision pour tous vos besoins professionnels.</p>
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

    <!-- Fleet Showcase Section -->
    <section class="pole-section soft-bg">
      <div class="container split-showcase">
        <div class="split-text">
          <span class="section-eyebrow">Technologie de Pointe</span>
          <h2>Flotte de Drones Professionnels</h2>
          <p>
            Nous déployons des drones industriels haute précision et des pilotes certifiés pour garantir des livrables fiables et exploitables rapidement.
          </p>

          <div class="stats-row">
            <div class="stat-tile">
              <strong>50+</strong>
              <span>Missions réalisées</span>
            </div>
            <div class="stat-tile">
              <strong>10 000+</strong>
              <span>Hectares couverts</span>
            </div>
            <div class="stat-tile">
              <strong>4K</strong>
              <span>Résolution vidéo</span>
            </div>
          </div>
        </div>

        <div class="split-gallery">
          <img src="https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=800&q=80" alt="Drone en vol" loading="lazy" />
          <img src="https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80" alt="Capture aérienne drone" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Sectors Section -->
    <section class="pole-section white-bg">
      <div class="container">
        <div class="pole-head center">
          <span class="section-eyebrow">Secteurs d'Application</span>
          <h2>Industries Servies</h2>
        </div>

        <div class="cards-grid-3">
          <div class="sector-tile" v-for="(sector, index) in sectors" :key="index">
            <div class="pole-icon">
              <span class="material-symbols-outlined">{{ sector.icon }}</span>
            </div>
            <h3>{{ sector.title }}</h3>
            <p>{{ sector.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Conception sur-mesure -->
    <CustomDesignBanner
      title="Drones, charges utiles &amp; missions sur-mesure"
      description="Besoin d'un capteur spécifique, d'un protocole d'inspection récurrent ou d'un traitement de données dédié ? Nous concevons votre solution aérienne sur-mesure."
      :highlights="[
        'Intégration de capteurs dédiés (thermique, LiDAR, NDVI)',
        'Plans de vol et livrables SIG / 3D personnalisés',
        'Accompagnement réglementaire & équipes certifiées'
      ]"
      ctaLabel="Concevoir ma mission sur-mesure"
    />

    <!-- Clean Bottom CTA -->
    <section class="pole-cta-band">
      <div class="container pole-cta-inner">
        <div>
          <h2>Besoin d'une mission drone ?</h2>
          <p>Planifions votre cartographie, inspection industrielle ou captation aérienne.</p>
        </div>
        <router-link to="/contact" class="btn-pole-primary">
          <span>Planifier une Mission</span>
          <span class="material-symbols-outlined">arrow_forward</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CustomDesignBanner from '../../components/CustomDesignBanner.vue'

const services = ref([
  {
    icon: 'map',
    title: 'Cartographie & Topographie',
    description: 'Relevés aériens haute précision et modélisation 3D de vos terrains.',
    features: ['Orthophotographies HD', 'Modèles 3D & MNT', 'Relevés topographiques']
  },
  {
    icon: 'agriculture',
    title: 'Agriculture de Précision',
    description: 'Surveillance des cultures et analyse de la santé des végétaux.',
    features: ['Index de végétation NDVI', 'Détection de stress', 'Cartographie des parcelles']
  },
  {
    icon: 'engineering',
    title: 'Inspection Industrielle',
    description: 'Inspection visuelle d\'infrastructures difficiles d\'accès en toute sécurité.',
    features: ['Lignes électriques', 'Toitures & Bâtiments', 'Panneaux solaires']
  },
  {
    icon: 'videocam',
    title: 'Captation Vidéo 4K',
    description: 'Prises de vues aériennes pour événements, chantiers et communication.',
    features: ['Films d\'entreprise', 'Suivi de chantier', 'Immobilier']
  }
])

const sectors = ref([
  { icon: 'construction', title: 'BTP & Construction', description: 'Suivi de chantier, cubatures et inspection d\'ouvrages.' },
  { icon: 'agriculture', title: 'Agriculture', description: 'Monitoring des parcelles et suivi phytosanitaire.' },
  { icon: 'solar_power', title: 'Énergie', description: 'Inspection de lignes, postes électriques et parcs solaires.' },
  { icon: 'forest', title: 'Environnement', description: 'Cartographie écologique et suivi des zones naturelles.' },
  { icon: 'local_police', title: 'Sécurité', description: 'Surveillance périmétrique et contrôle de sites isolés.' },
  { icon: 'apartment', title: 'Immobilier', description: 'Valorisation foncière, photos et vidéos aériennes.' }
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
  align-items: center;
  justify-content: center;
}

.hero-cutout {
  max-width: 100%;
  max-height: 360px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.55));
}

.pole-section {
  padding: 80px 0;
}

.white-bg { background: #ffffff; }
.soft-bg { background: #f4f7f8; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }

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
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.55rem;
}

.pole-head h2,
.split-text h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.85rem, 3vw, 2.5rem);
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.pole-head p,
.split-text p {
  font-size: 1rem;
  line-height: 1.6;
  color: #475569;
}

.cards-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.cards-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.pole-card,
.sector-tile {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.85rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.pole-card:hover,
.sector-tile:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06);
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
  margin-bottom: 1.25rem;
}

.pole-card h3,
.sector-tile h3 {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: #0f172a;
  margin-bottom: 0.6rem;
}

.pole-card p,
.sector-tile p {
  font-size: 0.9rem;
  line-height: 1.55;
  color: #475569;
  margin-bottom: 1.1rem;
}

.sector-tile p {
  margin-bottom: 0;
}

.pole-checklist {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.pole-checklist li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.86rem;
  color: #334155;
}

.pole-checklist .material-symbols-outlined {
  font-size: 1rem;
  color: #007d82;
}

.split-showcase {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 3rem;
  align-items: center;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 2rem;
}

.stat-tile {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  padding: 1.15rem 1rem;
}

.stat-tile strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.75rem;
  color: var(--waymo-blue);
}

.stat-tile span {
  font-size: 0.82rem;
  color: #64748b;
  font-weight: 600;
}

.split-gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.split-gallery img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.1);
}

.pole-cta-band {
  background: #edf2f4;
  border-top: 1px solid #d5e0e5;
  padding: 4rem 0;
}

.pole-cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.pole-cta-inner h2 {
  font-size: clamp(1.6rem, 2.6vw, 2.1rem);
  color: #0f172a;
  margin-bottom: 0.35rem;
}

.pole-cta-inner p {
  color: #475569;
  font-size: 0.98rem;
}

@media (max-width: 1024px) {
  .pole-hero { padding: 112px 0 64px; }
  .pole-hero-grid,
  .cards-grid-4,
  .cards-grid-3,
  .split-showcase,
  .split-gallery,
  .stats-row {
    grid-template-columns: 1fr;
  }
}
</style>