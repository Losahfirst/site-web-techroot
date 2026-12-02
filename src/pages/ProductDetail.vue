<template>
  <div v-if="product" class="software-product-page">
    <!-- Hero Band (Arduino App Lab dark gradient + 2 overlapping screenshots style) -->
    <section class="applab-hero">
      <div class="container applab-hero-grid">
        <div class="applab-hero-left">
          <div class="applab-brand-row">
            <div class="applab-logo" :class="{ 'logo-light-bg': product.logoDarkBg }">
              <img :src="product.logo" :alt="product.name" />
            </div>
          </div>

          <h1>
            {{ product.name }} : {{ product.heroTitleBefore }}
            <span>{{ product.heroTitleHighlight }}</span>
          </h1>
          <p class="applab-sub">{{ product.tagline }}</p>

          <div class="applab-hero-actions">
            <router-link :to="buyLicenseUrl" class="applab-cta-teal">
              Acheter une licence
            </router-link>
            <router-link :to="authStore.user ? '/compte' : '/connexion?redirect=' + encodeURIComponent(buyLicenseUrl)" class="applab-cta-ghost">
              {{ authStore.user ? 'Accéder à mon compte' : 'Se connecter' }}
            </router-link>
          </div>
        </div>

        <!-- Right: 2 Overlapping Desktop Screenshots -->
        <div class="applab-hero-right">
          <div v-if="product.screenshots.length >= 2" class="dual-screens-stack">
            <div class="hero-win hero-win-back" @click="openHeroShot(0)">
              <div class="win-bar">
                <span></span><span></span><span></span>
                <small>{{ product.name }} — {{ product.screenshots[0].shortTitle }}</small>
              </div>
              <img :src="product.screenshots[0].image" :alt="product.screenshots[0].title" />
            </div>
            <div class="hero-win hero-win-front" @click="openHeroShot(1)">
              <div class="win-bar">
                <span></span><span></span><span></span>
                <small>{{ product.name }} — {{ product.screenshots[1].shortTitle }}</small>
              </div>
              <img :src="product.screenshots[1].image" :alt="product.screenshots[1].title" />
            </div>
          </div>

          <div v-else-if="product.screenshots.length === 1" class="single-screen-frame" @click="openHeroShot(0)">
            <div class="win-bar">
              <span></span><span></span><span></span>
              <small>{{ product.name }}</small>
            </div>
            <img :src="product.screenshots[0].image" :alt="product.name" />
          </div>

          <div v-else class="dual-screens-placeholder">
            <div class="placeholder-win back-ph">
              <div class="win-bar"><span></span><span></span><span></span><small>{{ product.name }} — Tableau de bord</small></div>
              <div class="ph-body">
                <img :src="product.logo" :alt="product.name" class="ph-logo" />
                <span>Windows &amp; Tablette</span>
              </div>
            </div>
            <div class="placeholder-win front-ph">
              <div class="win-bar"><span></span><span></span><span></span><small>{{ product.name }} — Modules</small></div>
              <div class="ph-chips">
                <span v-for="f in product.features.slice(0, 4)" :key="f.title">{{ f.title }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Versions & Download Options (Arduino Software Download section style) -->
    <section id="versions" class="sw-downloads-section">
      <div class="container">
        <div class="sw-section-head">
          <h2>Versions &amp; Téléchargement</h2>
          <span class="sw-head-meta">{{ product.name }} • v2.x</span>
        </div>

        <div class="sw-download-panel">
          <div class="sw-download-info">
            <div class="sw-dl-brand">
              <div class="sw-dl-logo" :class="{ 'logo-light-bg': product.logoDarkBg }">
                <img :src="product.logo" :alt="product.name" />
              </div>
              <div>
                <h3>{{ product.name }} — Éditions &amp; Paquets</h3>
                <p>{{ product.tagline }}</p>
              </div>
            </div>

            <div class="sw-editions-mini-grid">
              <div
                v-for="(version, idx) in product.versions"
                :key="version.name"
                class="sw-edition-card"
                :class="{ featured: version.featured || selectedVersionIdx === idx }"
                @click="selectedVersionIdx = idx"
              >
                <span class="sw-v-badge" :class="{ solid: version.featured }">{{ version.badge }}</span>
                <h4>{{ version.name }}</h4>
                <div v-if="version.priceMonthly" class="sw-v-price">{{ formatFcfa(version.priceMonthly) }} <small>/ mois</small></div>
                <p class="sw-v-sub">{{ version.subtitle }}</p>
                <ul class="sw-v-list">
                  <li v-for="item in version.features" :key="item">
                    <span class="material-symbols-outlined">check</span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <aside class="sw-download-box">
            <div class="sw-dl-box-head">
              <span>OPTIONS DE TÉLÉCHARGEMENT</span>
              <span class="material-symbols-outlined">download</span>
            </div>

            <div class="sw-dl-list">
              <template v-if="product.downloads && product.downloads.length">
                <a
                  v-for="dl in product.downloads"
                  :key="dl.url"
                  :href="dl.url"
                  :download="dl.fileName"
                  class="sw-dl-row sw-dl-direct"
                >
                  <div>
                    <div class="dl-title-line">
                      <strong>{{ dl.label }}</strong>
                      <span class="dl-ver-pill">{{ dl.tag }}</span>
                    </div>
                    <small>{{ dl.meta }}</small>
                  </div>
                  <svg class="dl-brand-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M2 3.6L10.9 2.4V11.2H2V3.6Z" fill="#0078D4"/>
                    <path d="M12.1 2.2L22 0.8V11.2H12.1V2.2Z" fill="#0078D4"/>
                    <path d="M2 12.4H10.9V21.2L2 20V12.4Z" fill="#0078D4"/>
                    <path d="M12.1 12.4H22V22.8L12.1 21.4V12.4Z" fill="#0078D4"/>
                  </svg>
                </a>
              </template>
              <router-link v-else :to="buyLicenseUrl" class="sw-dl-row">
                <div>
                  <strong>Windows 10 &amp; 11 (64-bit)</strong>
                  <small>Installateur Desktop (.exe / MSI)</small>
                </div>
                <svg class="dl-brand-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M2 3.6L10.9 2.4V11.2H2V3.6Z" fill="#0078D4"/>
                  <path d="M12.1 2.2L22 0.8V11.2H12.1V2.2Z" fill="#0078D4"/>
                  <path d="M2 12.4H10.9V21.2L2 20V12.4Z" fill="#0078D4"/>
                  <path d="M12.1 12.4H22V22.8L12.1 21.4V12.4Z" fill="#0078D4"/>
                </svg>
              </router-link>

              <router-link :to="buyLicenseUrl" class="sw-dl-row">
                <div>
                  <strong>Tablette Android (APK)</strong>
                  <small>Application terrain &amp; mode tactile</small>
                </div>
                <svg class="dl-brand-icon" viewBox="0 0 24 24" fill="#3DDC84" aria-hidden="true">
                  <path d="M17.6 9.48L19.44 6.3C19.6 6.01 19.5 5.65 19.22 5.49C18.93 5.33 18.57 5.43 18.41 5.71L16.55 8.93C15.17 8.3 13.63 7.95 12 7.95C10.37 7.95 8.83 8.3 7.45 8.93L5.59 5.71C5.43 5.43 5.07 5.33 4.78 5.49C4.5 5.65 4.4 6.01 4.56 6.3L6.4 9.48C3.3 11.16 1.18 14.32 1 18H23C22.82 14.32 20.7 11.16 17.6 9.48ZM7 15.25C6.31 15.25 5.75 14.69 5.75 14C5.75 13.31 6.31 12.75 7 12.75C7.69 12.75 8.25 13.31 8.25 14C8.25 14.69 7.69 15.25 7 15.25ZM17 15.25C16.31 15.25 15.75 14.69 15.75 14C15.75 13.31 16.31 12.75 17 12.75C17.69 12.75 18.25 13.31 18.25 14C18.25 14.69 17.69 15.25 17 15.25Z"/>
                </svg>
              </router-link>

              <router-link :to="buyLicenseUrl" class="sw-dl-row">
                <div>
                  <strong>iPadOS &amp; iOS (App Store)</strong>
                  <small>Accès tablette Apple &amp; iPhone</small>
                </div>
                <svg class="dl-brand-icon" viewBox="0 0 24 24" fill="#1e293b" aria-hidden="true">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                </svg>
              </router-link>

              <router-link :to="buyLicenseUrl" class="sw-dl-row">
                <div>
                  <strong>Déploiement Serveur Local / Cloud</strong>
                  <small>Multi-sites, licences &amp; sauvegardes</small>
                </div>
                <span class="material-symbols-outlined">dns</span>
              </router-link>
            </div>

            <div class="sw-dl-foot">
              <router-link :to="buyLicenseUrl" class="sw-dl-cta">
                Acheter la licence {{ product.versions[selectedVersionIdx]?.name || product.name }}
              </router-link>
              <router-link :to="authStore.user ? '/compte' : '/connexion'" class="sw-dl-login-sub">
                {{ authStore.user ? 'Déjà client ? Voir mes licences →' : 'Déjà une licence ? Se connecter →' }}
              </router-link>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- Windows & Tablette Showcase (Exact Arduino Mobile Apps 2-Card Layout) -->
    <section class="platforms-cards-section">
      <div class="container">
        <h2 class="platforms-title">Disponible sur Windows &amp; Tablette</h2>

        <div class="platforms-two-grid">
          <!-- Card 1: Windows Desktop -->
          <div class="platform-app-card">
            <div class="platform-visual-block bg-teal">
              <div class="device-frame-desktop">
                <div class="df-bar"><span></span><span></span><span></span></div>
                <img
                  v-if="product.screenshots[0]"
                  :src="product.screenshots[0].image"
                  :alt="product.name + ' sur Windows'"
                  loading="lazy"
                />
                <div v-else class="df-fallback">
                  <img :src="product.logo" :alt="product.name" />
                </div>
              </div>
            </div>

            <div class="platform-card-body">
              <div class="platform-card-head">
                <div class="platform-icon-sq" :class="{ 'logo-light-bg': product.logoDarkBg }">
                  <img :src="product.logo" :alt="product.name" />
                </div>
                <h3>{{ product.name }} Windows</h3>
              </div>

              <p>
                Poste complet haute performance pour Windows 10 et 11 : travaillez en réseau local ou multi-sites avec exports PDF instantanés.
              </p>

              <div class="store-badges-row">
                <a
                  v-if="product.downloads && product.downloads.length"
                  :href="product.downloads[0].url"
                  :download="product.downloads[0].fileName"
                  class="store-badge-btn"
                >
                  <svg class="brand-svg-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M2 3.6L10.9 2.4V11.2H2V3.6Z" fill="#00ADEF"/>
                    <path d="M12.1 2.2L22 0.8V11.2H12.1V2.2Z" fill="#00ADEF"/>
                    <path d="M2 12.4H10.9V21.2L2 20V12.4Z" fill="#00ADEF"/>
                    <path d="M12.1 12.4H22V22.8L12.1 21.4V12.4Z" fill="#00ADEF"/>
                  </svg>
                  <div>
                    <small>TÉLÉCHARGER</small>
                    <strong>Windows 64-bit</strong>
                  </div>
                </a>
                <router-link v-else :to="buyLicenseUrl" class="store-badge-btn">
                  <svg class="brand-svg-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M2 3.6L10.9 2.4V11.2H2V3.6Z" fill="#00ADEF"/>
                    <path d="M12.1 2.2L22 0.8V11.2H12.1V2.2Z" fill="#00ADEF"/>
                    <path d="M2 12.4H10.9V21.2L2 20V12.4Z" fill="#00ADEF"/>
                    <path d="M12.1 12.4H22V22.8L12.1 21.4V12.4Z" fill="#00ADEF"/>
                  </svg>
                  <div>
                    <small>DISPONIBLE SUR</small>
                    <strong>Windows 64-bit</strong>
                  </div>
                </router-link>
                <router-link :to="buyLicenseUrl" class="store-badge-btn">
                  <span class="material-symbols-outlined">cloud_done</span>
                  <div>
                    <small>DÉPLOIEMENT</small>
                    <strong>Local / Cloud</strong>
                  </div>
                </router-link>
              </div>
            </div>
          </div>

          <!-- Card 2: Tablette -->
          <div class="platform-app-card">
            <div class="platform-visual-block bg-orange">
              <div class="device-frame-tablet">
                <div class="tablet-cam"></div>
                <div class="tablet-screen">
                  <img
                    v-if="product.screenshots[1] || product.screenshots[0]"
                    :src="(product.screenshots[1] || product.screenshots[0]).image"
                    :alt="product.name + ' sur Tablette'"
                    loading="lazy"
                  />
                  <div v-else class="df-fallback">
                    <img :src="product.logo" :alt="product.name" />
                  </div>
                </div>
              </div>
            </div>

            <div class="platform-card-body">
              <div class="platform-card-head">
                <div class="platform-icon-sq" :class="{ 'logo-light-bg': product.logoDarkBg }">
                  <img :src="product.logo" :alt="product.name" />
                </div>
                <h3>{{ product.name }} Tablette</h3>
              </div>

              <p>
                Un compagnon tactile fluide pour vos équipes sur le terrain : consultez vos tableaux de bord et saisissez vos opérations en mobilité.
              </p>

              <div class="store-badges-row">
                <router-link :to="buyLicenseUrl" class="store-badge-btn">
                  <svg class="brand-svg-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1V19.9C3 20.7 3.2 21.3 3.6 21.7L3.7 21.8L13.1 12.4V12.2V12L3.7 2.6L3.6 2.3Z" fill="#32BBFF"/>
                    <path d="M16.2 15.5L13.1 12.4V12.2V12L16.2 8.9L16.3 9L20 11.1C21.1 11.7 21.1 12.7 20 13.3L16.3 15.4L16.2 15.5Z" fill="#FFCE00"/>
                    <path d="M16.3 15.4L13.1 12.2L3.6 21.7C4 22.1 4.6 22.1 5.3 21.7L16.3 15.4Z" fill="#F04E37"/>
                    <path d="M16.3 9L5.3 2.7C4.6 2.3 4 2.3 3.6 2.7L13.1 12.2L16.3 9Z" fill="#00E676"/>
                  </svg>
                  <div>
                    <small>DISPONIBLE SUR</small>
                    <strong>Google Play / Android</strong>
                  </div>
                </router-link>
                <router-link :to="buyLicenseUrl" class="store-badge-btn">
                  <svg class="brand-svg-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                  </svg>
                  <div>
                    <small>TÉLÉCHARGER SUR</small>
                    <strong>App Store / iOS</strong>
                  </div>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Modules -->
    <section id="modules" class="sw-modules-section">
      <div class="container">
        <div class="sw-section-head">
          <h2>Fonctionnalités clés</h2>
          <span class="sw-head-meta">{{ product.features.length }} modules</span>
        </div>

        <div class="sw-modules-grid">
          <div v-for="(feat, idx) in product.features" :key="idx" class="sw-module-card">
            <div class="sw-module-icon">
              <span class="material-symbols-outlined">{{ feat.icon }}</span>
            </div>
            <h3>{{ feat.title }}</h3>
            <p>{{ feat.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Other TechRoot Software -->
    <section class="sw-other-section">
      <div class="container">
        <div class="sw-section-head">
          <h2>Autres logiciels TechRoot</h2>
          <router-link to="/projets" class="sw-all-link">
            <span>Toutes nos solutions</span>
            <span class="material-symbols-outlined">north_east</span>
          </router-link>
        </div>

        <div class="sw-other-grid">
          <router-link
            v-for="other in otherProducts"
            :key="other.slug"
            :to="'/solutions/' + other.slug"
            class="sw-other-card"
          >
            <div class="sw-other-logo" :class="{ 'logo-light-bg': other.logoDarkBg }">
              <img :src="other.logo" :alt="other.name" />
            </div>
            <div class="sw-other-info">
              <h3>{{ other.name }}</h3>
              <p>{{ other.shortDesc }}</p>
            </div>
            <span class="material-symbols-outlined sw-other-arrow">chevron_right</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Teleport to="body">
      <div v-if="lightboxOpen && product.screenshots.length" class="lightbox-overlay" @click="lightboxOpen = false">
        <button type="button" class="lightbox-close" @click="lightboxOpen = false" aria-label="Fermer">
          <span class="material-symbols-outlined">close</span>
        </button>
        <button type="button" class="lightbox-nav prev" @click.stop="prevScreen" aria-label="Précédent">
          <span class="material-symbols-outlined">chevron_left</span>
        </button>
        <div class="lightbox-content" @click.stop>
          <img
            :src="product.screenshots[activeScreenIndex].image"
            :alt="product.screenshots[activeScreenIndex].title"
          />
          <p>{{ product.screenshots[activeScreenIndex].title }}</p>
        </div>
        <button type="button" class="lightbox-nav next" @click.stop="nextScreen" aria-label="Suivant">
          <span class="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </Teleport>
  </div>

  <div v-else class="not-found-state">
    <div class="container">
      <h1>Solution introuvable</h1>
      <router-link to="/projets" class="applab-cta-teal">Retour à Nos Solutions</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { products, getProductBySlug } from '../data/products'
import { authStore } from '../stores/auth'

const route = useRoute()
const activeScreenIndex = ref(0)
const selectedVersionIdx = ref(1)
const lightboxOpen = ref(false)

const product = computed(() => getProductBySlug(route.params.slug))
const otherProducts = computed(() => products.filter((p) => p.slug !== route.params.slug))
const buyLicenseUrl = computed(() => {
  if (!product.value) return '/licence'
  const ed = product.value.versions[selectedVersionIdx.value]?.name || ''
  return '/licence?product=' + encodeURIComponent(product.value.slug) + (ed ? '&edition=' + encodeURIComponent(ed) : '')
})
const formatFcfa = (val) => new Intl.NumberFormat('fr-FR').format(val) + ' FCFA'

watch(
  () => route.params.slug,
  () => {
    activeScreenIndex.value = 0
    selectedVersionIdx.value = 1
    lightboxOpen.value = false
    if (product.value) {
      document.title = product.value.name + ' - Logiciels TechRoot Group'
    }
  },
  { immediate: true }
)

const openHeroShot = (idx) => {
  activeScreenIndex.value = idx
  lightboxOpen.value = true
}

const nextScreen = () => {
  if (!product.value?.screenshots.length) return
  activeScreenIndex.value = (activeScreenIndex.value + 1) % product.value.screenshots.length
}

const prevScreen = () => {
  if (!product.value?.screenshots.length) return
  activeScreenIndex.value =
    (activeScreenIndex.value - 1 + product.value.screenshots.length) % product.value.screenshots.length
}

const handleKeydown = (e) => {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') lightboxOpen.value = false
  else if (e.key === 'ArrowRight') nextScreen()
  else if (e.key === 'ArrowLeft') prevScreen()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<style scoped>
.software-product-page {
  background: #ffffff;
  color: #1e293b;
}

/* App Lab Dark Gradient Hero + 2 Overlapping Screenshots */
.applab-hero {
  background: linear-gradient(100deg, #10161e 0%, #151d28 44%, #232743 78%, #343766 100%);
  color: #ffffff;
  padding: 132px 0 82px;
  overflow: hidden;
}

.applab-hero-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 3.5rem;
  align-items: center;
}

.applab-brand-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.35rem;
}

.applab-logo {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.applab-logo.logo-light-bg {
  background: #ffffff;
  padding: 6px;
}

.applab-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.applab-cat {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #5eead4;
}

.applab-hero-left h1 {
  font-family: var(--font-heading);
  font-size: clamp(2.15rem, 3.8vw, 3.15rem);
  line-height: 1.15;
  color: #ffffff;
  margin-bottom: 1.15rem;
}

.applab-sub {
  font-size: 1.08rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.82);
  max-width: 470px;
  margin-bottom: 2rem;
}

.applab-hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.applab-cta-teal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.82rem 2rem;
  border-radius: 9999px;
  background: #2bbcc0;
  color: #0f172a;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.applab-cta-teal:hover {
  background: #3dd3d7;
  transform: translateY(-2px);
}

.applab-cta-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.7rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease;
}

.applab-cta-ghost:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* Dual Overlapping Windows on Hero Right */
.dual-screens-stack {
  position: relative;
  width: 100%;
  height: 390px;
}

.hero-win {
  position: absolute;
  border-radius: 10px;
  overflow: hidden;
  background: #0d1117;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 26px 55px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  transition: transform 0.35s ease;
}

.hero-win-back {
  width: 78%;
  top: 0;
  left: 0;
  z-index: 1;
}

.hero-win-front {
  width: 78%;
  bottom: 0;
  right: 0;
  z-index: 2;
}

.hero-win-back:hover { transform: translateY(-4px); }
.hero-win-front:hover { transform: translateY(-5px); }

.win-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0.48rem 0.8rem;
  background: #161b22;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.win-bar span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

.win-bar small {
  margin-left: 0.4rem;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.65);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.hero-win img,
.single-screen-frame img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  display: block;
}

