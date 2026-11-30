import { defineConfig } from 'wxt'

import Solid from '@solidjs/vite-plugin'
import Tailwindcss from '@tailwindcss/vite'

const name = 'fpfp'

export default defineConfig({
  srcDir: 'src',
  manifest: () => {
    return {
      name,
      permissions: ['storage', 'sidePanel'],
    }
  },
  vite() {
    return {
      plugins: [Solid(), Tailwindcss()],
    }
  },
})