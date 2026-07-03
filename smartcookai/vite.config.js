import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff6b35',
        secondary: '#ff3d71',
        accent: '#00c896',
        surface: '#ffffff',
        bg: '#f4f4f5',
        textPrimary: '#18181b',
        textSecondary: '#71717a',
      },
    },
  },

  plugins: [ tailwindcss(),react()],
})

  