.single-screen-frame {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 26px 55px rgba(0, 0, 0, 0.5);
  cursor: pointer;
}

.dual-screens-placeholder {
  position: relative;
  height: 340px;
}

.placeholder-win {
  position: absolute;
  width: 78%;
  border-radius: 10px;
  overflow: hidden;
  background: #111827;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
}

.placeholder-win.back-ph { top: 0; left: 0; }
.placeholder-win.front-ph { bottom: 0; right: 0; }

.ph-body {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 600;
}

.ph-logo {
  width: 68px;
  height: 68px;
  object-fit: contain;
}

.ph-chips {
  padding: 1.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.ph-chips span {
  padding: 0.75rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.82rem;
  font-weight: 600;
  color: #ffffff;
}

/* Shared Section Header */
.sw-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid #e2e8f0;
}

.sw-section-head h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.6rem, 2.5vw, 2.1rem);
  color: #0f172a;
}

.sw-head-meta {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
}

.sw-all-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #007d82;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Versions & Download Options Section */
.sw-downloads-section {
  background: #f4f7f8;
  border-bottom: 1px solid #e2e8f0;
  padding: 64px 0;
}

.sw-download-panel {
  display: grid;
  grid-template-columns: 1.55fr 0.95fr;
  gap: 2rem;
  align-items: start;
}

