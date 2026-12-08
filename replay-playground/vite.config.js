import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Mantenemos "build" como carpeta de salida para que el deploy
    // existente en Vercel (configurado para Create React App) siga funcionando.
    outDir: 'build',
  },
});
