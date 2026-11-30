import { createVaporApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { RouterLink, RouterView } from 'vue-router/experimental/vapor'

import './style.css'
import App from './app'

const router = createRouter({
  history: createWebHashHistory(),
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
app.component('RouterLink', RouterLink)
app.component('RouterView', RouterView)

await router.isReady()
app.mount('#app')