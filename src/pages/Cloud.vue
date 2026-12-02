<template>
  <div class="cloud-page">
    <section class="cloud-hero">
      <div class="container cloud-hero-grid">
        <div class="cloud-copy">
          <h1>TechRoot <span class="accent">Cloud</span></h1>
          <p class="cloud-sub">
            Accès distant à vos logiciels SaaS et données hébergées.
          </p>

          <div class="cloud-apps-mini">
            <span v-for="app in saasApps" :key="app.slug" class="mini-app-chip">
              <img :src="app.logo" :alt="app.name" :class="{ 'dark-logo-bg': app.logoDarkBg }" />
              <span>{{ app.name }}</span>
            </span>
          </div>
        </div>

        <div class="cloud-login-card">
          <h2>Connexion Cloud</h2>

          <form @submit.prevent="handleCloudLogin" class="cloud-form">
            <div class="field">
              <label for="cloud-workspace">Espace</label>
              <input
                id="cloud-workspace"
                v-model="form.workspace"
                type="text"
                placeholder="ex : mon-espace"
                required
              />
            </div>

            <div class="field">
              <label for="cloud-email">Email</label>
              <input
                id="cloud-email"
                v-model="form.email"
                type="email"
                placeholder="nom@domaine.com"
                required
              />
            </div>

            <div class="field">
              <label for="cloud-password">Mot de passe</label>
              <input
                id="cloud-password"
                v-model="form.password"
                type="password"
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" class="cloud-submit-btn">
              <span>Accéder</span>
              <span class="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div v-if="statusMessage" class="cloud-status">
            <span class="material-symbols-outlined">info</span>
            <span>{{ statusMessage }}</span>
          </div>

          <div class="card-foot">
            <span>Pas encore d'accès ?</span>
            <router-link to="/contact">Activer le Cloud →</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { products } from '../data/products'

const saasApps = products

const form = reactive({
  workspace: '',
  email: '',
  password: ''
})

const statusMessage = ref('')

const handleCloudLogin = () => {
  statusMessage.value = `Espace "${form.workspace}" en attente de provisionnement serveur. Contactez le support TechRoot pour l'activation.`
}
</script>

<style scoped>
.cloud-page {
  background: #0b131d;
  min-height: calc(100vh - 76px);
}

.cloud-hero {
  background: linear-gradient(115deg, #0b131d 0%, #141c27 58%, #0d3b42 100%);
  color: #ffffff;
  padding: 140px 0 96px;
  min-height: calc(100vh - 76px);
  display: flex;
  align-items: center;
}

.cloud-hero-grid {
  display: grid;
  grid-template-columns: 1fr 440px;
  gap: 4rem;
  align-items: center;
}

.cloud-copy h1 {
  font-family: var(--font-heading);
  font-size: clamp(2.5rem, 4.8vw, 4rem);
  line-height: 1.08;
  color: #ffffff;
  margin-bottom: 1rem;
}

.cloud-copy .accent {
  color: #007d82;
}

.cloud-sub {
  font-size: 1.15rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.8);
  max-width: 460px;
  margin-bottom: 2rem;
}

.cloud-apps-mini {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.mini-app-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
  font-size: 0.84rem;
  font-weight: 600;
}

.mini-app-chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
  border-radius: 4px;
  background: #ffffff;
  padding: 2px;
}

.mini-app-chip img.dark-logo-bg {
  background: #0f172a;
}

.cloud-login-card {
  background: #ffffff;
  color: #0f172a;
  border-radius: 18px;
  padding: 2rem;
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.38);
}

.cloud-login-card h2 {
  font-family: var(--font-heading);
  font-size: 1.45rem;
  color: #0f172a;
  margin-bottom: 1.4rem;
}

.cloud-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: 0.82rem;
  font-weight: 700;
  color: #334155;
}

.field input {
  width: 100%;
  padding: 0.75rem 0.9rem;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.92rem;
  color: #0f172a;
  background: #f8fafc;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.field input:focus {
  border-color: #007d82;
  background: #ffffff;
}

.cloud-submit-btn {
  margin-top: 0.35rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.88rem 1.25rem;
  border: none;
  border-radius: 9999px;
  background: #007d82;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.94rem;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.cloud-submit-btn:hover {
  background: #006468;
  transform: translateY(-1px);
}

.cloud-status {
  margin-top: 1rem;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  background: #eaf4f5;
  border: 1px solid #bae6fd;
  color: #0f4c52;
  font-size: 0.82rem;
  line-height: 1.45;
}

.cloud-status .material-symbols-outlined {
  font-size: 1.05rem;
  color: #007d82;
  flex-shrink: 0;
}

.card-foot {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.84rem;
  color: #64748b;
}

.card-foot a {
  color: #007d82;
  font-weight: 700;
  text-decoration: none;
}

.card-foot a:hover {
  text-decoration: underline;
}

@media (max-width: 960px) {
  .cloud-hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

@media (max-width: 640px) {
  .cloud-hero {
    padding: 112px 0 64px;
  }
}
</style>