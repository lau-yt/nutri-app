import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/registro',
      name: 'registro',
      component: () => import('@/views/RegisterView.vue'),
    },
    {
      path: '/mis-pacientes',
      name: 'mis-pacientes',
      component: () => import('@/views/ListadoPacientes.vue'),
    },
    {
      path: '/agregar-plan',
      name: 'agregar-plan',
      component: () => import('@/views/newPlanView.vue'),
    },
  ],
});

export default router;
