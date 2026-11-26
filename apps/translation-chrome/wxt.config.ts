import { defineConfig } from 'wxt'

export default defineConfig({
  srcDir: 'src',
  manifest: () => {
    return {
      permissions: ['storage', 'sidePanel'],
    }
  },
})