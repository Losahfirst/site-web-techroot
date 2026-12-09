import { createRouter, createWebHistory } from 'vue-router'

// Pages
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Projects from '../pages/Projects.vue'
import Contact from '../pages/Contact.vue'
import Careers from '../pages/Careers.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import HardwareDetail from '../pages/HardwareDetail.vue'
import UseCaseDetail from '../pages/UseCaseDetail.vue'
import Login from '../pages/Login.vue'
import LicenceCheckout from '../pages/LicenceCheckout.vue'
import Account from '../pages/Account.vue'
import Cloud from '../pages/Cloud.vue'
import PromedExternalRedirect from '../pages/PromedExternalRedirect.vue'

// Pôles
import PoleHardware from '../pages/poles/Hardware.vue'
import PoleSoftware from '../pages/poles/Software.vue'
import PoleDrones from '../pages/poles/Drones.vue'
import PoleEvents from '../pages/poles/Events.vue'
import PoleRecherche from '../pages/poles/Recherche.vue'

// Legal
import MentionsLegales from '../pages/MentionsLegales.vue'
import Confidentialite from '../pages/Confidentialite.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: { title: 'TechRoot Group - Innovation Technologique Africaine' }
    },
    {
        path: '/a-propos',
        name: 'About',
        component: About,
        meta: { title: 'À Propos - TechRoot Group' }
    },
    {
        path: '/projets',
        name: 'Projects',
        component: Projects,
        meta: { title: 'Nos Solutions - TechRoot Group' }
    },
    {
        path: '/promed',
        name: 'PromedRedirect',
        component: PromedExternalRedirect,
        meta: { title: 'Redirection vers Promed...' }
    },
    {
        path: '/solutions/promed',
        redirect: '/promed'
    },
    {
        path: '/solutions/:slug',
        name: 'ProductDetail',
        component: ProductDetail,
        meta: { title: 'Solution - TechRoot Group' }
    },
    {
        path: '/hardware/:slug',
        name: 'HardwareDetail',
        component: HardwareDetail,
        meta: { title: 'Hardware & IoT - TechRoot Group' }
    },
    {
        path: '/cas-usage/:slug',
        name: 'UseCaseDetail',
        component: UseCaseDetail,
        meta: { title: "Cas d'usage - TechRoot Group" }
    },
    {
        path: '/connexion',
        name: 'Login',
        component: Login,
        meta: { title: 'Se connecter - TechRoot Group' }
    },
    {
        path: '/licence',
        name: 'LicenceCheckout',
        component: LicenceCheckout,
        meta: { title: 'Acheter une licence - TechRoot Group' }
    },
    {
        path: '/compte',
        name: 'Account',
        component: Account,
        meta: { title: 'Mon compte & Licences - TechRoot Group' }
    },
    {
        path: '/cloud',
        name: 'Cloud',
        component: Cloud,
        meta: { title: 'TechRoot Cloud - Accès SaaS à distance' }
    },
    {
        path: '/contact',
        name: 'Contact',
        component: Contact,
        meta: { title: 'Contact - TechRoot Group' }
    },
    {
        path: '/carrieres',
        name: 'Careers',
        component: Careers,
        meta: { title: 'Carrières - TechRoot Group' }
    },
    {
        path: '/mentions-legales',
        name: 'MentionsLegales',
        component: MentionsLegales,
        meta: { title: 'Mentions Légales - TechRoot Group' }
    },
    {
        path: '/politique-confidentialite',
        alias: '/confidentialite',
        name: 'Confidentialite',
        component: Confidentialite,
        meta: { title: 'Politique de Confidentialité - TechRoot Group' }
    },
    {
        path: '/poles/hardware',
        name: 'PoleHardware',
        component: PoleHardware,
        meta: { title: 'Pôle Hardware & IoT - TechRoot Group' }
    },
    {
        path: '/poles/software',
        name: 'PoleSoftware',
        component: PoleSoftware,
        meta: { title: 'Pôle Software - TechRoot Group' }
    },
    {
        path: '/poles/drones',
        name: 'PoleDrones',
        component: PoleDrones,
        meta: { title: 'Pôle Drones - TechRoot Group' }
    },
    {
        path: '/poles/events',
        name: 'PoleEvents',
        component: PoleEvents,
        meta: { title: 'Pôle Events - TechRoot Group' }
    },
    {
        path: '/poles/recherche',
        name: 'PoleRecherche',
        component: PoleRecherche,
        meta: { title: 'Recherche & R&D - TechRoot Group' }
    },
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) return { el: to.hash, behavior: 'smooth' }
        return { top: 0, behavior: 'smooth' }
    }
})

router.beforeEach((to, from, next) => {
    document.title = to.meta.title || 'TechRoot Group'
    next()
})

export default router
