<template>
  <div class="licence-page">
    <section class="licence-header-band">
      <div class="container">
        <span class="lic-eyebrow">Licences TechRoot</span>
        <h1>Acheter &amp; activer une licence</h1>
        <p>Sélectionnez votre solution, votre édition et activez immédiatement votre clé de licence sur votre compte.</p>
      </div>
    </section>

    <section class="licence-body">
      <div class="container licence-grid">
        <!-- Left: Configuration Steps -->
        <div class="licence-steps">
          <!-- Step 1: Choose Product -->
          <div class="lic-card">
            <div class="lic-step-head">
              <span class="step-num">1</span>
              <h2>Choisissez votre solution</h2>
            </div>

            <div class="prod-selector-grid">
              <button
                v-for="p in products"
                :key="p.slug"
                type="button"
                class="prod-select-tile"
                :class="{ active: selectedSlug === p.slug }"
                @click="selectProduct(p.slug)"
              >
                <div class="tile-logo" :class="{ 'light-bg': p.logoDarkBg }">
                  <img :src="p.logo" :alt="p.name" />
                </div>
                <div>
                  <strong>{{ p.name }}</strong>
                  <small>{{ p.category }}</small>
                </div>
              </button>
            </div>
          </div>

          <!-- Step 2: Edition, Billing & Sites/Seats -->
          <div class="lic-card" v-if="activeProduct">
            <div class="lic-step-head">
              <span class="step-num">2</span>
              <h2>Édition &amp; volume de licences</h2>
            </div>

            <div class="billing-toggle">
              <button type="button" :class="{ active: billing === 'monthly' }" @click="billing = 'monthly'">
                Mensuel
              </button>
              <button type="button" :class="{ active: billing === 'annual' }" @click="billing = 'annual'">
                Annuel <span class="save-badge">-15 %</span>
              </button>
            </div>

            <div class="editions-pick-grid">
              <button
                v-for="(ver, idx) in activeProduct.versions"
                :key="ver.name"
                type="button"
                class="edition-pick-card"
                :class="{ active: selectedEditionIdx === idx }"
                @click="selectedEditionIdx = idx"
              >
                <span class="ed-badge">{{ ver.badge }}</span>
                <strong>{{ ver.name }}</strong>
                <div class="ed-price">
                  {{ formatFcfa(getUnitMonthly(ver)) }}
                  <small>/ poste / mois</small>
                </div>
                <p>{{ ver.subtitle }}</p>
              </button>
            </div>

            <div class="seats-row">
              <label for="seats-count">Nombre de postes / sites :</label>
              <div class="seats-stepper">
                <button type="button" @click="seats = Math.max(1, seats - 1)">−</button>
                <input id="seats-count" v-model.number="seats" type="number" min="1" max="100" />
                <button type="button" @click="seats = Math.min(100, seats + 1)">+</button>
              </div>
            </div>
          </div>

          <!-- Step 3: Account & Payment -->
          <div class="lic-card">
            <div class="lic-step-head">
              <span class="step-num">3</span>
              <h2>Compte &amp; mode de paiement</h2>
            </div>

            <div v-if="authStore.user" class="connected-account-box">
              <span class="material-symbols-outlined">verified_user</span>
              <div>
                <strong>Connecté en tant que {{ authStore.user.name }}</strong>
                <small>{{ authStore.user.company }} • {{ authStore.user.email }}</small>
              </div>
              <router-link to="/compte" class="change-acc-link">Mon compte</router-link>
            </div>

            <div v-else class="inline-account-form">
              <p class="inline-acc-hint">
                Renseignez votre compte ou
                <router-link :to="'/connexion?redirect=' + encodeURIComponent(currentUrl)">connectez-vous ici</router-link> :
              </p>
              <div class="inline-fields-grid">
                <div class="field-group">
                  <label>Nom complet</label>
                  <input v-model="guest.name" type="text" placeholder="Konan Kouadio" required />
                </div>
                <div class="field-group">
                  <label>Entreprise</label>
                  <input v-model="guest.company" type="text" placeholder="Mon Entreprise" required />
                </div>
                <div class="field-group full">
                  <label>Email professionnel</label>
                  <input v-model="guest.email" type="email" placeholder="vous@entreprise.com" required />
                </div>
              </div>
            </div>

            <div class="payment-methods">
              <label
                v-for="pm in paymentMethods"
                :key="pm.id"
                class="pm-option"
                :class="{ active: paymentMethod === pm.id }"
              >
                <input type="radio" :value="pm.id" v-model="paymentMethod" />
                <span class="material-symbols-outlined">{{ pm.icon }}</span>
                <div>
                  <strong>{{ pm.label }}</strong>
                  <small>{{ pm.desc }}</small>
                </div>
              </label>
            </div>
          </div>
        </div>

        <!-- Right: Order Summary -->
        <aside class="licence-summary" v-if="activeProduct && activeEdition">
          <div class="summary-head">
            <span>RÉCAPITULATIF DE LICENCE</span>
          </div>

          <div class="summary-body">
            <div class="summary-prod">
              <div class="tile-logo" :class="{ 'light-bg': activeProduct.logoDarkBg }">
                <img :src="activeProduct.logo" :alt="activeProduct.name" />
              </div>
              <div>
                <strong>{{ activeProduct.name }}</strong>
                <small>Édition {{ activeEdition.name }}</small>
              </div>
            </div>

            <div class="summary-lines">
              <div class="sum-line">
                <span>Facturation</span>
                <strong>{{ billing === 'annual' ? 'Annuelle (-15 %)' : 'Mensuelle' }}</strong>
              </div>
              <div class="sum-line">
                <span>Postes / Sites</span>
                <strong>{{ seats }}</strong>
              </div>
              <div class="sum-line">
                <span>Plateformes incluses</span>
                <strong>Windows, Android &amp; iOS</strong>
              </div>
              <div class="sum-line">
                <span>Paiement</span>
                <strong>{{ activePaymentLabel }}</strong>
              </div>
            </div>

            <div class="summary-total">
              <span>Total à régler</span>
              <div>
                <strong>{{ formatFcfa(totalAmount) }}</strong>
                <small>{{ billing === 'annual' ? 'par an' : 'par mois' }}</small>
              </div>
            </div>

            <p v-if="errorMsg" class="summary-error">{{ errorMsg }}</p>

            <button type="button" class="summary-pay-btn" @click="completePurchase">
              Activer ma licence maintenant
            </button>

            <p class="summary-secure-note">
              <span class="material-symbols-outlined">lock</span>
              Clé de licence générée immédiatement dans votre espace client.
            </p>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import { authStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()

const selectedSlug = ref(products.some((p) => p.slug === route.query.product) ? route.query.product : 'boostcamp')
const selectedEditionIdx = ref(1)
const billing = ref('annual')
const seats = ref(1)
const paymentMethod = ref('mobile-money')
const errorMsg = ref('')

const guest = ref({
  name: '',
  company: '',
  email: ''
})

const paymentMethods = [
  { id: 'mobile-money', label: 'Mobile Money', desc: 'Wave, Orange Money, MTN MoMo, Moov', icon: 'smartphone' },
  { id: 'card', label: 'Carte Bancaire', desc: 'Visa, Mastercard sécurisé 3D-Secure', icon: 'credit_card' },
  { id: 'transfer', label: 'Virement / Bon de commande', desc: 'Facture pro-forma entreprise', icon: 'account_balance' }
]

const activeProduct = computed(() => products.find((p) => p.slug === selectedSlug.value) || products[0])
const activeEdition = computed(() => activeProduct.value.versions[selectedEditionIdx.value] || activeProduct.value.versions[0])
const activePaymentLabel = computed(() => paymentMethods.find((m) => m.id === paymentMethod.value)?.label || '')
const currentUrl = computed(() => route.fullPath)

const syncFromQuery = () => {
  if (route.query.product && products.some((p) => p.slug === route.query.product)) {
    selectedSlug.value = route.query.product
  }
  if (route.query.edition && activeProduct.value) {
    const idx = activeProduct.value.versions.findIndex(
      (v) => v.name.toLowerCase() === String(route.query.edition).toLowerCase()
    )
    if (idx >= 0) selectedEditionIdx.value = idx
  }
}

watch(() => route.query, syncFromQuery, { immediate: true })

const selectProduct = (slug) => {
  selectedSlug.value = slug
  selectedEditionIdx.value = 1
}

const getUnitMonthly = (ver) => {
  const base = ver.priceMonthly || 75000
  return billing.value === 'annual' ? Math.round(base * 0.85) : base
}

const totalAmount = computed(() => {
  const unit = getUnitMonthly(activeEdition.value)
  const months = billing.value === 'annual' ? 12 : 1
  return unit * Math.max(1, seats.value || 1) * months
})

const formatFcfa = (val) => {
  return new Intl.NumberFormat('fr-FR').format(val) + ' FCFA'
}

const completePurchase = () => {
  errorMsg.value = ''
  if (!authStore.user) {
    if (!guest.value.name.trim() || !guest.value.email.trim()) {
      errorMsg.value = 'Veuillez renseigner votre nom et email ou vous connecter.'
      return
    }
    authStore.register(guest.value)
  }

  authStore.purchaseLicense({
    productSlug: activeProduct.value.slug,
    productName: activeProduct.value.name,
    productLogo: activeProduct.value.logo,
    edition: activeEdition.value.name,
    billing: billing.value === 'annual' ? 'Annuelle' : 'Mensuelle',
    seats: Math.max(1, seats.value || 1),
    totalFcfa: formatFcfa(totalAmount.value),
    paymentMethod: activePaymentLabel.value
  })

  router.push('/compte?activated=1')
}
</script>

<style scoped>
.licence-page {
  background: #f4f7f8;
  min-height: 100vh;
}

.licence-header-band {
  background: #10161e;
  color: #ffffff;
  padding: 124px 0 48px;
}

.lic-eyebrow {
  display: inline-block;
  color: #5eead4;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.65rem;
}

.licence-header-band h1 {
  font-family: var(--font-heading);
  font-size: clamp(2rem, 3.6vw, 2.85rem);
  color: #ffffff;
  margin-bottom: 0.65rem;
}

.licence-header-band p {
  color: rgba(255, 255, 255, 0.78);
  font-size: 1rem;
  max-width: 640px;
}

.licence-body {
  padding: 48px 0 84px;
}

.licence-grid {
  display: grid;
  grid-template-columns: 1.55fr 0.95fr;
  gap: 2rem;
  align-items: start;
}

.licence-steps {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.lic-card {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  padding: 1.75rem;
}

.lic-step-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.35rem;
}

.step-num {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #007d82;
  color: #ffffff;
  font-weight: 800;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.lic-step-head h2 {
  font-size: 1.25rem;
  color: #0f172a;
}

.prod-selector-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}

.prod-select-tile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  background: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.prod-select-tile.active {
  border-color: #007d82;
  background: #f0f9f9;
}

.tile-logo {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tile-logo.light-bg {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 4px;
}

.tile-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.prod-select-tile strong {
  display: block;
  font-size: 0.94rem;
  color: #0f172a;
}

.prod-select-tile small {
  font-size: 0.74rem;
  color: #64748b;
}

.billing-toggle {
  display: inline-flex;
  background: #f1f5f9;
  padding: 4px;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.billing-toggle button {
  border: none;
  background: transparent;
  padding: 0.48rem 1.1rem;
  border-radius: 9999px;
  font-family: var(--font-main);
  font-size: 0.84rem;
  font-weight: 700;
  color: #475569;
  cursor: pointer;
}

.billing-toggle button.active {
  background: #ffffff;
  color: #007d82;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}

.save-badge {
  display: inline-block;
  margin-left: 0.3rem;
  padding: 0.1rem 0.4rem;
  border-radius: 9999px;
  background: #d8f3f1;
  color: #007d82;
  font-size: 0.7rem;
}

.editions-pick-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.9rem;
  margin-bottom: 1.35rem;
}

.edition-pick-card {
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  padding: 1.1rem;
  background: #ffffff;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  transition: all 0.2s ease;
}

.edition-pick-card.active {
  border-color: #007d82;
  background: #f0f9f9;
}

.ed-badge {
  font-size: 0.64rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #007d82;
}

.edition-pick-card strong {
  font-size: 1.05rem;
  color: #0f172a;
}

.ed-price {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  font-weight: 700;
  color: #007d82;
}

.ed-price small {
  display: block;
  font-family: var(--font-main);
  font-size: 0.72rem;
  font-weight: 500;
  color: #64748b;
}

.edition-pick-card p {
  font-size: 0.78rem;
  color: #64748b;
  margin-top: 0.25rem;
}

.seats-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid #edf2f4;
  gap: 1rem;
  flex-wrap: wrap;
}

.seats-row label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #334155;
}

.seats-stepper {
  display: inline-flex;
  align-items: center;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  overflow: hidden;
}

.seats-stepper button {
  width: 36px;
  height: 36px;
  border: none;
  background: #f8fafc;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
}

.seats-stepper input {
  width: 56px;
  height: 36px;
  border: none;
  text-align: center;
  font-weight: 700;
  font-size: 0.95rem;
  outline: none;
}

.connected-account-box {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.15rem;
  border-radius: 10px;
  background: #f0f9f9;
  border: 1px solid #b9e2e0;
  margin-bottom: 1.35rem;
}

.connected-account-box .material-symbols-outlined {
  color: #007d82;
  font-size: 1.5rem;
}

.connected-account-box strong {
  display: block;
  font-size: 0.92rem;
  color: #0f172a;
}

.connected-account-box small {
  font-size: 0.8rem;
  color: #475569;
}

.change-acc-link {
  margin-left: auto;
  font-size: 0.8rem;
  font-weight: 700;
  color: #007d82;
  text-decoration: none;
}

.inline-account-form {
  margin-bottom: 1.35rem;
}

.inline-acc-hint {
  font-size: 0.86rem;
  color: #475569;
  margin-bottom: 0.9rem;
}

.inline-acc-hint a {
  color: #007d82;
  font-weight: 700;
}

.inline-fields-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-group.full {
  grid-column: 1 / -1;
}

.field-group label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #334155;
}

