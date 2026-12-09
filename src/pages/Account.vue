<template>
  <div class="account-page">
    <section class="account-header">
      <div class="container account-header-inner">
        <div>
          <span class="acc-eyebrow">Espace Client TechRoot</span>
          <h1>Bonjour, {{ authStore.user?.name || 'Client' }}</h1>
          <p v-if="authStore.user">{{ authStore.user.company }} • {{ authStore.user.email }}</p>
        </div>

        <div class="account-header-actions">
          <router-link to="/licence" class="acc-btn-primary">
            <span class="material-symbols-outlined">add_shopping_cart</span>
            <span>Acheter une licence</span>
          </router-link>
          <button type="button" class="acc-btn-logout" @click="handleLogout">
            Se déconnecter
          </button>
        </div>
      </div>
    </section>

    <section class="account-content">
      <div class="container">
        <div v-if="justActivated" class="activation-banner">
          <span class="material-symbols-outlined">check_circle</span>
          <div>
            <strong>Licence activée avec succès !</strong>
            <span>Votre clé de licence est prête ci-dessous et utilisable dès maintenant dans votre application.</span>
          </div>
        </div>

        <div class="acc-section-head">
          <h2>Mes licences actives ({{ authStore.licenses.length }})</h2>
          <router-link to="/licence" class="acc-inline-link">+ Nouvelle licence</router-link>
        </div>

        <div v-if="authStore.licenses.length" class="licenses-grid">
          <div v-for="lic in authStore.licenses" :key="lic.id" class="license-card">
            <div class="lic-top">
              <div class="lic-brand">
                <img :src="lic.productLogo" :alt="lic.productName" />
                <div>
                  <h3>{{ lic.productName }}</h3>
                  <span>Édition {{ lic.edition }}</span>
                </div>
              </div>
              <span class="lic-status-pill">{{ lic.status }}</span>
            </div>

            <div class="lic-key-box">
              <div>
                <small>CLÉ DE LICENCE</small>
                <code>{{ lic.licenseKey }}</code>
              </div>
              <button type="button" class="copy-key-btn" @click="copyKey(lic.licenseKey)">
                <span class="material-symbols-outlined">{{ copiedKey === lic.licenseKey ? 'check' : 'content_copy' }}</span>
                <span>{{ copiedKey === lic.licenseKey ? 'Copiée' : 'Copier' }}</span>
              </button>
            </div>

            <div class="lic-meta-row">
              <span><strong>{{ lic.seats }}</strong> poste(s)</span>
              <span>•</span>
              <span>{{ lic.billing }}</span>
              <span>•</span>
              <span>{{ lic.totalFcfa }}</span>
              <span>•</span>
              <span>Activée le {{ lic.createdAt }}</span>
            </div>

            <div class="lic-card-actions">
              <a
                v-if="getLatestDownload(lic.productSlug)"
                :href="getLatestDownload(lic.productSlug).url"
                :download="getLatestDownload(lic.productSlug).fileName"
                class="lic-action-btn solid"
              >
                Télécharger (.exe)
              </a>
              <router-link :to="'/solutions/' + lic.productSlug" class="lic-action-btn">
                Versions &amp; Détails
              </router-link>
            </div>
          </div>
        </div>

        <div v-else class="empty-licenses">
          <span class="material-symbols-outlined">vpn_key</span>
          <h3>Aucune licence active pour le moment</h3>
          <p>Choisissez une solution TechRoot (BoostCamp, Promed, SysPoint, FuelTrack, Finira, ProdTrack) et activez votre licence en ligne.</p>
          <router-link to="/licence" class="acc-btn-primary">
            Acheter ma première licence
          </router-link>
        </div>

        <!-- Quick Catalog -->
        <div class="acc-catalog-block">
          <div class="acc-section-head">
            <h2>Activer une autre solution TechRoot</h2>
          </div>

          <div class="acc-catalog-grid">
            <router-link
              v-for="p in products"
              :key="p.slug"
              :to="'/licence?product=' + p.slug"
              class="acc-catalog-card"
            >
              <div class="cat-logo" :class="{ 'light-bg': p.logoDarkBg }">
                <img :src="p.logo" :alt="p.name" />
              </div>
              <div class="cat-info">
                <strong>{{ p.name }}</strong>
                <small>{{ p.shortDesc }}</small>
              </div>
              <span class="cat-buy">Licence →</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import { authStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const copiedKey = ref('')

const justActivated = computed(() => route.query.activated === '1')

onMounted(() => {
  if (!authStore.user) {
    router.replace('/connexion?redirect=/compte')
  }
})

const getLatestDownload = (slug) => {
  const p = products.find((item) => item.slug === slug)
  return p?.downloads?.[0] || null
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}

const copyKey = async (key) => {
  try {
    await navigator.clipboard.writeText(key)
    copiedKey.value = key
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = ''
    }, 2000)
  } catch {
    copiedKey.value = key
  }
}
</script>

