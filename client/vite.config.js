import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: [
      'react',
      'react-dom/client',
      'react-router-dom',
      'lucide-react',
      'framer-motion',
      'axios',
      'moment',
      'k-convert',
      'quill',
      'react-toastify'
    ]
  }
})
