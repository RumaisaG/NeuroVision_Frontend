import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {path: '/', name: 'Landing', component: () => import('../views/LandingPage.vue')},
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },

  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/ProfilePage.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Route guard — redirect to landing if not logged in
router.beforeEach((to, from, next) => {
  const token = window.__authToken
  if (to.meta.requiresAuth && !token) {
    next({ name: 'Landing' })
  } else {
    next()
  }
})

export default router