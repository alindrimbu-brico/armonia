import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base for GitHub Pages project sites (e.g. "/armonia-website/").
// Override at build time:  BASE_PATH=/your-repo/ npm run build
// For a user/custom-domain site, leave BASE_PATH unset (defaults to "/").
const base = process.env.BASE_PATH ?? '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    cssCodeSplit: true,
  },
})
