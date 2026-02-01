import { defineConfig } from 'vite'
// Force config reload for Tailwind
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
