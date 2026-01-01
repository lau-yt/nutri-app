import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/mis-pacientes",
      name: "mis-pacientes",
      component: () => import("@/views/ListadoPacientes.vue"),
    },
    {
      path: "/agregar-plan",
      name: "agregar-plan",
      component: () => import("@/views/newPlanView.vue"),
    },
    {
      path: "/patients/new",
      name: "patient-new",
      component: () => import("@/views/patients/PatientView.vue"),
    },
    {
      path: "/patients/:id/edit",
      name: "patient-edit",
      component: () => import("@/views/patients/PatientView.vue"),
    },
  ],
});

export default router;
