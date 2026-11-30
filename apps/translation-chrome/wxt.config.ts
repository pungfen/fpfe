import { defineConfig } from 'wxt'

import VueJsx from 'vue-jsx/vite'
import Tailwindcss from '@tailwindcss/vite'
import VueRouter from 'vue-router/vite'

const name = 'fpfp'

export default defineConfig({
  srcDir: 'src',
  imports: {
    dirsScanOptions: {
      filePatterns: ['*.{ts,tsx}'],
    },
  },
  manifest: () => {
    return {
      name,
      permissions: ['storage', 'sidePanel'],
    }
  },
  vite() {
    return {
      plugins: [VueJsx({ vapor: true }), VueRouter({}), Tailwindcss()],
      build: {
        target: 'esnext',
        minify: false,
      },
    }
  },
})