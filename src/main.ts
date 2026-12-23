import { createApp } from 'vue';

import App from './App.vue';
import router from './router';
import { pinia } from './stores';

// Quitar router (src/router y src/views) o pinia (src/stores) junto con su .use() para eliminarlos
createApp(App).use(pinia).use(router).mount('#app');
