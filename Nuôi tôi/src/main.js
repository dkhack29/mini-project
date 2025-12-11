import { createApp } from 'vue'
import App from './App.vue'
import router from './data/index.js'
import './assets/styles.css'

createApp(App).use(router).mount('#app')

