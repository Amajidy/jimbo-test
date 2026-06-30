import Index from '@/pages/Index.vue';
import Login from '@/pages/Login.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '', meta: {requiresAuth: true}, children: [
      { path: '/', name: 'index', component: Index },
      { path: 'airplane', name: 'airplane' , component: () => import('@/pages/Airline.vue') },
      { path: 'transport', name: 'transport' , component: () => import('@/pages/Transport.vue') },

    ]},
    { path: '/login', name: 'login' , component: Login }
  ],
});

router.beforeEach((to) => {
  const token = localStorage.getItem("token");

  if (to.meta.requiresAuth && !token) {
    return "/login";
  }
});

export default router
