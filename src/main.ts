import { createApp } from 'vue';
import { createPinia } from 'pinia';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import ToastService from 'primevue/toastservice';
import Ripple from 'primevue/ripple';

import App from './App.vue';
import router from './router';
import { useAuthStore } from './stores/auth.store';
import { useAuth } from './composables/useAuth';

import './assets/main.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);

//TODO: definir preset personalizado
app.use(PrimeVue, {
  ripple: true,
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: false || 'none',
    },
  },
});
app.directive('ripple', Ripple);
const authStore = useAuthStore();
authStore.rehydrate();

const { refreshSession } = useAuth();
if (authStore.refresh_token) {
  try {
    await refreshSession();
  } catch (error) {
    console.error('Error refreshing session on app start:', error);
    authStore.clearSession();
  }
}

app.use(ToastService);

app.mount('#app');
