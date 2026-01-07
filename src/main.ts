import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import elementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia'
import { useCartStore } from './store/cart'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)

const cartStore = useCartStore()
cartStore.loadCart()

app.use(router)
app.use(elementPlus)
app.mount('#app')