import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project at /QuantumPod/.
// If you move to a custom domain, set BASE_PATH=/ (or change the default below).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/QuantumPod/',
  plugins: [react()],
})
