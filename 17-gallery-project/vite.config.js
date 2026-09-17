import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Vite config: registers the plugins that process React JSX and Tailwind CSS
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