<style scoped>
.account-page {
  background: #f4f7f8;
  min-height: 100vh;
}

.account-header {
  background: #10161e;
  color: #ffffff;
  padding: 124px 0 48px;
}

.account-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.acc-eyebrow {
  display: inline-block;
  color: #5eead4;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
}

.account-header h1 {
  font-family: var(--font-heading);
  font-size: clamp(1.9rem, 3.2vw, 2.6rem);
  color: #ffffff;
  margin-bottom: 0.35rem;
}

.account-header p {
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.95rem;
}

.account-header-actions {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.acc-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.65rem;
  border-radius: 9999px;
  background: #2bbcc0;
  color: #0f172a;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: background-color 0.2s ease;
}

.acc-btn-primary:hover {
  background: #3dd3d7;
}

.acc-btn-logout {
  padding: 0.78rem 1.4rem;
  border-radius: 9999px;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  background: transparent;
  color: #ffffff;
  font-family: var(--font-main);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.acc-btn-logout:hover {
  background: rgba(255, 255, 255, 0.1);
}

.account-content {
  padding: 48px 0 84px;
}

.activation-banner {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.1rem 1.35rem;
  border-radius: 10px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  margin-bottom: 2rem;
}

.activation-banner strong {
  display: block;
  margin-bottom: 0.15rem;
}

.activation-banner span {
  font-size: 0.9rem;
}

.acc-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #d5e0e5;
}

.acc-section-head h2 {
  font-size: 1.45rem;
  color: #0f172a;
}

.acc-inline-link {
  color: #007d82;
  font-weight: 700;
  text-decoration: none;
  font-size: 0.88rem;
}

.licenses-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 3.5rem;
}

.license-card {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.lic-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lic-brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.lic-brand img {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: contain;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 4px;
}

.lic-brand h3 {
  font-size: 1.15rem;
  color: #0f172a;
}

.lic-brand span {
  font-size: 0.82rem;
  color: #007d82;
  font-weight: 600;
}

.lic-status-pill {
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
  background: #dcfce7;
  color: #166534;
  font-size: 0.74rem;
  font-weight: 700;
}

.lic-key-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
}

.lic-key-box small {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #64748b;
  margin-bottom: 0.2rem;
}

.lic-key-box code {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 0.94rem;
  font-weight: 700;
  color: #0f172a;
}

.copy-key-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.85rem;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #1e293b;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.copy-key-btn .material-symbols-outlined {
  font-size: 1rem;
}

.lic-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.82rem;
  color: #64748b;
}

.lic-card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.lic-action-btn.solid {
  background: #007d82;
  color: #ffffff;
}

.lic-action-btn {
  display: inline-block;
  padding: 0.62rem 1.35rem;
  border-radius: 9999px;
  border: 1.5px solid #007d82;
  color: #007d82;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.lic-action-btn:hover {
  background: #007d82;
  color: #ffffff;
}

.empty-licenses {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  padding: 3.5rem 2rem;
  text-align: center;
  margin-bottom: 3.5rem;
}

.empty-licenses .material-symbols-outlined {
  font-size: 2.8rem;
  color: #007d82;
  margin-bottom: 0.75rem;
}

.empty-licenses h3 {
  font-size: 1.35rem;
  color: #0f172a;
  margin-bottom: 0.5rem;
}

.empty-licenses p {
  color: #64748b;
  max-width: 520px;
  margin: 0 auto 1.75rem;
}

.acc-catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;
}

.acc-catalog-card {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1rem 1.15rem;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.acc-catalog-card:hover {
  border-color: #007d82;
  transform: translateY(-2px);
}

.cat-logo {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cat-logo.light-bg {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 5px;
}

.cat-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cat-info {
  flex: 1;
  min-width: 0;
}

.cat-info strong {
  display: block;
  font-size: 0.98rem;
  color: #0f172a;
}

.cat-info small {
  font-size: 0.78rem;
  color: #64748b;
}

.cat-buy {
  font-size: 0.78rem;
  font-weight: 700;
  color: #007d82;
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .licenses-grid,
  .acc-catalog-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .account-hero {
    padding: 100px 0 36px;
  }
  .account-hero-inner {
    flex-direction: column;
    align-items: flex-start;
  }
  .license-key-box {
    flex-wrap: wrap;
  }
  .license-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>