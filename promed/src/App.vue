<template>
  <div id="promed-root">
    <header
      class="pm-navbar"
      :class="{
        scrolled: isScrolled,
        'pm-nav-transparent': isHome && !isScrolled && !mobileOpen
      }"
    >
      <div class="container pm-nav-inner">
        <router-link to="/" class="pm-nav-brand" @click="mobileOpen = false">
          <img src="/images/logo.jpg" alt="Promed" />
          <span>Promed</span>
        </router-link>

        <nav class="pm-nav-links" aria-label="Navigation Promed">
          <router-link to="/" exact-active-class="active">Accueil</router-link>
          <router-link to="/services" active-class="active">Biomédical</router-link>

          <div
            class="pm-dropdown"
            @mouseenter="productsOpen = true"
            @mouseleave="productsOpen = false"
          >
            <button
              type="button"
              class="pm-drop-trigger"
              :class="{ active: isProductRoute }"
              @click="productsOpen = !productsOpen"
            >
              <span>Nos produits</span>
              <span class="material-symbols-outlined pm-chevron" :class="{ open: productsOpen }">expand_more</span>
            </button>

            <div v-if="productsOpen" class="pm-drop-menu">
              <router-link to="/bornes" class="pm-drop-item" @click="productsOpen = false">
                <span class="material-symbols-outlined">medical_information</span>
                <div>
                  <strong>Bornes de santé</strong>
                  <span>Accueil patient, balance IMC &amp; NFC</span>
                </div>
              </router-link>
              <router-link to="/logiciels" class="pm-drop-item" @click="productsOpen = false">
                <span class="material-symbols-outlined">monitor_heart</span>
                <div>
                  <strong>Logiciels Promed</strong>
                  <span>Promed Lite, GCME &amp; téléchargements</span>
                </div>
              </router-link>
            </div>
          </div>

          <router-link to="/contact" active-class="active">Contact</router-link>
        </nav>

        <div class="pm-nav-right">
          <router-link to="/contact" class="pm-nav-cta">
            <span>Intervention / Devis</span>
          </router-link>

          <button
            type="button"
            class="pm-burger"
            @click="mobileOpen = !mobileOpen"
            :aria-expanded="mobileOpen"
            aria-label="Menu Promed"
          >
            <span class="material-symbols-outlined">{{ mobileOpen ? 'close' : 'menu' }}</span>
          </button>
        </div>
      </div>

      <div v-if="mobileOpen" class="pm-mobile-drawer">
        <router-link to="/" exact-active-class="active" @click="mobileOpen = false">Accueil</router-link>
        <router-link to="/services" active-class="active" @click="mobileOpen = false">Biomédical</router-link>
        <div class="pm-mobile-group">
          <span class="pm-mobile-group-label">Nos produits</span>
          <router-link to="/bornes" active-class="active" @click="mobileOpen = false">Bornes de santé</router-link>
          <router-link to="/logiciels" active-class="active" @click="mobileOpen = false">Logiciels Promed</router-link>
        </div>
        <router-link to="/contact" active-class="active" @click="mobileOpen = false">Contact</router-link>
      </div>
    </header>

    <main class="pm-main" :class="{ 'no-top-pad': isHome }">
      <router-view />
    </main>

    <footer class="pm-footer">
      <div class="container">
        <div class="pm-footer-grid">
          <div class="pm-footer-brand">
            <router-link to="/" class="pm-footer-logo">
              <img src="/images/logo.jpg" alt="Promed" />
              <span>Promed</span>
            </router-link>
            <p>
              Ingénierie et maintenance biomédicale : réparation de scanners, IRM et équipements hospitaliers, bornes de santé connectées et logiciels médicaux.
            </p>
          </div>

          <div class="pm-footer-col">
            <h4>Activités</h4>
            <router-link to="/services">Maintenance Scanner &amp; IRM</router-link>
            <router-link to="/services">Équipements Hospitaliers</router-link>
            <router-link to="/bornes">Bornes de santé</router-link>
            <router-link to="/logiciels">Logiciels Promed</router-link>
          </div>

          <div class="pm-footer-col">
            <h4>Téléchargements</h4>
            <a href="/downloads/promedlte_setup_v2.2.7.exe" download="promedlte_setup_v2.2.7.exe">Promed Lite v2.2.7 (.exe)</a>
            <a href="/downloads/promedlte_setup_v2.2.0.exe" download="promedlte_setup_v2.2.0.exe">Promed Lite v2.2.0 Stable</a>
            <router-link to="/contact">Demander une intervention</router-link>
          </div>

          <div class="pm-footer-col">
            <h4>Contact</h4>
            <a href="mailto:contact@promed.io">contact@promed.io</a>
            <a href="tel:+2250787180456">+225 07 87 18 04 56</a>
            <span class="pm-footer-loc">Abidjan, Côte d'Ivoire</span>
          </div>
        </div>

        <div class="pm-footer-bottom">
          <span>&copy; {{ currentYear }} Promed. Tous droits réservés.</span>
          <a :href="techrootUrl" class="pm-back-techroot">
            <span class="material-symbols-outlined">arrow_back</span>
            <span>TechRoot Group</span>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const mobileOpen = ref(false)
