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
      meta: { wide: true }, //Con esto se aplica el estilo wide al layout
    },
    {
      path: '/agregar-plan',
      name: 'agregar-plan',
      component: () => import('@/views/newPlanView.vue'),
    },
    
    // Rutas de pacientes edicion y creacion
    {
      path: "/patients/new",
      name: "patient-new",
      component: () => import("@/views/patients/PatientView.vue"),
    },
    {
      path: "/patients/:id/edit",
      name: "patient-edit",
      component: () => import("@/views/patients/PatientView.vue"),
    }

  ],
});

export default router;
