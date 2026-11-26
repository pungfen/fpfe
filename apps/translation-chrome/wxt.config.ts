import { defineConfig } from 'wxt'

const name = 'fpfp'

export default defineConfig({
  srcDir: 'src',
  manifest: () => {
    return {
      name,
      permissions: ['storage', 'sidePanel'],
    }
  },
})