.sw-dl-brand {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.sw-dl-logo {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sw-dl-logo.logo-light-bg {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 6px;
}

.sw-dl-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.sw-dl-brand h3 {
  font-size: 1.35rem;
  color: #0f172a;
  margin-bottom: 0.2rem;
}

.sw-dl-brand p {
  font-size: 0.92rem;
  color: #475569;
}

.sw-editions-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.sw-edition-card {
  background: #ffffff;
  border: 1.5px solid #d5e0e5;
  border-radius: 10px;
  padding: 1.25rem;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.sw-edition-card.featured {
  border-color: #007d82;
  box-shadow: 0 10px 24px rgba(0, 125, 130, 0.1);
}

.sw-v-badge {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  background: #edf2f4;
  color: #475569;
  font-size: 0.64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  margin-bottom: 0.65rem;
}

.sw-v-badge.solid {
  background: #007d82;
  color: #ffffff;
}

.sw-edition-card h4 {
  font-size: 1.12rem;
  color: #0f172a;
  margin-bottom: 0.2rem;
}

.sw-v-price {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  font-weight: 700;
  color: #007d82;
  margin-bottom: 0.25rem;
}

.sw-v-price small {
  font-family: var(--font-main);
  font-size: 0.72rem;
  font-weight: 500;
  color: #64748b;
}

.sw-v-sub {
  font-size: 0.78rem;
  color: #64748b;
  margin-bottom: 1rem;
}

.sw-v-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sw-v-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: #334155;
  line-height: 1.38;
}

.sw-v-list .material-symbols-outlined {
  font-size: 0.98rem;
  color: #007d82;
  flex-shrink: 0;
  margin-top: 1px;
}

/* Right Download Options Box */
.sw-download-box {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
}

.sw-dl-box-head {
  background: #007d82;
  color: #ffffff;
  padding: 0.85rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.09em;
}

.sw-dl-list {
  display: flex;
  flex-direction: column;
}

.sw-dl-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem 1.25rem;
  text-decoration: none;
  color: #1e293b;
  border-bottom: 1px solid #edf2f4;
  transition: background-color 0.2s ease;
}

.sw-dl-row:hover {
  background: #f0f9f9;
}

.dl-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.15rem;
}

