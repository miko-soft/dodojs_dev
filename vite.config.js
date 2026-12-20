import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  mode: 'development',
  publicDir: 'public',
  envDir: '',
  envPrefix: 'DODO_',
  logLevel: 'info',
  clearScreen: true,
  appType: 'spa',
  server: {
    host: '127.0.0.1',
    port: 5153,
    strictPort: true,
    https: false,
    cors: false,
    open: false,
    hmr: true,
  },
  resolve: {
    preserveSymlinks: true,
  },
  build: {
    outDir: '../dist',
    assetsDir: 'dodo',
    emptyOutDir: true,
  },
});
