<template>
  <div class="layout">
    <main class="layout-content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  width: 100%;

  background-image: url('@/assets/background.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.layout-content {
  width: 100%;
  max-width: 1200px;
  padding: 2rem;
}
@media (max-width: 640px) {
  .layout-content {
    padding: 1rem;
  }
}
</style>
