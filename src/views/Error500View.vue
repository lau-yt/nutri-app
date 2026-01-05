<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
  router.push({ name: 'home' });
};
</script>

<template>
  <section class="page">
    <div class="card">
      <span class="code">500</span>
      <h1>Error interno del servidor</h1>
      <p>
        Ocurrió un problema al procesar tu solicitud. Intenta nuevamente en unos
        minutos. Disculpamos las molestias ocasionadas.
      </p>
      <button type="button" class="btn" @click="goHome">
        Volver al inicio
      </button>
    </div>
  </section>
</template>

<style scoped>
.page {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  max-width: 520px;
  width: 100%;
  padding: 2.5rem 2rem;
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.15);
  text-align: center;
}

.code {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #ef4444;
  display: inline-block;
  margin-bottom: 1rem;
}

h1 {
  margin: 0 0 0.75rem;
}

p {
  margin: 0 0 1.5rem;
  color: #475569;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  border: none;
  background: #0ea5e9;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}

.btn:hover {
  background: #0284c7;
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}
</style>
