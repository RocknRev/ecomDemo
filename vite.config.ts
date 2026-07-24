import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    strictPort: false,
    allowedHosts: ["sb-6p4ej7dl00jk.vercel.run", ".vercel.run", "localhost"]
  },
})
