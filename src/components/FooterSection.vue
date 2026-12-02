<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <!-- Brand Column -->
        <div class="footer-brand">
          <router-link to="/" class="footer-logo-badge" aria-label="TechRoot Group — Accueil">
            <img src="/images/logo.png" alt="TechRoot Group" />
          </router-link>

          <p class="footer-tagline">
            Ingénierie Hardware, Software, IoT &amp; Drones conçue sur-mesure en Afrique.
          </p>

          <div class="footer-social">
            <a href="https://www.linkedin.com" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.28 8.22C14.37 8.22 13.52 9.27 13.05 10.02V8.5H9.67C9.72 9.48 9.67 19.5 9.67 19.5H13.05V13.36C13.05 13.02 13.07 12.69 13.17 12.45C13.44 11.78 14.06 11.09 15.1 11.09C16.46 11.09 17.06 12.13 17.06 13.65V19.5H20.44V13.02Z"/>
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener" class="social-btn" aria-label="X">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener" class="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Solutions Column -->
        <div class="footer-col">
          <h4>Solutions</h4>
          <router-link to="/solutions/promed">Promed</router-link>
          <router-link to="/solutions/boostcamp">BoostCamp</router-link>
          <router-link to="/solutions/syspoint">SysPoint</router-link>
          <router-link to="/solutions/fulltrack">FullTrack</router-link>
          <router-link to="/solutions/finira">Finira</router-link>
          <router-link to="/solutions/prodtrack">ProdTrack</router-link>
        </div>

        <!-- Pôles Column -->
        <div class="footer-col">
          <h4>Nos Pôles</h4>
          <router-link to="/poles/hardware">Pôle Hardware</router-link>
          <router-link to="/poles/software">Pôle Software</router-link>
          <router-link to="/poles/drones">Pôle Drones</router-link>
          <router-link to="/poles/events">Pôle Events</router-link>
          <router-link to="/poles/recherche">Recherche &amp; R&amp;D</router-link>
        </div>

        <!-- Accès & Entreprise Column -->
        <div class="footer-col">
          <h4>Accès &amp; Groupe</h4>
          <router-link to="/cloud" class="cloud-footer-link">TechRoot Cloud</router-link>
          <router-link to="/licence">Acheter une licence</router-link>
          <router-link to="/connexion">Se connecter</router-link>
          <router-link to="/a-propos">À propos</router-link>
          <router-link to="/contact">Contact</router-link>
        </div>

        <!-- Contact Column -->
        <div class="footer-col footer-contact">
          <h4>Contact</h4>
          <div class="contact-line">
            <span class="material-symbols-outlined">location_on</span>
            <span>Songon Kassemblé, Cité Promogim<br/>Abidjan, Côte d'Ivoire</span>
          </div>
          <a href="mailto:info@techrootgroup.io" class="contact-line">
            <span class="material-symbols-outlined">mail</span>
            <span>info@techrootgroup.io</span>
          </a>
          <a href="tel:+2250787180456" class="contact-line">
            <span class="material-symbols-outlined">call</span>
            <span>+225 07 87 18 04 56</span>
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} TechRoot Group. Tous droits réservés.</p>

        <div class="footer-legal">
          <router-link to="/mentions-legales">Mentions légales</router-link>
          <router-link to="/politique-confidentialite">Confidentialité</router-link>
          <button type="button" class="top-btn" @click="scrollToTop">
            <span>Haut de page</span>
            <span class="material-symbols-outlined">north</span>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.site-footer {
  background: #0d131a;
  color: #cbd5e1;
  padding: 4.5rem 0 2.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.footer-top {
  display: grid;
  grid-template-columns: 1.45fr 0.85fr 0.9fr 0.95fr 1.2fr;
  gap: 2.75rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.09);
}

.footer-logo-badge {
  display: inline-flex;
  align-items: center;
  background: #ffffff;
  padding: 7px 14px;
  border-radius: 10px;
  margin-bottom: 1.15rem;
  text-decoration: none;
}

.footer-logo-badge img {
  height: 28px;
  width: auto;
  display: block;
}

.footer-tagline {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #94a3b8;
  max-width: 280px;
  margin-bottom: 1.35rem;
}

.footer-social {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.social-btn {
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e2e8f0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.social-btn svg {
  width: 15px;
  height: 15px;
}

.social-btn:hover {
  background: #007d82;
  border-color: #007d82;
  color: #ffffff;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.footer-col h4 {
  font-family: var(--font-heading);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #ffffff;
  margin-bottom: 0.45rem;
}

.footer-col a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.footer-col a:hover {
  color: #ffffff;
}

.cloud-footer-link {
  color: #5eead4 !important;
  font-weight: 600;
}

.cloud-footer-link:hover {
  color: #ffffff !important;
}

.contact-line {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.88rem;
  line-height: 1.5;
  color: #94a3b8;
  text-decoration: none;
}

.contact-line .material-symbols-outlined {
  font-size: 1.1rem;
  color: var(--waymo-blue);
  margin-top: 0.12rem;
  flex-shrink: 0;
}

a.contact-line:hover {
  color: #ffffff;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-top: 1.75rem;
  font-size: 0.84rem;
  color: #64748b;
  flex-wrap: wrap;
}

.footer-legal {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.footer-legal a {
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-legal a:hover {
  color: #ffffff;
}

.top-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 9999px;
  padding: 0.35rem 0.85rem;
  color: #e2e8f0;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.top-btn .material-symbols-outlined {
  font-size: 0.95rem;
}

.top-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.25);
}

@media (max-width: 1120px) {
  .footer-top {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.25rem;
  }
  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  .site-footer {
    padding: 3.5rem 0 2rem;
  }
  .footer-top {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  .footer-contact {
    grid-column: 1 / -1;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>