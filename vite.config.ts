import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Actions sets this to /<repository-name>/ for project Pages sites.
  base: process.env.VITE_BASE_PATH || '/',
})