.dl-ver-pill {
  padding: 0.12rem 0.45rem;
  border-radius: 4px;
  background: #d8f3f1;
  color: #007d82;
  font-size: 0.62rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sw-dl-row strong {
  display: block;
  font-size: 0.92rem;
  color: #0f172a;
}

.sw-dl-row small {
  font-size: 0.78rem;
  color: #64748b;
}

.sw-dl-row .material-symbols-outlined {
  color: #007d82;
  font-size: 1.25rem;
}

.sw-dl-foot {
  padding: 1rem 1.25rem;
  background: #f8fafb;
}

.sw-dl-cta {
  display: block;
  text-align: center;
  padding: 0.78rem 1.25rem;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: background-color 0.2s ease;
}

.sw-dl-login-sub {
  display: block;
  text-align: center;
  margin-top: 0.7rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #007d82;
  text-decoration: none;
}

.sw-dl-login-sub:hover {
  text-decoration: underline;
}

.sw-dl-cta:hover {
  background: #006468;
}

/* Windows & Tablette Showcase (Exact Arduino Mobile Apps 2-Card Style) */
.platforms-cards-section {
  background: #ffffff;
  padding: 64px 0;
}

.platforms-title {
  font-family: var(--font-heading);
  font-size: clamp(1.7rem, 2.6vw, 2.15rem);
  color: #0f172a;
  margin-bottom: 1.75rem;
}

.platforms-two-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.75rem;
}

