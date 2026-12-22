import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Use './' so HashRouter works seamlessly on both <user>.github.io and <user>.github.io/<repo>/
// Or set VITE_BASE_PATH=/pranav-portfolio/ in GitHub Actions if desired.
export default defineConfig({
  // GitHub Pages serves this repository from /potfolio/. Keep local dev
  // relative so `npm run dev` continues to work at localhost:5173.
  base: process.env.VITE_BASE_PATH || (process.env.GITHUB_ACTIONS ? '/potfolio/' : './'),
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['backhand-unknotted-unnoticed.ngrok-free.dev'],
  },
})