const productsOpen = ref(false)
const isProductRoute = computed(() => route.path === "/bornes" || route.path === "/logiciels")
const isScrolled = ref(false)
const currentYear = computed(() => new Date().getFullYear())
const isHome = computed(() => route.path === '/')
const rawTechrootUrl = import.meta.env.VITE_TECHROOT_URL || (import.meta.env.DEV ? 'http://localhost:3000' : 'https://techrootgroup.io')
const techrootUrl = /^https?:\/\//i.test(rawTechrootUrl.trim()) ? rawTechrootUrl.trim() : `https://${rawTechrootUrl.trim()}`

const onScroll = () => { isScrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', onScroll))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style>
:root {
  --pm-navy: #0b2a4a;
  --pm-blue: #125ba8;
  --pm-blue-dark: #0d4785;
  --pm-sky: #38bdf8;
  --pm-text: #102033;
  --pm-muted: #526478;
  --pm-border: #dce4ee;
  --pm-soft: #f4f7fb;
  --font-main: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-heading: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html, body {
  font-family: var(--font-main);
  color: var(--pm-text);
  background: #ffffff;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.container {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 5%;
}

@media (max-width: 640px) {
  .container { padding: 0 1.25rem; }
}
</style>

<style scoped>
#promed-root { min-height: 100vh; display: flex; flex-direction: column; overflow-x: clip; }

.pm-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--pm-border);
  transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.pm-navbar.scrolled { box-shadow: 0 6px 20px rgba(11, 42, 74, 0.08); }
.pm-navbar.pm-nav-transparent { background: transparent; backdrop-filter: none; border-bottom-color: transparent; }

.pm-nav-inner { height: 74px; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }

.pm-nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--pm-navy);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}
.pm-nav-transparent .pm-nav-brand { color: #ffffff; }
.pm-nav-brand img { width: 36px; height: 36px; border-radius: 6px; object-fit: cover; background: #ffffff; }

.pm-nav-links { display: flex; align-items: center; gap: 0.25rem; }
.pm-nav-links a {
  padding: 0.48rem 0.9rem;
  border-radius: 6px;
  text-decoration: none;
  color: #334e68;
  font-size: 0.92rem;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.pm-nav-transparent .pm-nav-links a { color: rgba(255, 255, 255, 0.9); }
.pm-nav-links a:hover { background: #eef3f9; color: var(--pm-blue); }
.pm-nav-transparent .pm-nav-links a:hover { background: rgba(255, 255, 255, 0.14); color: #ffffff; }
.pm-nav-links a.active { background: #e8f1fb; color: var(--pm-blue); font-weight: 600; }
.pm-nav-transparent .pm-nav-links a.active { background: rgba(255, 255, 255, 0.18); color: #ffffff; }


.pm-dropdown { position: relative; }

.pm-drop-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.48rem 0.9rem;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: #334e68;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.pm-nav-transparent .pm-drop-trigger { color: rgba(255, 255, 255, 0.9); }
.pm-drop-trigger:hover { background: #eef3f9; color: var(--pm-blue); }
.pm-nav-transparent .pm-drop-trigger:hover { background: rgba(255, 255, 255, 0.14); color: #ffffff; }
.pm-drop-trigger.active { background: #e8f1fb; color: var(--pm-blue); font-weight: 600; }
.pm-nav-transparent .pm-drop-trigger.active { background: rgba(255, 255, 255, 0.18); color: #ffffff; }

.pm-chevron { font-size: 1.1rem; transition: transform 0.2s ease; }
.pm-chevron.open { transform: rotate(180deg); }

.pm-drop-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 280px;
  padding: 0.5rem;
  background: #ffffff;
  border: 1px solid var(--pm-border);
  border-radius: 10px;
  box-shadow: 0 18px 36px rgba(11, 42, 74, 0.14);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.pm-drop-item {
  display: flex !important;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.7rem 0.8rem !important;
  border-radius: 8px !important;
  text-decoration: none;
  color: #102033 !important;
  background: transparent !important;
}

.pm-drop-item:hover { background: #f1f6fc !important; }
.pm-drop-item .material-symbols-outlined { color: var(--pm-blue); font-size: 1.35rem; margin-top: 0.1rem; }
.pm-drop-item strong { display: block; font-size: 0.9rem; color: var(--pm-navy); }
.pm-drop-item span { font-size: 0.78rem; color: var(--pm-muted); }

.pm-mobile-group { display: flex; flex-direction: column; gap: 0.2rem; padding: 0.35rem 0 0.35rem 0.75rem; border-left: 2px solid var(--pm-border); margin-left: 0.5rem; }
.pm-mobile-group-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--pm-muted); padding: 0.2rem 0.6rem; }

.pm-nav-right { display: flex; align-items: center; gap: 0.75rem; }
.pm-nav-cta {
  display: inline-flex;
  align-items: center;
  padding: 0.56rem 1.15rem;
  border-radius: 6px;
  background: var(--pm-blue);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 600;
  transition: background-color 0.2s ease;
}
.pm-nav-cta:hover { background: var(--pm-blue-dark); }

.pm-burger {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 6px;
  border: 1px solid var(--pm-border);
  background: #ffffff;
  color: var(--pm-navy);
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.pm-nav-transparent .pm-burger { background: rgba(255, 255, 255, 0.14); border-color: rgba(255, 255, 255, 0.3); color: #ffffff; }

.pm-mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem 1.25rem 1.25rem;
  background: #ffffff;
  border-top: 1px solid var(--pm-border);
}
.pm-mobile-drawer a { padding: 0.7rem 0.85rem; border-radius: 6px; text-decoration: none; color: #102033; font-weight: 500; font-size: 0.96rem; }
.pm-mobile-drawer a.active { background: #e8f1fb; color: var(--pm-blue); font-weight: 600; }

.pm-main { flex: 1; padding-top: 74px; }
.pm-main.no-top-pad { padding-top: 0; }

.pm-footer { background: #081c33; color: #cbd5e1; padding: 4rem 0 2rem; }
.pm-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 2.5rem; padding-bottom: 2.5rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.pm-footer-logo { display: inline-flex; align-items: center; gap: 0.6rem; text-decoration: none; color: #ffffff; font-size: 1.25rem; font-weight: 700; margin-bottom: 0.9rem; }
.pm-footer-logo img { width: 34px; height: 34px; border-radius: 6px; object-fit: cover; }
.pm-footer-brand p { font-size: 0.88rem; line-height: 1.6; color: #94a3b8; max-width: 310px; }

.pm-footer-col { display: flex; flex-direction: column; gap: 0.55rem; }
.pm-footer-col h4 { font-size: 0.76rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #ffffff; margin-bottom: 0.35rem; }
.pm-footer-col a, .pm-footer-loc { font-size: 0.88rem; color: #94a3b8; text-decoration: none; }
.pm-footer-col a:hover { color: #ffffff; }

.pm-footer-bottom { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding-top: 1.5rem; font-size: 0.84rem; color: #64748b; }
.pm-back-techroot { display: inline-flex; align-items: center; gap: 0.35rem; color: #94a3b8; text-decoration: none; font-size: 0.82rem; font-weight: 600; }
.pm-back-techroot:hover { color: #ffffff; }
.pm-back-techroot .material-symbols-outlined { font-size: 1rem; }

@media (max-width: 900px) {
  .pm-nav-links, .pm-nav-cta { display: none; }
  .pm-burger { display: inline-flex; }
  .pm-footer-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) { .pm-footer-grid { grid-template-columns: 1fr; } }
</style>