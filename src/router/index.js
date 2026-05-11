import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import About from '../components/About.vue'
import Services from '../components/Services.vue'
import Career from '../components/Career.vue'
import Portfolio from '../components/Portfolio.vue'
import Contact from '../components/Contact.vue'

const routes = [

  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About, },
  { path: '/services', name: 'Services', component: Services },
  { path: '/career', name: 'Career', component: Career },
  { path: '/portfolio', name: 'Portfolio', component: Portfolio },
  { path: '/contact', name: 'Contact', component: Contact }

]

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

export default router