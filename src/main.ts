import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Quitar junto con src/router y src/views para eliminar Vue Router
import { pinia } from './stores' // Quitar junto con src/stores para eliminar Pinia

createApp(App).use(pinia).use(router).mount('#app')