.platform-app-card {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 10px;
  padding: 0.65rem;
  display: grid;
  grid-template-columns: 0.92fr 1.15fr;
  gap: 1.5rem;
  align-items: stretch;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.04);
}

.platform-visual-block {
  border-radius: 6px;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1.75rem 1rem 0;
  min-height: 270px;
}

.platform-visual-block.bg-teal {
  background: linear-gradient(160deg, #007d82 0%, #007d82 100%);
}

.platform-visual-block.bg-orange {
  background: linear-gradient(160deg, #f07b00 0%, #d95d00 100%);
}

.device-frame-desktop {
  width: 100%;
  background: #111827;
  border-radius: 8px 8px 0 0;
  border: 4px solid #ffffff;
  border-bottom: none;
  overflow: hidden;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.25);
}

.df-bar {
  display: flex;
  gap: 4px;
  padding: 5px 8px;
  background: #1e293b;
}

.df-bar span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
}

.device-frame-desktop img {
  width: 100%;
  height: 175px;
  object-fit: cover;
  object-position: left top;
  display: block;
}

.device-frame-tablet {
  width: 88%;
  background: #ffffff;
  border-radius: 18px 18px 0 0;
  padding: 10px 8px 0;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tablet-cam {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #cbd5e1;
  margin-bottom: 8px;
}

.tablet-screen {
  width: 100%;
  height: 195px;
  border-radius: 6px 6px 0 0;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  border-bottom: none;
  background: #f8fafc;
}

.tablet-screen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left top;
  display: block;
}

