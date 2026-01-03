<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="app-footer">
    <span class="footer-left"> © {{ year }} <strong>NutriApp</strong> </span>

    <span class="footer-right"> NutriApp · Plataforma profesional </span>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 1rem 1.5rem;
  margin-top: auto;

  font-size: 0.875rem;
  color: var(--text-color-secondary);

  background-color: var(--surface-0);
  border-top: 1px solid var(--surface-border);
  background: linear-gradient(180deg, var(--surface-0), var(--surface-50));
}

@media (max-width: 640px) {
  .app-footer {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}
</style>
