<template>
  <div class="pm-logiciels">
    <section class="pm-sub-hero">
      <div class="container hero-split">
        <div>
          <h1>Promed Lite &amp; Promed GCME</h1>
          <p>
            Logiciels de gestion médicale en milieu professionnel et clinique : dossiers patients, consultations, pharmacie, suivi du personnel et assistant IA intégré.
          </p>
        </div>
        <div class="hero-shot">
          <img src="/images/promed/dashboard-v2.jpg" alt="Interface Promed Lite — Tableau de bord" />
        </div>
      </div>
    </section>

    <!-- Téléchargements -->
    <section id="telechargements" class="pm-section white">
      <div class="container dl-layout">
        <div class="dl-info">
          <span class="pm-eyebrow">Téléchargements Officiels</span>
          <h2>Installer Promed Lite sur Windows</h2>
          <p>
            Téléchargez la dernière version pour profiter des dernières évolutions ou la version stable recommandée pour les postes en production.
          </p>

          <div class="platform-tags">
            <span><span class="material-symbols-outlined">desktop_windows</span> Windows 10 / 11 (64-bit)</span>
            <span><span class="material-symbols-outlined">fingerprint</span> Biométrie &amp; Empreinte</span>
            <span><span class="material-symbols-outlined">auto_awesome</span> Assistant IA &amp; MCP</span>
            <span><span class="material-symbols-outlined">translate</span> Français / Anglais</span>
          </div>
        </div>

        <div class="dl-box">
          <h3>OPTIONS DE TÉLÉCHARGEMENT</h3>
          <a href="/downloads/promedlte_setup_v2.2.7.exe" download="promedlte_setup_v2.2.7.exe" class="dl-row featured">
            <div>
              <strong>Promed Lite v2.2.7 (Windows 64-bit)</strong>
              <span>27,5 Mo · promedlte_setup_v2.2.7.exe</span>
            </div>
            <span class="pill latest">Dernière version</span>
            <span class="material-symbols-outlined">download</span>
          </a>

          <a href="/downloads/promedlte_setup_v2.2.0.exe" download="promedlte_setup_v2.2.0.exe" class="dl-row">
            <div>
              <strong>Promed Lite v2.2.0 (Windows 64-bit)</strong>
              <span>27,2 Mo · promedlte_setup_v2.2.0.exe</span>
            </div>
            <span class="pill stable">Version stable</span>
            <span class="material-symbols-outlined">download</span>
          </a>

          <router-link to="/contact" class="dl-contact-btn">
            Demander une licence ou une démo →
          </router-link>
        </div>
      </div>
    </section>

    <!-- Sleek Animated App Showcase Carousel (replaces heavy 10-card wall) -->
    <section id="galerie" class="pm-section soft">
      <div class="container">
        <div class="showcase-head">
          <div>
            <span class="pm-eyebrow">Aperçu Animé</span>
            <h2>Promed Lite en mouvement</h2>
          </div>
          <div class="showcase-controls">
            <button type="button" class="ctrl-btn" @click="togglePause" :aria-label="paused ? 'Lecture' : 'Pause'">
              <span class="material-symbols-outlined">{{ paused ? 'play_arrow' : 'pause' }}</span>
            </button>
            <button type="button" class="ctrl-btn" @click="prevSlide" aria-label="Vue précédente">
              <span class="material-symbols-outlined">chevron_left</span>
            </button>
            <button type="button" class="ctrl-btn" @click="nextSlide" aria-label="Vue suivante">
              <span class="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <div
          class="animated-stage-wrap"
          @mouseenter="hovering = true"
          @mouseleave="hovering = false"
        >
          <div class="app-window-frame">
            <div class="app-win-bar">
              <div class="win-dots"><span></span><span></span><span></span></div>
              <div class="win-title">
                <span class="win-pill">{{ shots[activeIdx].category }}</span>
                <strong>{{ shots[activeIdx].title }}</strong>
              </div>
              <button type="button" class="win-zoom" @click="lightboxOpen = true" aria-label="Plein écran">
                <span class="material-symbols-outlined">open_in_full</span>
              </button>
            </div>

            <div class="app-win-viewport" @click="lightboxOpen = true">
              <Transition name="slide-fade" mode="out-in">
                <img
                  :key="activeIdx"
                  :src="shots[activeIdx].img"
                  :alt="shots[activeIdx].title"
                  class="stage-img"
                />
              </Transition>
            </div>

            <!-- Animated Progress Bar -->
            <div class="stage-progress-track">
              <div
                :key="progressKey"
                class="stage-progress-fill"
                :class="{ paused: paused || hovering }"
              ></div>
            </div>
          </div>

          <div class="stage-caption-row">
            <p>{{ shots[activeIdx].desc }}</p>
            <span class="stage-counter">{{ String(activeIdx + 1).padStart(2, '0') }} / {{ String(shots.length).padStart(2, '0') }}</span>
          </div>

          <!-- Compact Selectable Pills -->
          <div class="stage-pills">
            <button
              v-for="(s, idx) in shots"
              :key="idx"
              type="button"
              class="stage-pill"
              :class="{ active: activeIdx === idx }"
              @click="goToSlide(idx)"
            >
              {{ s.short }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Modules -->
    <section class="pm-section white">
      <div class="container">
        <div class="pm-head">
          <span class="pm-eyebrow">Modules</span>
          <h2>Tout votre centre médical sur une interface</h2>
        </div>

        <div class="modules-grid">
          <div class="mod-card" v-for="(mod, idx) in modules" :key="idx">
            <span class="material-symbols-outlined">{{ mod.icon }}</span>
            <h3>{{ mod.title }}</h3>
            <p>{{ mod.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Editions -->
    <section class="pm-section soft">
      <div class="container">
        <div class="pm-head center">
          <span class="pm-eyebrow">Éditions</span>
          <h2>Adapté à chaque structure de santé</h2>
        </div>

        <div class="editions-grid">
          <div v-for="(ed, idx) in editions" :key="idx" class="ed-card" :class="{ featured: ed.featured }">
            <span class="ed-badge">{{ ed.badge }}</span>
            <h3>{{ ed.name }}</h3>
            <p class="ed-sub">{{ ed.subtitle }}</p>
            <ul>
              <li v-for="feat in ed.features" :key="feat">
                <span class="material-symbols-outlined">check_circle</span>
                <span>{{ feat }}</span>
              </li>
            </ul>
            <router-link to="/contact" class="ed-btn">Demander un devis</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Teleport to="body">
      <div v-if="lightboxOpen" class="pm-lightbox" @click.self="lightboxOpen = false">
        <button type="button" class="lb-close" @click="lightboxOpen = false" aria-label="Fermer">
          <span class="material-symbols-outlined">close</span>
        </button>
        <button type="button" class="lb-nav prev" @click="prevSlide" aria-label="Précédent">
          <span class="material-symbols-outlined">chevron_left</span>
        </button>
        <div class="lb-body">
          <img :src="shots[activeIdx].img" :alt="shots[activeIdx].title" />
          <p>
            <strong>{{ shots[activeIdx].title }}</strong> — {{ shots[activeIdx].desc }}
          </p>
        </div>
        <button type="button" class="lb-nav next" @click="nextSlide" aria-label="Suivant">
          <span class="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const activeIdx = ref(0)
const paused = ref(false)
const hovering = ref(false)
const lightboxOpen = ref(false)
const progressKey = ref(0)

const shots = [
  { short: 'Tableau de bord', category: 'Tableau de bord', title: 'Vue d’ensemble & Pathologies', desc: 'Cartographie anatomique interactive et suivi paludisme en temps réel.', img: '/images/promed/dashboard-v2.jpg' },
  { short: 'Statistiques', category: 'Analytique', title: 'Statistiques & Analyse', desc: 'Courbes d’activité des prestations, pathologies par mois et tendances hebdomadaires.', img: '/images/promed/statistiques.png' },
  { short: 'Assistant IA', category: 'Intelligence IA', title: 'Dossier Patients & Assistant PROMED', desc: 'Interrogation des dossiers en langage naturel dans le respect des droits utilisateur.', img: '/images/promed/assistant-ia.png' },
  { short: 'Consultations', category: 'Prestations', title: 'Consultations & Admissions', desc: 'Soins infirmiers, hospitalisation, examens, évacuations et recherche biométrique.', img: '/images/promed/consultations-v2.jpg' },
  { short: 'Fiche Clinique', category: 'Clinique', title: 'Consultation Clinique Complète', desc: 'Constantes vitales, antécédents, observations, diagnostics et rapports PDF.', img: '/images/promed/consultation-detail.png' },
  { short: 'Pharmacie', category: 'Pharmacie', title: 'Pharmacie & Inventaires', desc: 'Mouvements, stocks et inventaires valorisés en temps réel.', img: '/images/promed/pharmacie-inventaire.png' },
  { short: 'Personnel', category: 'Supervision', title: 'Suivi du Personnel', desc: 'Répertoire médical filtrable par entreprise et département.', img: '/images/promed/suivi-personnel.png' },
  { short: 'Arrêts', category: 'Supervision', title: 'Fiche Suivi & Arrêts de Travail', desc: 'Profil collaborateur, statistiques d’arrêts, durées et demandes.', img: '/images/promed/suivi-detail.png' },
  { short: 'Serveur MCP', category: 'Intégration IA', title: 'Serveur MCP & Connecteurs IA', desc: 'Connecteurs natifs Claude, ChatGPT et Microsoft Copilot Studio.', img: '/images/promed/mcp-ia.jpg' },
  { short: 'Connexion', category: 'Sécurité', title: 'Portail Multi-sites Bilingue', desc: 'Interface FR/EN, branding entreprise et choix du serveur.', img: '/images/promed/connexion-v2.jpg' }
]

let timer = null

const startAuto = () => {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    if (!paused.value && !hovering.value && !lightboxOpen.value) {
      activeIdx.value = (activeIdx.value + 1) % shots.length
      progressKey.value++
    }
  }, 4200)
}

const goToSlide = (idx) => {
  activeIdx.value = idx
  progressKey.value++
  startAuto()
}

const nextSlide = () => goToSlide((activeIdx.value + 1) % shots.length)
const prevSlide = () => goToSlide((activeIdx.value - 1 + shots.length) % shots.length)
const togglePause = () => { paused.value = !paused.value }

onMounted(startAuto)
onBeforeUnmount(() => { if (timer) clearInterval(timer) })

const modules = [
  { icon: 'monitoring', title: 'Tableau de Bord & Statistiques', desc: 'Cartographie anatomique des pathologies, suivi paludisme et rapports PDF.' },
  { icon: 'medical_services', title: 'Consultations & Prestations', desc: 'Consultations, soins infirmiers, MEO/hospitalisation, examens et évacuations.' },
  { icon: 'auto_awesome', title: 'Assistant IA & Serveur MCP', desc: 'Assistant intégré et connexion sécurisée à Claude, ChatGPT et Copilot Studio.' },
  { icon: 'medication', title: 'Pharmacie & Inventaires', desc: 'Gestion des stocks, mouvements, alertes seuils et inventaires valorisés.' },
  { icon: 'groups', title: 'Suivi du Personnel & Arrêts', desc: 'Médecine du travail, suivi par entreprise/département et statistiques d’arrêts.' },
  { icon: 'fingerprint', title: 'Biométrie & Multi-sites', desc: 'Identification par empreinte digitale, gestion multi-sites et journal d’audit.' }
]

const editions = [
  {
    name: 'Promed Lite',
    badge: 'Essentiel',
    subtitle: 'Gestion médicale en milieu professionnel',
    featured: false,
    features: ['Dossiers patients & consultations', 'Cartographie des pathologies & PDF', 'Pharmacie & inventaires', 'Installation Windows locale']
  },
  {
    name: 'Promed GCME',
    badge: 'Populaire',
    subtitle: 'Cliniques & centres médicaux d’entreprise',
    featured: true,
    features: ['Tout Promed Lite', 'Suivi du personnel & arrêts de travail', 'Assistant IA PROMED & Serveur MCP', 'Biométrie & synchronisation Borne']
  },
  {
    name: 'Promed Enterprise',
    badge: 'Multi-sites',
    subtitle: 'Groupes industriels & réseaux médicaux',
    featured: false,
    features: ['Tout Promed GCME', 'Consolidation multi-sites', 'Serveur dédié / Cloud sécurisé', 'Formation équipes & support dédié']
  }
]
</script>

<style scoped>
.pm-sub-hero {
  background: linear-gradient(110deg, rgba(8, 28, 51, 0.92) 0%, rgba(11, 42, 74, 0.85) 55%, rgba(18, 91, 168, 0.72) 100%), url('/images/biomedical/imaging-suite.jpg') center/cover no-repeat;
  color: #ffffff;
  padding: 72px 0;
}

.hero-split { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 3rem; align-items: center; }
.pm-sub-hero h1 { font-size: clamp(2rem, 4vw, 3.2rem); color: #ffffff; margin-bottom: 0.9rem; }
.pm-sub-hero p { font-size: 1.06rem; line-height: 1.6; color: rgba(255, 255, 255, 0.84); max-width: 560px; }

.hero-shot {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.4);
}
.hero-shot img { display: block; width: 100%; height: 270px; object-fit: cover; object-position: top left; }

.pm-section { padding: 4.75rem 0; }
.pm-section.white { background: #ffffff; }
.pm-section.soft { background: #f4f7fb; }

.pm-eyebrow { display: inline-block; color: #125ba8; font-size: 0.76rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.45rem; }
.pm-head { max-width: 660px; margin-bottom: 2.5rem; }
.pm-head.center { text-align: center; margin-left: auto; margin-right: auto; }
.pm-head h2, .dl-info h2, .showcase-head h2 { font-size: clamp(1.75rem, 3vw, 2.35rem); color: #0f172a; margin-bottom: 0.5rem; }

.dl-layout { display: grid; grid-template-columns: 1fr 1.15fr; gap: 3rem; align-items: center; }
.dl-info p { color: #64748b; font-size: 1rem; line-height: 1.6; margin-bottom: 1.4rem; }

.platform-tags { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.platform-tags > span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border-radius: 9999px;
  background: #f1f5f9;
  color: #1e293b;
  font-size: 0.82rem;
  font-weight: 600;
}
.platform-tags .material-symbols-outlined { font-size: 1rem; color: #125ba8; }

.dl-box {
  background: #f4f7fb;
  border: 1px solid #cddcec;
  border-radius: 18px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}
.dl-box h3 { font-size: 0.76rem; font-weight: 800; letter-spacing: 0.08em; color: #125ba8; }

.dl-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.95rem 1.1rem;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #dce4ee;
  text-decoration: none;
  color: #0f172a;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.dl-row:hover, .dl-row.featured { border-color: #125ba8; }
.dl-row:hover { transform: translateY(-1px); }
.dl-row > div { flex: 1; display: flex; flex-direction: column; }
.dl-row strong { font-size: 0.94rem; }
.dl-row span { font-size: 0.78rem; color: #64748b; }

.pill { font-size: 0.7rem; font-weight: 800; padding: 0.22rem 0.6rem; border-radius: 9999px; white-space: nowrap; }
.pill.latest { background: #125ba8; color: #ffffff; }
.pill.stable { background: #e8f1fb; color: #125ba8; }
.dl-row .material-symbols-outlined { color: #125ba8; }

.dl-contact-btn {
  margin-top: 0.25rem;
  text-align: center;
  padding: 0.78rem 1.2rem;
  border-radius: 6px;
  background: #0f172a;
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
}

/* Animated Showcase Carousel */
.showcase-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;
}

.showcase-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ctrl-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.ctrl-btn:hover {
  border-color: #125ba8;
  background: #125ba8;
  color: #ffffff;
}

.animated-stage-wrap {
  max-width: 1020px;
  margin: 0 auto;
}

.app-window-frame {
  background: #0f172a;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  box-shadow: 0 24px 54px rgba(15, 23, 42, 0.14);
}

.app-win-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.1rem;
  background: #13212c;
  color: #ffffff;
}

.win-dots { display: flex; gap: 0.4rem; }
.win-dots span { width: 10px; height: 10px; border-radius: 50%; }
.win-dots span:nth-child(1) { background: #ef4444; }
.win-dots span:nth-child(2) { background: #f59e0b; }
.win-dots span:nth-child(3) { background: #22c55e; }

.win-title {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.86rem;
  min-width: 0;
}

.win-pill {
  padding: 0.18rem 0.6rem;
  border-radius: 9999px;
  background: rgba(56, 189, 248, 0.18);
  color: #7dd3fc;
  font-size: 0.7rem;
  font-weight: 700;
  white-space: nowrap;
}

.win-title strong {
  color: #e2e8f0;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.win-zoom {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.win-zoom .material-symbols-outlined { font-size: 1rem; }

.app-win-viewport {
  background: #ffffff;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  cursor: zoom-in;
}

.stage-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.38s ease, transform 0.38s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(18px) scale(0.99);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-18px) scale(0.99);
}

.stage-progress-track {
  height: 3px;
  background: #1e293b;
  overflow: hidden;
}

.stage-progress-fill {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #125ba8 0%, #38bdf8 100%);
  transform-origin: left center;
  animation: progressBar 4.2s linear forwards;
}

.stage-progress-fill.paused {
  animation-play-state: paused;
}

@keyframes progressBar {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.stage-caption-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0.25rem 0.85rem;
}

.stage-caption-row p {
  font-size: 0.94rem;
  color: #475569;
  font-weight: 500;
}

.stage-counter {
  font-family: var(--font-heading);
  font-size: 0.84rem;
  font-weight: 800;
  color: #125ba8;
  white-space: nowrap;
}

.stage-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  justify-content: center;
}

.stage-pill {
  padding: 0.42rem 0.9rem;
  border-radius: 9999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #475569;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.stage-pill:hover {
  border-color: #125ba8;
  color: #125ba8;
}

.stage-pill.active {
  background: #125ba8;
  border-color: #125ba8;
  color: #ffffff;
}

.modules-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.35rem; }
.mod-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 1.5rem; }
.mod-card .material-symbols-outlined { color: #125ba8; font-size: 1.65rem; margin-bottom: 0.8rem; }
.mod-card h3 { font-size: 1.06rem; color: #0f172a; margin-bottom: 0.35rem; }
.mod-card p { font-size: 0.88rem; color: #64748b; line-height: 1.55; }

.editions-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.ed-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.85rem; display: flex; flex-direction: column; }
.ed-card.featured { border: 2px solid #125ba8; box-shadow: 0 18px 38px rgba(18, 91, 168, 0.12); }
.ed-badge {
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: #e8f1fb;
  color: #125ba8;
  margin-bottom: 0.85rem;
}
.ed-card.featured .ed-badge { background: #125ba8; color: #ffffff; }
.ed-card h3 { font-size: 1.3rem; color: #0f172a; margin-bottom: 0.3rem; }
.ed-sub { font-size: 0.88rem; color: #64748b; margin-bottom: 1.25rem; }
.ed-card ul { list-style: none; padding: 0; margin: 0 0 1.65rem; display: flex; flex-direction: column; gap: 0.55rem; flex: 1; }
.ed-card li { display: flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: #334155; }
.ed-card li .material-symbols-outlined { font-size: 1rem; color: #125ba8; }
.ed-btn {
  display: block;
  text-align: center;
  padding: 0.8rem 1.2rem;
  border-radius: 6px;
  border: 1.5px solid #125ba8;
  color: #125ba8;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.88rem;
}
.ed-card.featured .ed-btn { background: #125ba8; color: #ffffff; }

.pm-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2500;
  background: rgba(8, 28, 51, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 4rem;
}
.lb-close, .lb-nav {
  position: fixed;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.lb-close { top: 1.25rem; right: 1.25rem; }
.lb-nav { top: 50%; transform: translateY(-50%); }
.lb-nav.prev { left: 1.25rem; }
.lb-nav.next { right: 1.25rem; }

.lb-body { max-width: 1180px; width: 100%; text-align: center; }
.lb-body img { max-width: 100%; max-height: 82vh; border-radius: 12px; object-fit: contain; }
.lb-body p { color: rgba(255, 255, 255, 0.85); margin-top: 0.9rem; font-size: 0.94rem; }

@media (max-width: 960px) { .hero-split, .dl-layout, .modules-grid, .editions-grid { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .dl-row { flex-wrap: wrap; }
  .win-pill { display: none; }
  .pm-lightbox { padding: 1rem; }
  .lb-nav.prev { left: 0.5rem; }
  .lb-nav.next { right: 0.5rem; }
}
</style>