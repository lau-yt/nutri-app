<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goBack = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push({ name: 'home' });
  }
};
</script>

<template>
  <section class="page">
    <div class="card">
      <span class="icon">🚧</span>
      <h1>Funcionalidad en construcción</h1>
      <p>
        Esta sección de la aplicación aún está en desarrollo. Muy pronto podrás
        utilizar esta funcionalidad. ¡Gracias por tu paciencia!
      </p>
      <button type="button" class="btn" @click="goBack">Volver</button>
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

.icon {
  font-size: 2.5rem;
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
  background: #22c55e;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}

.btn:hover {
  background: #16a34a;
  transform: translateY(-1px);
}

.btn:active {
  transform: translateY(0);
}
</style>
