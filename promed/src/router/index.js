import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Logiciels from '../pages/Logiciels.vue'
import Bornes from '../pages/Bornes.vue'
import Services from '../pages/Services.vue'
import Contact from '../pages/Contact.vue'

const routes = [
  { path: '/', name: 'Home', component: Home, meta: { title: 'Promed — Solutions Biomédicales' } },
  { path: '/logiciels', name: 'Logiciels', component: Logiciels, meta: { title: 'Logiciels Médicaux — Promed' } },
  { path: '/bornes', name: 'Bornes', component: Bornes, meta: { title: 'Bornes de Santé Connectées — Promed' } },
  { path: '/services', name: 'Services', component: Services, meta: { title: 'Services Biomédicaux — Promed' } },
  { path: '/contact', name: 'Contact', component: Contact, meta: { title: 'Contact — Promed' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 84 }
    }
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Promed — Solutions Biomédicales'
  next()
})

export default router