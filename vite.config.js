import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Using relative base './' ensures smooth deployment across localhost,
// GitHub Pages subpaths (username.github.io/wheresmyhostel/), and custom domains (wheresmyhostel.com).
export default defineConfig({
  base: './',
  plugins: [react()],
});
