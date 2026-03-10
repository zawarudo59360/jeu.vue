import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../pages/Landing.vue'
import Home from '../pages/Home.vue'
import Profil from '../pages/Profil.vue'
import Combat from '../pages/Combat.vue'
import Shop from '../pages/Shop.vue'

const routes = [
  { path: '/', name: 'Landing', component: Landing },
  { path: '/home', name: 'Home', component: Home },
  { path: '/profil', name: 'Profil', component: Profil },
  { path: '/combat', name: 'Combat', component: Combat },
  { path: '/shop', name: 'Shop', component: Shop }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router