import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project sites are served from /<repository>/, not the domain root.
  base: process.env.DEPLOY_TARGET === 'github-pages' ? '/NewTestAWS/' : '/',
  plugins: [react()],
});
