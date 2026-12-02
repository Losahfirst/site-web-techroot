<template>
  <div class="pole-page">
    <section class="pole-hero">
      <div class="container pole-hero-grid">
        <div class="pole-hero-content">
          <span class="pole-badge">PÔLE EVENTS · DISPOSITIFS SUR-MESURE</span>
          <h1>Expériences <span class="accent">mémorables</span> &amp; digitalisation</h1>
          <p class="pole-lead">
            Conception sur-mesure de dispositifs digitaux pour vos événements : portails d'inscription dédiés, badges RFID personnalisés, streaming et contrôle d'accès.
          </p>
          <div class="pole-hero-actions">
            <a href="#services" class="btn-pole-primary">
              <span>Solutions Événementielles</span>
              <span class="material-symbols-outlined">south</span>
            </a>
            <router-link to="/contact" class="btn-pole-outline">
              Demander un devis
            </router-link>
          </div>
        </div>

        <div class="pole-hero-visual">
          <img
            src="https://africarenewal.un.org/sites/default/files/styles/articles_main_page_image/public/images/4741837744592606339204696341965209800108767n0.jpg?itok=fLiDQ7n2"
            alt="Événement digitalisé TechRoot"
            class="hero-photo"
          />
        </div>
      </div>
    </section>

    <section id="services" class="pole-section white-bg">
      <div class="container">
        <div class="pole-head">
          <span class="section-eyebrow">Nos Services</span>
          <h2>Gestion Événementielle Complète</h2>
          <p>Améliorer l'expérience participant, la sécurité et l'efficacité logistique de vos événements.</p>
        </div>

        <div class="cards-grid-3">
          <div class="pole-card" v-for="(service, index) in services" :key="index">
            <div class="pole-icon">
              <span class="material-symbols-outlined">{{ service.icon }}</span>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pole-section soft-bg">
      <div class="container split-showcase">
        <div class="split-text">
          <span class="section-eyebrow">Notre Valeur Ajoutée</span>
          <h2>L'Excellence Digitale sur le Terrain</h2>
          <p>Une équipe technique dédiée avant, pendant et après votre événement.</p>

          <div class="why-list">
            <div class="why-item" v-for="(item, index) in whyUs" :key="index">
              <div class="why-icon">
                <span class="material-symbols-outlined">{{ item.icon }}</span>
              </div>
              <div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="split-single-img">
          <img src="/images/usecases/securite-acces.jpg" alt="Contrôle d'accès événementiel RFID" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- Conception sur-mesure -->
    <CustomDesignBanner
      title="Des dispositifs événementiels conçus sur-mesure"
      description="Chaque forum, conférence ou sommet a ses propres exigences. Nous concevons votre plateforme d'accréditation, vos bornes interactives et votre régie digitale à votre image."
      :highlights="[
        'Plateforme d’inscription & billetterie à votre marque',
        'Badges NFC/RFID et bornes d’accueil personnalisées',
        'Tableaux de bord live & support technique sur site'
      ]"
      ctaLabel="Concevoir mon dispositif sur-mesure"
    />

    <section class="pole-cta-band">
      <div class="container pole-cta-inner">
        <div>
          <h2>Un événement à digitaliser ?</h2>
          <p>Contactez-nous pour orchestrer la billetterie, le streaming et les accès de votre prochain événement.</p>
        </div>
        <router-link to="/contact" class="btn-pole-primary">
          <span>Demander un Devis</span>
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
    icon: 'confirmation_number',
    title: 'Plateformes Événementielles',
    description: 'Billetterie en ligne, inscriptions QR Code, gestion des accès et solutions de streaming en direct.'
  },
  {
    icon: 'videocam',
    title: 'Création de Contenu & Média',
    description: 'Couverture médiatique complète, captation vidéo multi-caméras, photos et diffusion live.'
  },
  {
    icon: 'contactless',
    title: 'RFID & Contrôle d\'Accès',
    description: 'Badges NFC/RFID personnalisés, portiques d\'accès rapides et suivi d\'affluence en temps réel.'
  }
])

