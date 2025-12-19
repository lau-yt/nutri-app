<script setup lang="ts">
  import { onMounted, onUnmounted } from 'vue';
import { api } from './services/supabase';
import { log } from 'console';

  onMounted(async () => {
    console.log('Component mounted');
    const response = await api.get('/rest/v1/');
    console.log('API response received');
    console.log('API response:', response);
    console.log('API data:', response.data);
    console.log('API status:', response.status);
  });

</script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation

  </p>
</template>

<style scoped></style>
