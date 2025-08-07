import { createWebHistory, createRouter } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/views/HomeView.vue'),
    name: 'home'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
