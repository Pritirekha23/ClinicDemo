import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves this project from /ClinicDemo/, not the domain root.
  base: '/ClinicDemo/',
  plugins: [react(), tailwindcss()],
});
