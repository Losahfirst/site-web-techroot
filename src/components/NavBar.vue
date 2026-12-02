<template>
  <div>
    <!-- Mobile Full Screen Menu -->
    <nav class="mobile-menu" :class="{ 'menu-open': mobileMenuOpen }">
      <div class="mobile-menu-header">
        <router-link to="/" class="navbar-logo" @click="closeMenus">
          <img src="/images/logo.png" alt="TechRoot Group">
        </router-link>
        <button class="mobile-close-btn" @click="closeMenus">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      
      <div class="mobile-menu-body">
        <div class="menu-links-waymo">
          <router-link to="/" class="menu-link-waymo" @click="closeMenus">Accueil</router-link>

          <div class="mobile-dropdown">
            <button type="button" class="menu-link-waymo mobile-dropdown-trigger" @click="toggleMobileSolutions">
              <span>Nos Solutions</span>
              <span class="material-symbols-outlined mobile-dropdown-arrow" :class="{ 'rotate': mobileSolutionsOpen }">expand_more</span>
            </button>
            <div class="mobile-sub-menu" :class="{ 'show': mobileSolutionsOpen }">
              <router-link to="/solutions/promed" class="mobile-sub-link" @click="closeMenus">Promed</router-link>
              <router-link to="/solutions/boostcamp" class="mobile-sub-link" @click="closeMenus">BoostCamp</router-link>
              <router-link to="/solutions/syspoint" class="mobile-sub-link" @click="closeMenus">SysPoint</router-link>
              <router-link to="/solutions/fulltrack" class="mobile-sub-link" @click="closeMenus">FullTrack</router-link>
              <router-link to="/solutions/finira" class="mobile-sub-link" @click="closeMenus">Finira</router-link>
              <router-link to="/solutions/prodtrack" class="mobile-sub-link" @click="closeMenus">ProdTrack</router-link>
              <router-link to="/projets" class="mobile-sub-link mobile-sub-all" @click="closeMenus">Toutes nos solutions →</router-link>
            </div>
          </div>

          <div class="mobile-dropdown">
            <button type="button" class="menu-link-waymo mobile-dropdown-trigger" @click="toggleMobilePoles">
              <span>Nos Pôles</span>
              <span class="material-symbols-outlined mobile-dropdown-arrow" :class="{ 'rotate': mobilePolesOpen }">expand_more</span>
            </button>
            <div class="mobile-sub-menu" :class="{ 'show': mobilePolesOpen }">
              <router-link to="/poles/hardware" class="mobile-sub-link" @click="closeMenus">Pôle Hardware</router-link>
              <router-link to="/poles/software" class="mobile-sub-link" @click="closeMenus">Pôle Software</router-link>
              <router-link to="/poles/drones" class="mobile-sub-link" @click="closeMenus">Pôle Drones</router-link>
              <router-link to="/poles/events" class="mobile-sub-link" @click="closeMenus">Pôle Events</router-link>
              <router-link to="/poles/recherche" class="mobile-sub-link" @click="closeMenus">Recherche &amp; R&amp;D</router-link>
            </div>
          </div>

          <router-link to="/a-propos" class="menu-link-waymo" @click="closeMenus">À Propos</router-link>
          <router-link to="/contact" class="menu-link-waymo" @click="closeMenus">Contact</router-link>
          <router-link :to="currentUser ? '/compte' : '/connexion'" class="menu-link-waymo mobile-login-link" @click="closeMenus">
            {{ currentUser ? 'Mon compte' : 'Se connecter' }}
          </router-link>
          <router-link to="/cloud" class="menu-link-waymo mobile-cloud-link" @click="closeMenus">
            TechRoot Cloud
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Desktop Navbar -->
    <header
      class="navbar"
      :class="{
        'navbar-scrolled': isScrolled || activeMegaMenu,
        'navbar-home-transparent': isHome && !isScrolled && !activeMegaMenu
      }"
      @mouseleave="scheduleCloseMega"
    >
      <div class="navbar-container">
        <router-link to="/" class="navbar-logo" @click="closeMenus">
          <img src="/images/logo.png" alt="TechRoot Group" :class="{ 'invert-logo': isHome && !isScrolled && !activeMegaMenu }">
        </router-link>

        <nav class="navbar-nav">
          <!-- Nos Solutions Mega-Menu Trigger -->
          <div class="nav-item" @mouseenter="openMega('solutions')">
            <router-link
              to="/projets"
              class="nav-link nav-dropdown-trigger"
              :class="{ 'trigger-open': activeMegaMenu === 'solutions' }"
              @click="closeMenus"
            >
              <span>Nos Solutions</span>
              <span class="material-symbols-outlined dropdown-arrow" :class="{ 'rotate': activeMegaMenu === 'solutions' }">expand_more</span>
            </router-link>
          </div>

          <!-- Nos Pôles Mega-Menu Trigger -->
          <div class="nav-item" @mouseenter="openMega('poles')">
            <button
              type="button"
              class="nav-link nav-dropdown-trigger"
              :class="{ 'trigger-open': activeMegaMenu === 'poles' }"
              @click="toggleMega('poles')"
            >
              <span>Nos Pôles</span>
              <span class="material-symbols-outlined dropdown-arrow" :class="{ 'rotate': activeMegaMenu === 'poles' }">expand_more</span>
            </button>
          </div>

          <router-link to="/a-propos" class="nav-link" @mouseenter="closeMegaImmediately">À propos</router-link>
          <router-link to="/contact" class="nav-link" @mouseenter="closeMegaImmediately">Contact</router-link>
          
          <router-link
            :to="currentUser ? '/compte' : '/connexion'"
            class="nav-login-btn"
            @mouseenter="closeMegaImmediately"
          >
            <span class="material-symbols-outlined">{{ currentUser ? 'account_circle' : 'person' }}</span>
            <span>{{ currentUser ? 'Mon compte' : 'Se connecter' }}</span>
            <span v-if="currentUser && licenseCount" class="nav-lic-badge">{{ licenseCount }}</span>
          </router-link>

          <span class="nav-cloud-divider" aria-hidden="true"></span>

          <router-link
            to="/cloud"
            class="nav-cloud-btn"
            @mouseenter="closeMegaImmediately"
          >
            <svg class="nav-cloud-icon" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M8.5 17H20.5C23.5376 17 26 14.5376 26 11.5C26 8.70462 23.9145 6.39703 21.2121 6.04622C20.3824 3.13339 17.7003 1 14.5 1C10.9032 1 7.93479 3.69483 7.50379 7.17538C4.41502 7.64855 2 10.312 2 13.5C2 15.433 3.567 17 5.5 17H8.5Z" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M10.2 12.2C10.2 10.8 11.3 9.7 12.7 9.7C14.1 9.7 14.9 10.7 15.5 11.8C16.1 12.9 16.9 13.9 18.3 13.9C19.7 13.9 20.8 12.8 20.8 11.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>Cloud</span>
          </router-link>
        </nav>

        <button class="mobile-toggle-btn" @click="toggleMobileMenu" :class="{ 'toggle-active': mobileMenuOpen, 'toggle-white': isHome && !isScrolled }">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </div>

      <!-- Full-Width Mega-Menu: Nos Solutions -->
      <transition name="mega-fade">
        <div
          v-if="activeMegaMenu === 'solutions'"
          class="solutions-mega-menu"
          @mouseenter="cancelCloseMega"
          @mouseleave="scheduleCloseMega"
        >
          <div class="mega-menu-inner">
            <!-- Column 1: Hardware & IoT -->
            <div class="mega-col">
              <div class="mega-col-title">HARDWARE &amp; IOT</div>

              <div class="mega-group">
                <span class="mega-group-label">DEVICES CONNECTÉS</span>
                <router-link to="/#hardware-iot" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">medical_information</span>
                  <span>Promed Borne</span>
                  <span class="mega-new-tag">NEW</span>
                </router-link>
                <router-link to="/#hardware-iot" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">scale</span>
                  <span>Balances Connectées</span>
                </router-link>
                <router-link to="/#hardware-iot" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">local_gas_station</span>
                  <span>Stations FullTrack IoT</span>
                </router-link>
              </div>

              <div class="mega-group">
                <span class="mega-group-label">INGÉNIERIE TERRAIN</span>
                <router-link to="/poles/hardware" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">memory</span>
                  <span>Cartes &amp; Capteurs IoT</span>
                </router-link>
                <router-link to="/poles/drones" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">flight_takeoff</span>
                  <span>Solutions Drones</span>
                </router-link>
              </div>

              <router-link to="/poles/hardware" class="mega-all-link" @click="closeMenus">
                TOUT LE HARDWARE
              </router-link>
            </div>

            <!-- Column 2: Logiciels -->
            <div class="mega-col">
              <div class="mega-col-title">LOGICIELS</div>

              <div class="mega-group">
                <span class="mega-group-label">SUITES MÉTIERS TECHROOT</span>
                <router-link to="/solutions/promed" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">monitor_heart</span>
                  <span>Promed &amp; Promed Lite</span>
                  <span class="mega-new-tag">NEW</span>
                </router-link>
                <router-link to="/solutions/boostcamp" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">apartment</span>
                  <span>BoostCamp</span>
                </router-link>
                <router-link to="/solutions/syspoint" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">fingerprint</span>
                  <span>SysPoint</span>
                </router-link>
                <router-link to="/solutions/fulltrack" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">my_location</span>
                  <span>FullTrack</span>
                </router-link>
                <router-link to="/solutions/finira" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">account_balance_wallet</span>
                  <span>Finira</span>
                </router-link>
                <router-link to="/solutions/prodtrack" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">precision_manufacturing</span>
                  <span>ProdTrack</span>
                </router-link>
              </div>

              <router-link to="/projets" class="mega-all-link" @click="closeMenus">
                TOUS LES LOGICIELS
              </router-link>
            </div>

            <!-- Column 3: Featured Software Cards -->
            <div class="mega-featured-col">
              <router-link to="/solutions/promed" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb light-thumb">
                  <img src="/images/products/logos/promed.jpg" alt="Promed" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>Promed</strong>
                    <span class="mega-new-tag">NEW</span>
                  </div>
                  <p>Gestion médicale, cartographie des pathologies et visites HSE.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>

              <router-link to="/solutions/boostcamp" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb">
                  <img src="/images/products/logos/boostcamp-app.png" alt="BoostCamp" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>BoostCamp</strong>
                  </div>
                  <p>ERP camp de vie, planning Gantt, voyages JMP et assistant IA.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>

              <router-link to="/solutions/syspoint" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb light-thumb">
                  <img src="/images/products/logos/syspoint.png" alt="SysPoint" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>SysPoint</strong>
                  </div>
                  <p>Pointage biométrique, suivi visiteurs et contrôle d'accès portes.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>
            </div>
          </div>
        </div>
      </transition>

      <!-- Full-Width Mega-Menu: Nos Pôles -->
      <transition name="mega-fade">
        <div
          v-if="activeMegaMenu === 'poles'"
          class="solutions-mega-menu"
          @mouseenter="cancelCloseMega"
          @mouseleave="scheduleCloseMega"
        >
          <div class="mega-menu-inner">
            <!-- Column 1: Pôles Techniques -->
            <div class="mega-col">
              <div class="mega-col-title">CONCEPTION SUR-MESURE</div>

              <div class="mega-group">
                <span class="mega-group-label">PÔLES TECHNIQUES</span>
                <router-link to="/poles/hardware" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">developer_board</span>
                  <span>Pôle Hardware</span>
                </router-link>
                <router-link to="/poles/software" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">code</span>
                  <span>Pôle Software</span>
                </router-link>
                <router-link to="/poles/drones" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">flight_takeoff</span>
                  <span>Pôle Drones</span>
                </router-link>
              </div>

              <div class="mega-group">
                <span class="mega-group-label">INNOVATION &amp; EVENTS</span>
                <router-link to="/poles/recherche" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">science</span>
                  <span>Recherche &amp; R&amp;D</span>
                  <span class="mega-new-tag">IA</span>
                </router-link>
                <router-link to="/poles/events" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">celebration</span>
                  <span>Pôle Events</span>
                </router-link>
              </div>

              <router-link to="/#poles" class="mega-all-link" @click="closeMenus">
                VOIR TOUS LES PÔLES
              </router-link>
            </div>

            <!-- Column 2: Domaines d'intervention -->
            <div class="mega-col">
              <div class="mega-col-title">SECTEURS</div>

              <div class="mega-group">
                <span class="mega-group-label">DOMAINES D'INTERVENTION</span>
                <router-link to="/#cas-usage" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">precision_manufacturing</span>
                  <span>Mines &amp; Extraction</span>
                </router-link>
                <router-link to="/#cas-usage" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">bolt</span>
                  <span>Énergie &amp; Smart Grid</span>
                </router-link>
                <router-link to="/#cas-usage" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">shield</span>
                  <span>Sécurité &amp; Industrie</span>
                </router-link>
                <router-link to="/#cas-usage" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">local_hospital</span>
                  <span>Santé &amp; HSE</span>
                </router-link>
                <router-link to="/#cas-usage" class="mega-item" @click="closeMenus">
                  <span class="material-symbols-outlined mega-item-icon">local_shipping</span>
                  <span>Pétrole, Gaz &amp; Flottes</span>
                </router-link>
              </div>

              <router-link to="/#cas-usage" class="mega-all-link" @click="closeMenus">
                TOUS LES CAS D'USAGE
              </router-link>
            </div>

            <!-- Column 3: 3 Featured Pole Cards -->
            <div class="mega-featured-col">
              <router-link to="/poles/hardware" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb light-thumb">
                  <img src="/images/poles/hardware-board.png" alt="Pôle Hardware" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>Pôle Hardware &amp; IoT</strong>
                  </div>
                  <p>Conception sur-mesure : électronique embarquée, PCB, capteurs IoT et devices.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>

              <router-link to="/poles/software" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb cover-thumb">
                  <img src="/images/products/boostcamp/dashboard.jpg" alt="Pôle Software" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>Pôle Software</strong>
                  </div>
                  <p>Applications web, mobiles et suites logicielles sur-mesure.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>

              <router-link to="/poles/drones" class="mega-feature-card" @click="closeMenus">
                <div class="mega-feature-thumb light-thumb">
                  <img src="/images/poles/drone-cutout.png" alt="Pôle Drones" />
                </div>
                <div class="mega-feature-info">
                  <div class="mega-feature-head">
                    <strong>Pôle Drones</strong>
                  </div>
                  <p>Cartographie 4K, inspection industrielle et configurations drones sur-mesure.</p>
                </div>
                <span class="material-symbols-outlined mega-feature-chevron">chevron_right</span>
              </router-link>
            </div>
          </div>
        </div>
      </transition>
    </header>
  </div>