.df-fallback {
  height: 175px;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.df-fallback img {
  width: 68px;
  height: 68px;
  object-fit: contain;
}

.platform-card-body {
  padding: 1.25rem 1rem 1.25rem 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.platform-card-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.platform-icon-sq {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.platform-icon-sq.logo-light-bg {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 6px;
}

.platform-icon-sq img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.platform-card-head h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: #0f172a;
}

.platform-card-body p {
  font-size: 0.9rem;
  line-height: 1.58;
  color: #334155;
  margin-bottom: 1.35rem;
}

.store-badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.store-badge-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.48rem 0.85rem;
  border-radius: 7px;
  background: #0f172a;
  color: #ffffff;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.store-badge-btn:hover {
  background: #007d82;
  transform: translateY(-1px);
}

.brand-svg-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.dl-brand-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.store-badge-btn .material-symbols-outlined {
  font-size: 1.35rem;
}

.store-badge-btn small {
  display: block;
  font-size: 0.56rem;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1;
}

.store-badge-btn strong {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.2;
}

/* Captures */
.sw-captures-section {
  background: #f4f7f8;
  border-top: 1px solid #e2e8f0;
  padding: 64px 0;
}

.sw-gallery-wrap {
  max-width: 1020px;
  margin: 0 auto;
}

.sw-stage {
  position: relative;
  display: flex;
  align-items: center;
}

.stage-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0f172a;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #d5e0e5;
  cursor: zoom-in;
}

