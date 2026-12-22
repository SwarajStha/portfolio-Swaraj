import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep small icons as separate files. Inlined, they go into the JS bundle
    // as base64 and delay the first screen for images that sit far below it.
    assetsInlineLimit: 0,
  },
})