.field-group input {
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  border: 1.5px solid #cbd5e1;
  font-family: var(--font-main);
  font-size: 0.9rem;
  outline: none;
}

.field-group input:focus {
  border-color: #007d82;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.pm-option {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.9rem 1.1rem;
  border-radius: 10px;
  border: 1.5px solid #e2e8f0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pm-option.active {
  border-color: #007d82;
  background: #f0f9f9;
}

.pm-option input {
  accent-color: #007d82;
}

.pm-option .material-symbols-outlined {
  color: #007d82;
}

.pm-option strong {
  display: block;
  font-size: 0.92rem;
  color: #0f172a;
}

.pm-option small {
  font-size: 0.78rem;
  color: #64748b;
}

/* Summary Sticky Box */
.licence-summary {
  background: #ffffff;
  border: 1px solid #d5e0e5;
  border-radius: 12px;
  overflow: hidden;
  position: sticky;
  top: 96px;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.06);
}

.summary-head {
  background: #007d82;
  color: #ffffff;
  padding: 0.9rem 1.35rem;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.09em;
}

.summary-body {
  padding: 1.5rem;
}

.summary-prod {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #edf2f4;
  margin-bottom: 1.25rem;
}

.summary-prod strong {
  display: block;
  font-size: 1.1rem;
  color: #0f172a;
}

