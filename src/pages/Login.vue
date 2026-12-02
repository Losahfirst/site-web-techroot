<template>
  <div class="auth-page">
    <div class="auth-split">
      <!-- Left Brand Panel -->
      <div class="auth-brand-panel">
        <div class="auth-brand-inner">
          <span class="auth-eyebrow">Espace Client TechRoot</span>
          <h1>Un seul compte pour toutes vos solutions</h1>
          <p>
            Connectez-vous pour gérer vos licences actives, télécharger les mises à jour Windows &amp; Tablette et activer de nouveaux logiciels en quelques clics.
          </p>

          <div class="auth-products-strip">
            <div v-for="p in products" :key="p.slug" class="auth-prod-pill">
              <img :src="p.logo" :alt="p.name" :class="{ 'light-bg': p.logoDarkBg }" />
              <span>{{ p.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Auth Form Panel -->
      <div class="auth-form-panel">
        <div class="auth-card">
          <div class="auth-tabs">
            <button type="button" :class="{ active: mode === 'login' }" @click="mode = 'login'">
              Se connecter
            </button>
            <button type="button" :class="{ active: mode === 'register' }" @click="mode = 'register'">
              Créer un compte
            </button>
          </div>

          <h2>{{ mode === 'login' ? 'Connexion à votre compte' : 'Créer un compte TechRoot' }}</h2>
          <p class="auth-card-sub">
            {{ mode === 'login' ? 'Accédez à vos licences, factures et téléchargements.' : 'Démarrez et activez votre première licence en quelques instants.' }}
          </p>

          <form @submit.prevent="handleSubmit" class="auth-form">
            <template v-if="mode === 'register'">
              <div class="field-group">
                <label for="auth-name">Nom complet</label>
                <input id="auth-name" v-model="form.name" type="text" placeholder="Ex. Konan Kouadio" required />
              </div>

              <div class="field-group">
                <label for="auth-company">Entreprise / Organisation</label>
                <input id="auth-company" v-model="form.company" type="text" placeholder="Ex. Fortuna Mining CI" required />
              </div>
            </template>

            <div class="field-group">
              <label for="auth-email">Adresse email professionnelle</label>
              <input id="auth-email" v-model="form.email" type="email" placeholder="vous@entreprise.com" required />
            </div>

            <div class="field-group">
              <label for="auth-password">Mot de passe</label>
              <input id="auth-password" v-model="form.password" type="password" placeholder="••••••••" minlength="4" required />
            </div>

            <button type="submit" class="auth-submit-btn">
              {{ mode === 'login' ? 'Se connecter' : 'Créer mon compte' }}
            </button>
          </form>

          <div class="auth-divider"><span>ou</span></div>

          <button type="button" class="auth-demo-btn" @click="loginDemo">
            <span class="material-symbols-outlined">bolt</span>
            <span>Accès rapide compte démo</span>
          </button>

          <p class="auth-footer-note">
            Vous souhaitez acheter une licence directement ?
            <router-link to="/licence">Commander une licence →</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import { authStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()

const mode = ref(route.query.mode === 'register' ? 'register' : 'login')
const form = ref({
  name: '',
  company: '',
  email: '',
  password: ''
})

const redirectTarget = () => {
  const target = route.query.redirect
  return typeof target === 'string' && target.startsWith('/') ? target : '/compte'
}

onMounted(() => {
  if (authStore.user) {
    router.replace(redirectTarget())
  }
})

const handleSubmit = () => {
  if (mode.value === 'register') {
    authStore.register(form.value)
  } else {
    authStore.login(form.value)
  }
  router.push(redirectTarget())
}

const loginDemo = () => {
  authStore.login({
    name: 'Administrateur TechRoot',
    company: 'TechRoot Demo CI',
    email: 'demo@techrootgroup.io'
  })
  router.push(redirectTarget())
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  padding-top: 74px;
  background: #f4f7f8;
  display: flex;
}

.auth-split {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  width: 100%;
}

.auth-brand-panel {
  background: linear-gradient(135deg, #0d1b2a 0%, #0f3d56 55%, #007d82 100%);
  color: #ffffff;
  padding: 4.5rem 8%;
  display: flex;
  align-items: center;
}

.auth-brand-inner {
  max-width: 500px;
}

.auth-eyebrow {
  display: inline-block;
  color: #5eead4;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1rem;
}

.auth-brand-inner h1 {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 3.2vw, 2.8rem);
  line-height: 1.15;
  color: #ffffff;
  margin-bottom: 1.15rem;
}

.auth-brand-inner p {
  font-size: 1rem;
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.82);
  margin-bottom: 2.25rem;
}

.auth-products-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.auth-prod-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 0.82rem;
  font-weight: 600;
}

.auth-prod-pill img {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  object-fit: contain;
}

.auth-prod-pill img.light-bg {
  background: #ffffff;
  padding: 2px;
}

.auth-form-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 6%;
  background: #ffffff;
}

.auth-card {
  width: 100%;
  max-width: 440px;
}

.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #f1f5f9;
  padding: 4px;
  border-radius: 10px;
  margin-bottom: 1.75rem;
}

.auth-tabs button {
  border: none;
  background: transparent;
  padding: 0.65rem;
  border-radius: 7px;
  font-family: var(--font-main);
  font-size: 0.88rem;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s ease;
}

.auth-tabs button.active {
  background: #ffffff;
  color: #007d82;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}

.auth-card h2 {
  font-family: var(--font-heading);
  font-size: 1.65rem;
  color: #0f172a;
  margin-bottom: 0.4rem;
}

.auth-card-sub {
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 1.75rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-group label {
  font-size: 0.84rem;
  font-weight: 600;
  color: #334155;
}

.field-group input {
  padding: 0.78rem 1rem;
  border-radius: 8px;
  border: 1.5px solid #cbd5e1;
  font-family: var(--font-main);
  font-size: 0.95rem;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s ease;
}

.field-group input:focus {
  border-color: #007d82;
}

.auth-submit-btn {
  margin-top: 0.35rem;
  padding: 0.88rem 1.5rem;
  border-radius: 9999px;
  border: none;
  background: #007d82;
  color: #ffffff;
  font-family: var(--font-main);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.auth-submit-btn:hover {
  background: #006468;
}

.auth-divider {
  position: relative;
  text-align: center;
  margin: 1.35rem 0;
}

.auth-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #e2e8f0;
}

.auth-divider span {
  position: relative;
  background: #ffffff;
  padding: 0 0.75rem;
  font-size: 0.8rem;
  color: #94a3b8;
}

.auth-demo-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.78rem 1.25rem;
  border-radius: 9999px;
  border: 1.5px solid #cbd5e1;
  background: #f8fafc;
  color: #1e293b;
  font-family: var(--font-main);
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.auth-demo-btn:hover {
  border-color: #007d82;
  background: #f0f9f9;
  color: #007d82;
}

.auth-footer-note {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.85rem;
  color: #64748b;
}

.auth-footer-note a {
  color: #007d82;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 960px) {
  .auth-split {
    grid-template-columns: 1fr;
  }
  .auth-brand-panel {
    padding: 3rem 6%;
  }
}
</style>