import { createVaporApp } from 'vue'

import './style.css'
import App from './app'

const router = createRouter({
  routes: [
    {
      path: '/',
      component: () => import('./pages/index'),
    },
    {
      path: '/yunxiao',
      component: () => import('./pages/yunxiao'),
    },
    {
      path: '/foo',
      component: () => import('./pages/foo'),
    },
  ],
})

const app = createVaporApp(App)
app.use(router)

app.mount('#app')