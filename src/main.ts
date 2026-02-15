import { createApp } from 'vue'
import './style.css' // Your global styles
import App from './App.vue'

// If you add a router or store (Pinia), you'll import and .use() them here
const app = createApp(App)

app.mount('#app')