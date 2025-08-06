import './assets/main.css'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const options = {
  position: 'top-right',
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: false,
  hideProgressBar: false,
  closeButton: 'button',
  icon: true,
  rtl: false,
}

const vuetify = createVuetify({
  components,
  directives,
})

const app = createApp(App)

app.use(Toast, options)

// ✅ Setup Pinia *before* using any stores
const pinia = createPinia()
app.use(pinia)

// ✅ Now you can safely use userStore
import { useUserStore } from './stores/useUserStore'
const userStore = useUserStore()
userStore.loadUserFromStorage()

app.use(router)
app.use(vuetify)

app.mount('#app')
