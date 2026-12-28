import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project sites are served from /<repository>/, not the domain root.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/NewTestAWS/' : '/',
  plugins: [react()],
});
