import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // host:true lets you open the site from a phone/tablet on the same Wi-Fi (responsive testing)
  server: { host: true, port: 5173 },
})
