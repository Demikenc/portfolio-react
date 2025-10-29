import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: set base to the repo name for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-react/',
})