</template>

<script>
import { authStore } from '../stores/auth'

export default {
  name: 'NavBar',
  data() {
    return {
      isScrolled: false,
      mobileMenuOpen: false,
      mobilePolesOpen: false,
      mobileSolutionsOpen: false,
      activeMegaMenu: null,
      closeTimer: null
    }
  },
  computed: {
    isHome() {
      return this.$route.path === '/'
    },
    currentUser() {
      return authStore.user
    },
    licenseCount() {
      return authStore.licenses.length
    }
  },
  watch: {
    '$route.fullPath'() {
      this.closeMenus()
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
    if (this.closeTimer) clearTimeout(this.closeTimer)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 50
    },
    openMega(name) {
      this.cancelCloseMega()
      this.activeMegaMenu = name
    },
    toggleMega(name) {
      this.cancelCloseMega()
      this.activeMegaMenu = this.activeMegaMenu === name ? null : name
    },
    scheduleCloseMega() {
      this.cancelCloseMega()
      this.closeTimer = setTimeout(() => {
        this.activeMegaMenu = null
      }, 130)
    },
    cancelCloseMega() {
      if (this.closeTimer) {
        clearTimeout(this.closeTimer)
        this.closeTimer = null
      }
    },
    closeMegaImmediately() {
      this.cancelCloseMega()
      this.activeMegaMenu = null
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
      if (!this.mobileMenuOpen) {
        this.mobilePolesOpen = false
        this.mobileSolutionsOpen = false
      }
      document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : ''
    },
    toggleMobilePoles() {
      this.mobilePolesOpen = !this.mobilePolesOpen
    },
    toggleMobileSolutions() {
      this.mobileSolutionsOpen = !this.mobileSolutionsOpen
    },
    closeMenus() {
      this.cancelCloseMega()
      this.activeMegaMenu = null
      this.mobileMenuOpen = false
      this.mobilePolesOpen = false
      this.mobileSolutionsOpen = false
      document.body.style.overflow = ''
    }
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.1rem 0;
  transition: background-color 0.35s ease, padding 0.35s ease, box-shadow 0.35s ease;
  background: var(--waymo-light);
}

.navbar-home-transparent {
  background: transparent;
}

.navbar-home-transparent .nav-link {
  color: #ffffff;
}

.navbar-scrolled {
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  padding: 0.85rem 0;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.06);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar-logo img {
  height: 28px;
  width: auto;
  transition: filter 0.3s ease;
}

.navbar-nav {
  display: flex;
  align-items: center;
  gap: 2.75rem;
}

.nav-link {
  color: var(--waymo-text-dark);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  transition: opacity 0.25s ease, color 0.25s ease;
  letter-spacing: -0.01em;
}

.nav-link:hover,
.nav-link.trigger-open {
  color: #007d82;
}

.navbar-home-transparent .nav-link:hover {
  color: #ffffff;
  opacity: 0.8;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
}

.nav-dropdown-trigger {
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.65rem 0;
}

.dropdown-arrow {
  font-size: 1.15rem;
  transition: transform 0.25s ease;
}

.dropdown-arrow.rotate {
  transform: rotate(180deg);
}

/* Full-width Mega Menu (Arduino style) */
.solutions-mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #eff3f5;
  border-top: 1px solid #dbe3e7;
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.14);
  z-index: 999;
}