.stage-frame img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.stage-counter {
  position: absolute;
  bottom: 12px;
  right: 14px;
  padding: 0.28rem 0.75rem;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 600;
}

.stage-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.16);
}

.stage-nav.prev { left: 12px; }
.stage-nav.next { right: 12px; }

.sw-caption-bar {
  margin-top: 1.15rem;
}

.sw-caption-bar h3 {
  font-size: 1.1rem;
  color: #0f172a;
  margin-bottom: 0.25rem;
}

.sw-caption-bar p {
  font-size: 0.92rem;
  color: #64748b;
}

.sw-thumbs-grid {
  margin-top: 1.25rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  gap: 0.75rem;
}

.sw-thumb {
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.3rem;
  background: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  text-align: left;
  transition: border-color 0.2s ease;
}

.sw-thumb.active {
  border-color: #007d82;
}

.sw-thumb img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 5px;
  display: block;
}

.sw-thumb span {
  font-size: 0.76rem;
  font-weight: 600;
  color: #334155;
  padding: 0 0.15rem;
}

.sw-thumb.active span {
  color: #007d82;
}

/* Modules Band */
.sw-modules-section {
  background: #ffffff;
  padding: 64px 0;
}

.sw-modules-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.35rem;
}

.sw-module-card {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.5rem;
  background: #ffffff;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.sw-module-card:hover {
  border-color: #b9d9dc;
  transform: translateY(-2px);
}

