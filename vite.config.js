import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

	define: {
    'process.env.TLDRAW_LICENSE_KEY': JSON.stringify(
      process.env.TLDRAW_LICENSE_KEY
    ),
  },
})

