<script setup lang="ts">
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
</script>
<template>
  <div class="layout">
    <Header />
    <main class="layout-content" :class="{ wide: $route.meta.wide }">
      <!-- class wide: Aplica la clase wide si la ruta tiene meta.wide -->
      <slot />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  width: 100%;

  display: flex;
  flex-direction: column;
  background-image: url('@/assets/background.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.layout-content {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  padding: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
}
@media (max-width: 640px) {
  .layout-content {
    padding: 1rem;
  }
}
.layout-content.wide {
  max-width: none;
}
</style>