.mega-menu-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2.25rem 6% 2.5rem;
  display: grid;
  grid-template-columns: 0.95fr 0.95fr 1.55fr;
  gap: 2.75rem;
  align-items: start;
}

.mega-col {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.mega-col-title {
  font-family: var(--font-heading);
  font-size: 0.86rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #1e293b;
}

.mega-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.mega-group-label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #64748b;
  padding-bottom: 0.45rem;
  margin-bottom: 0.25rem;
  border-bottom: 1px solid #d5dfe4;
}

.mega-item {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.38rem 0.5rem;
  margin: 0 -0.5rem;
  border-radius: 8px;
  text-decoration: none;
  color: #1e293b;
  font-size: 0.9rem;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mega-item:hover {
  background: rgba(255, 255, 255, 0.85);
  color: #007d82;
}

.mega-item-icon {
  font-size: 1.1rem;
  color: #64748b;
}

.mega-item:hover .mega-item-icon {
  color: #007d82;
}

.mega-new-tag {
  display: inline-block;
  padding: 0.14rem 0.42rem;
  border-radius: 4px;
  background: #d8f3f1;
  color: #007d82;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.mega-all-link {
  display: inline-block;
  margin-top: 0.35rem;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #007d82;
  text-decoration: none;
}

.mega-all-link:hover {
  text-decoration: underline;
}

.mega-featured-col {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.mega-feature-card {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1rem 1.25rem;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: #1e293b;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.mega-feature-card:hover {
  transform: translateY(-2px);
  border-color: #b9d9dc;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
}

.mega-feature-thumb {
  width: 62px;
  height: 58px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mega-feature-thumb.light-thumb {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 6px;
}

.mega-feature-thumb.cover-thumb {
  border: 1px solid #e2e8f0;
}

.mega-feature-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.mega-feature-thumb.cover-thumb img {
  object-fit: cover;
}

.mega-feature-info {
  flex: 1;
  min-width: 0;
}

.mega-feature-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.mega-feature-head strong {
  font-family: var(--font-heading);
  font-size: 0.98rem;
  color: #0f172a;
}

.mega-feature-info p {
  font-size: 0.82rem;
  line-height: 1.45;
  color: #64748b;
  margin: 0;
}

.mega-feature-chevron {
  color: #64748b;
  font-size: 1.2rem;
  transition: transform 0.2s ease, color 0.2s ease;
}

.mega-feature-card:hover .mega-feature-chevron {
  color: #007d82;
  transform: translateX(3px);
}

.mega-fade-enter-active,
.mega-fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.mega-fade-enter-from,
.mega-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.nav-login-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.58rem 1.25rem;
  border-radius: 9999px;
  background: var(--waymo-blue);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 700;
  transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease;
  white-space: nowrap;
}

.nav-login-btn .material-symbols-outlined {
  font-size: 1.15rem;
}

.nav-login-btn:hover {
  transform: translateY(-1px);
  opacity: 0.92;
}

.nav-cloud-divider {
  width: 1px;
  height: 24px;
  background: rgba(100, 116, 139, 0.35);
  flex-shrink: 0;
}

.navbar-home-transparent .nav-cloud-divider {
  background: rgba(255, 255, 255, 0.32);
}

.nav-cloud-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.52rem 1.05rem;
  border-radius: 10px;
  background: #eaf4f5;
  color: #1e293b;
  text-decoration: none;
  font-family: var(--font-heading);
  font-size: 0.92rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  white-space: nowrap;
}

.nav-cloud-btn:hover {
  background: #d8ecee;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 125, 130, 0.14);
}

.nav-cloud-icon {
  width: 24px;
  height: 18px;
  color: #007d82;
  flex-shrink: 0;
}

.mobile-cloud-link {
  color: #007d82 !important;
  font-weight: 700;
}

.nav-lic-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9999px;
  background: #ffffff;
  color: #0f172a;
  font-size: 0.68rem;
  font-weight: 800;
}

