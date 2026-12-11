import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // <--- THIS IS CRITICAL FOR ELECTRON
  server: {
    port: 5173,
    strictPort: true
  }
});