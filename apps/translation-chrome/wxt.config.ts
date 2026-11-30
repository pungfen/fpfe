import { defineConfig } from 'wxt'

import Solid from '@solidjs/vite-plugin'
import Tailwindcss from '@tailwindcss/vite'

const name = 'fpfp'

export default defineConfig({
  srcDir: 'src',
  imports: {
    dirsScanOptions: {
      filePatterns: ['*.{ts,js,mjs,cjs,mts,cts,jsx,tsx}'],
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
      plugins: [Solid({ extensions: ['.tsx'] }), Tailwindcss()],
      build: {
        target: 'esnext',
        minify: false,
      },
    }
  },
})