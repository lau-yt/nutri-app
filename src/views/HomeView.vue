<script setup="ts">
import Card from 'primevue/card';
import Button from 'primevue/button';
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<template>
  <Card class="hero-card">
    <template #title> Bienvenido a NutriApp 🍎</template>
    <template #content>
      <p>
        Gestioná pacientes, turnos y seguimientos de forma simple y profesional.
      </p>
    </template>
    <template #footer>
      <Button
        label="Comenzar"
        icon="pi pi-arrow-right"
        v-ripple
        @click="router.push('/login')"
      />
    </template>
  </Card>
</template>
