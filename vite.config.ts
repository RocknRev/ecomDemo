import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: false,
    allowedHosts: ["6p4ej7dl00jk.vercel.run"]
  },
})
