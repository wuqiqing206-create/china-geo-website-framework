import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps assets working under GitHub Pages project paths
// (https://<user>.github.io/china-geo-website-framework/) and custom domains.
export default defineConfig({
  base: './',
  plugins: [react()],
})
