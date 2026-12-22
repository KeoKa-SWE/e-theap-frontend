
import { createRouter, createWebHistory } from 'vue-router'
import Template11View from '../views/Template11View.vue'

const routes = [
  {
    path: '/',
    redirect: '/template11'
  },
  {
    path: '/template11',
    name: 'Template11',
    component: Template11View
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
