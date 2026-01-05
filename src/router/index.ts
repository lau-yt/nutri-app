import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import EnConstruccionView from '@/views/EnConstruccionView.vue';
import Error500View from '@/views/Error500View.vue';
import AuthCallbackView from '@/views/AuthCallbackView.vue';
import { authGuard } from '@/router/middleware/auth.guard';
import { usePatientStore } from '@/stores/patient.store';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/registro',
      name: 'registro',
      component: () => import('@/views/RegisterView.vue'),
    },
    {
      path: '/auth/callback',
      name: 'auth-callback',
      component: () => import('@/views/AuthCallbackView.vue'),
    },
    {
      path: '/mis-pacientes',
      name: 'mis-pacientes',
      component: () => import('@/views/ListadoPacientes.vue'),
      meta: {
        wide: true, //Con esto se aplica el estilo wide al layout
      },
      beforeEnter: authGuard,
    },
    {
      path: '/agregar-plan',
      name: 'agregar-plan',
      component: () => import('@/views/newPlanView.vue'),
      beforeEnter: authGuard,
    },

    // Rutas de pacientes edicion y creacion
    {
      path: '/mis-pacientes/crear',
      name: 'mis-pacientes-crear',
      component: () => import('@/views/patients/PatientView.vue'),
      beforeEnter: authGuard,
    },
    {
      path: '/mis-pacientes/:id/editar',
      name: 'mis-pacientes-editar',
      component: () => import('@/views/patients/PatientView.vue'),
      beforeEnter: authGuard,
    },
    {
      path: '/mis-pacientes/:id/detalle',
      name: 'mis-pacientes-detalle',
      component: () => import('@/views/patients/PatientDetailView.vue'),
      beforeEnter: authGuard,
      meta: {
        wide: true, //Con esto se aplica el estilo wide al layout
      },
    },
    {
      path: '/en-construccion',
      name: 'en-construccion',
      component: EnConstruccionView,
      beforeEnter: authGuard,
    },
    {
      path: '/error/500',
      name: 'error-500',
      component: Error500View,
    },
  ],
});
export default router;
