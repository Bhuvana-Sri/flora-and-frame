import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // For GitHub Pages: set VITE_BASE_PATH to repo name (e.g. /flora-and-frame/) when building in CI
  base: '/',
  plugins: [react()],
  server: {
    port: 3000,
  },
})