.sw-module-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: #edf8f8;
  color: #007d82;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.sw-module-card h3 {
  font-size: 1.05rem;
  color: #0f172a;
  margin-bottom: 0.4rem;
}

.sw-module-card p {
  font-size: 0.88rem;
  line-height: 1.55;
  color: #64748b;
}

/* Other Software */
.sw-other-section {
  background: #f4f7f8;
  border-top: 1px solid #e2e8f0;
  padding: 64px 0 80px;
}

.sw-other-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;
}

.sw-other-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.1rem 1.2rem;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.sw-other-card:hover {
  border-color: #007d82;
  transform: translateY(-2px);
}

.sw-other-logo {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sw-other-logo.logo-light-bg {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 5px;
}

.sw-other-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.sw-other-info {
  flex: 1;
  min-width: 0;
}

.sw-other-info h3 {
  font-size: 1rem;
  color: #0f172a;
  margin-bottom: 0.15rem;
}

.sw-other-info p {
  font-size: 0.8rem;
  color: #64748b;
}

.sw-other-arrow {
  color: #007d82;
}

/* Lightbox */
.lightbox-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.92);
  z-index: 2500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.lightbox-content {
  max-width: 1200px;
  width: 100%;
  text-align: center;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: 10px;
  object-fit: contain;
}

.lightbox-content p {
  color: rgba(255, 255, 255, 0.82);
  margin-top: 1rem;
}

.lightbox-close,
.lightbox-nav {
  position: fixed;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.lightbox-close { top: 1.5rem; right: 1.5rem; }
.lightbox-nav { top: 50%; transform: translateY(-50%); }
.lightbox-nav.prev { left: 1.5rem; }
.lightbox-nav.next { right: 1.5rem; }

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.not-found-state {
  padding: 180px 0 120px;
  text-align: center;
}

@media (max-width: 1024px) {
  .applab-hero {
    padding: 108px 0 58px;
  }
  .applab-hero-grid,
  .sw-download-panel,
  .sw-editions-mini-grid,
  .platforms-two-grid,
  .sw-modules-grid,
  .sw-other-grid {
    grid-template-columns: 1fr;
  }
  .dual-screens-stack {
    height: 300px;
  }
  .platform-app-card {
    grid-template-columns: 1fr;
  }
  .platform-card-body {
    padding: 0.75rem 1rem 1.25rem;
  }
}

@media (max-width: 640px) {
  .applab-hero {
    padding: 96px 0 48px;
  }
  .applab-hero-left h1 {
    font-size: 1.85rem;
  }
  .applab-sub {
    font-size: 0.96rem;
  }
  .applab-hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .applab-cta-teal,
  .applab-cta-ghost {
    justify-content: center;
    text-align: center;
  }
  .dual-screens-stack {
    height: 220px;
    overflow: hidden;
  }
  .hero-win-back {
    width: 82%;
    height: 155px;
  }
  .hero-win-front {
    width: 84%;
    height: 160px;
  }
  .sw-download-panel {
    padding: 1.35rem;
  }
  .sw-download-box {
    padding: 1.15rem;
  }
  .sw-dl-row {
    flex-wrap: wrap;
    gap: 0.45rem;
  }
  .platform-card-visual {
    min-height: 185px;
    padding: 1.25rem 1rem 0;
  }
  .platform-store-badges {
    flex-direction: column;
    align-items: stretch;
  }
  .store-badge-btn {
    justify-content: center;
  }
  .lightbox-overlay {
    padding: 1rem;
  }
  .lightbox-nav.prev { left: 0.5rem; }
  .lightbox-nav.next { right: 0.5rem; }
}
</style>