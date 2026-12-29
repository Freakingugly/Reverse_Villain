import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages serves the project from /Reverse_Villain/;
  // Cloudflare Pages serves it from the domain root.
  base: mode === 'cloudflare' ? '/' : '/Reverse_Villain/',
}))