const whyUs = ref([
  { icon: 'verified', title: 'Fiabilité technique', description: 'Infrastructure redondée et support ingénieur présent sur place.' },
  { icon: 'speed', title: 'Accueil fluide', description: 'Scan instantané des invitations et zéro file d\'attente à l\'entrée.' },
  { icon: 'analytics', title: 'Statistiques live', description: 'Suivi en direct du nombre de participants, VIP et sessions.' }
])
</script>

<style scoped>
.pole-page { background: #ffffff; color: #1e293b; }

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

.pole-hero-content .accent { color: var(--waymo-blue); }

.pole-lead {
  font-size: 1.12rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.82);
  max-width: 540px;
  margin-bottom: 2.25rem;
}

.pole-hero-actions { display: flex; flex-wrap: wrap; gap: 1rem; }

.btn-pole-primary {
  display: inline-flex; align-items: center; gap: 0.55rem;
  padding: 0.85rem 1.85rem; border-radius: 9999px;
  background: var(--waymo-blue); color: #ffffff;
  text-decoration: none; font-weight: 700; font-size: 0.9rem;
}

.btn-pole-outline {
  display: inline-flex; align-items: center;
  padding: 0.83rem 1.7rem; border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.45); color: #ffffff;
  text-decoration: none; font-weight: 600; font-size: 0.9rem;
}

.hero-photo {
  width: 100%;
  aspect-ratio: 16 / 11;
  object-fit: cover;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
}

.pole-section { padding: 80px 0; }
.white-bg { background: #ffffff; }
.soft-bg { background: #f4f7f8; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }

.pole-head { max-width: 680px; margin-bottom: 3rem; }
.section-eyebrow {
  display: inline-block; color: #007d82; font-size: 0.78rem;
  font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.55rem;
}

.pole-head h2, .split-text h2 {
  font-family: var(--font-heading); font-size: clamp(1.85rem, 3vw, 2.5rem); color: #0f172a; margin-bottom: 0.75rem;
}

.pole-head p, .split-text p { font-size: 1rem; line-height: 1.6; color: #475569; }

.cards-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }

.pole-card {
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 2rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.pole-card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06); }

.pole-icon {
  width: 48px; height: 48px; border-radius: 12px;
  background: rgba(0, 125, 130, 0.1); color: var(--waymo-blue);
  display: flex; align-items: center; justify-content: center; margin-bottom: 1.25rem;
}

.pole-card h3 { font-family: var(--font-heading); font-size: 1.2rem; color: #0f172a; margin-bottom: 0.65rem; }
.pole-card p { font-size: 0.92rem; line-height: 1.58; color: #475569; }

.split-showcase { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center; }
.why-list { display: flex; flex-direction: column; gap: 1.15rem; margin-top: 1.75rem; }
.why-item {
  display: flex; align-items: flex-start; gap: 1rem;
  background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.15rem 1.25rem;
}
.why-icon {
  width: 42px; height: 42px; border-radius: 10px; background: #edf8f8; color: #007d82;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.why-item h4 { font-size: 1.02rem; color: #0f172a; margin-bottom: 0.2rem; }
.why-item p { font-size: 0.88rem; color: #64748b; margin: 0; }

.split-single-img img {
  width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 16px;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.1);
}

.pole-cta-band { background: #edf2f4; border-top: 1px solid #d5e0e5; padding: 4rem 0; }
.pole-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
.pole-cta-inner h2 { font-size: clamp(1.6rem, 2.6vw, 2.1rem); color: #0f172a; margin-bottom: 0.35rem; }
.pole-cta-inner p { color: #475569; font-size: 0.98rem; }

@media (max-width: 1024px) {
  .pole-hero { padding: 112px 0 64px; }
  .pole-hero-grid, .cards-grid-3, .split-showcase { grid-template-columns: 1fr; }
}
</style>