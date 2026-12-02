import { reactive } from 'vue'

const USER_KEY = 'techroot_auth_user'
const LICENSES_KEY = 'techroot_user_licenses'

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export const authStore = reactive({
  user: loadJson(USER_KEY, null),
  licenses: loadJson(LICENSES_KEY, []),

  login({ email, name, company }) {
    const cleanEmail = (email || '').trim().toLowerCase()
    const displayName =
      (name && name.trim()) ||
      cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) ||
      'Client TechRoot'
    this.user = {
      name: displayName,
      company: (company && company.trim()) || 'Entreprise Partenaire',
      email: cleanEmail
    }
    localStorage.setItem(USER_KEY, JSON.stringify(this.user))
  },

  register({ name, company, email }) {
    this.user = {
      name: name.trim(),
      company: (company && company.trim()) || 'Mon Organisation',
      email: email.trim().toLowerCase()
    }
    localStorage.setItem(USER_KEY, JSON.stringify(this.user))
  },

  logout() {
    this.user = null
    localStorage.removeItem(USER_KEY)
  },

  purchaseLicense({ productSlug, productName, productLogo, edition, billing, seats, totalFcfa, paymentMethod }) {
    const prefix = productSlug.slice(0, 4).toUpperCase()
    const rand = () => Math.random().toString(36).substring(2, 6).toUpperCase()
    const license = {
      id: Date.now().toString(),
      productSlug,
      productName,
      productLogo,
      edition,
      billing,
      seats,
      totalFcfa,
      paymentMethod,
      licenseKey: 'TR-' + prefix + '-2026-' + rand() + '-' + rand(),
      status: 'Active',
      createdAt: new Date().toLocaleDateString('fr-FR')
    }
    this.licenses.unshift(license)
    localStorage.setItem(LICENSES_KEY, JSON.stringify(this.licenses))
    return license
  }
})