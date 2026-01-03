import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import { useAuthStore } from '@/stores/auth.store';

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
      path: '/mis-pacientes',
      name: 'mis-pacientes',
      component: () => import('@/views/ListadoPacientes.vue'),
      meta: {
        wide: true, //Con esto se aplica el estilo wide al layout
        requiresAuth: true,
      },
    },
    {
      path: '/agregar-plan',
      name: 'agregar-plan',
      component: () => import('@/views/newPlanView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    
    // Rutas de pacientes edicion y creacion
    {
      path: "/mis-pacientes/crear",
      name: "mis-pacientes-crear",
      component: () => import("@/views/patients/PatientView.vue"),
    },
    {
      path: "/mis-pacientes/:id/editar",
      name: "mis-pacientes-editar",
      component: () => import("@/views/patients/PatientView.vue"),
    }

  ],
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.meta?.requiresAuth === true;
  const authStore = useAuthStore();
  if (requiresAuth && !authStore.isAuthenticated) {
    return next('/login');
  }
  next();
});

export default router;