.mobile-login-link {
  color: var(--waymo-blue);
}
.nav-cta-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--waymo-blue);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: transform 0.3s;
}

.nav-cta-circle:hover {
  transform: scale(1.1);
}

.mobile-toggle-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 30px;
  height: 30px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 1100;
}

.bar {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--waymo-text-dark);
  transition: all 0.3s ease;
}

.toggle-white .bar {
  background: #ffffff;
}

.toggle-active .bar:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); background: var(--waymo-text-dark); }
.toggle-active .bar:nth-child(2) { opacity: 0; }
.toggle-active .bar:nth-child(3) { transform: rotate(-45deg) translate(6px, -6px); background: var(--waymo-text-dark); }

/* Mobile Menu Styles */
.mobile-menu {
  position: fixed;
  inset: 0;
  background: #ffffff;
  z-index: 1050;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.menu-open {
  transform: translateX(0);
}

.mobile-menu-header {
  height: 80px;
  padding: 0 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mobile-close-btn {
  width: 44px;
  height: 44px;
  border: none;
  background: transparent;
  color: var(--waymo-text-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mobile-menu-body {
  flex: 1;
  padding: 3rem 6%;
  overflow-y: auto;
}

.menu-links-waymo {
  display: flex;
  flex-direction: column;
  gap: 2.1rem;
}

.menu-link-waymo {
  text-decoration: none;
  font-size: 2.35rem;
  font-weight: 700;
  color: var(--waymo-text-dark);
  font-family: var(--font-heading);
}

.mobile-dropdown {
  display: flex;
  flex-direction: column;
}

.mobile-dropdown-trigger {
  background: transparent;
  border: none;
  padding: 0;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.mobile-dropdown-arrow {
  font-size: 2.25rem;
  transition: transform 0.3s ease;
}

.mobile-dropdown-arrow.rotate {
  transform: rotate(180deg);
}

.mobile-sub-menu {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease, margin-top 0.3s ease;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mobile-sub-menu.show {
  max-height: 460px;
  margin-top: 1.1rem;
}

.mobile-sub-link {
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 600;
  color: #475569;
  font-family: var(--font-heading);
  transition: color 0.2s ease;
}

.mobile-sub-all {
  color: #007d82;
}

.mobile-sub-link.router-link-active,
.mobile-sub-link:hover {
  color: var(--waymo-blue);
}

@media (max-width: 1024px) {
  .navbar-nav,
  .solutions-mega-menu { display: none; }
  .mobile-toggle-btn { display: flex; }
}

@media (max-width: 640px) {
  .navbar {
    height: 68px;
  }
  .navbar-container {
    padding: 0 1.25rem;
  }
  .navbar-logo img {
    height: 28px;
  }
  .mobile-menu-header {
    height: 68px;
    padding: 0 1.25rem;
  }
  .mobile-menu-body {
    padding: 1.5rem 1.25rem 3rem;
  }
  .menu-links-waymo {
    gap: 1.25rem;
  }
  .menu-link-waymo {
    font-size: 1.45rem;
  }
  .mobile-dropdown-arrow {
    font-size: 1.65rem;
  }
  .mobile-sub-menu {
    gap: 0.7rem;
    padding-left: 0.9rem;
  }
  .mobile-sub-menu.show {
    margin-top: 0.7rem;
  }
  .mobile-sub-link {
    font-size: 1rem;
  }
}
</style>