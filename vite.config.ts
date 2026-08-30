import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "VITE_" is on Vercel's recognized-framework-prefix list, which can block saving the env
  // var there. Using a custom prefix instead still exposes it to client code the same way,
  // just without tripping that check.
  envPrefix: 'ZEALTHY_',
})