.summary-prod small {
  font-size: 0.82rem;
  color: #007d82;
  font-weight: 600;
}

.summary-lines {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-bottom: 1.25rem;
}

.sum-line {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  color: #475569;
}

.sum-line strong {
  color: #0f172a;
}

.summary-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 1.1rem 0;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 1.25rem;
}

.summary-total > span {
  font-weight: 700;
  color: #0f172a;
}

.summary-total strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.45rem;
  color: #007d82;
  text-align: right;
}

.summary-total small {
  display: block;
  text-align: right;
  font-size: 0.76rem;
  color: #64748b;
}

.summary-error {
  color: #dc2626;
  font-size: 0.84rem;
  font-weight: 600;
  margin-bottom: 0.85rem;
}

.summary-pay-btn {
  width: 100%;
  padding: 0.92rem 1.5rem;
  border-radius: 9999px;
  border: none;
  background: #007d82;
  color: #ffffff;
  font-family: var(--font-main);
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.summary-pay-btn:hover {
  background: #006468;
}

.summary-secure-note {
  margin-top: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-size: 0.76rem;
  color: #64748b;
  text-align: center;
}

.summary-secure-note .material-symbols-outlined {
  font-size: 1rem;
  color: #007d82;
}

@media (max-width: 1024px) {
  .licence-grid,
  .prod-selector-grid,
  .editions-pick-grid,
  .inline-fields-grid {
    grid-template-columns: 1fr;
  }
  .licence-summary {
    position: static;
  }
}

@media (max-width: 640px) {
  .licence-page {
    padding: 96px 0 56px;
  }
  .checkout-card,
  .licence-summary {
    padding: 1.35rem;
  }
  .pay-methods-grid {
    grid-template-columns: 1fr;
  }
}
</style>