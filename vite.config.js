import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

// Multi-window entry points untuk Tauri v2 (Lazy Spawn di Settings & Mission Control)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
  build: {
    target: ['es2021', 'chrome105', 'safari13'],
    minify: !process.env.TAURI_DEBUG ? 'esbuild' : false,
    sourcemap: !!process.env.TAURI_DEBUG,
    rollupOptions: {
      input: {
        wallpaper: resolve(__dirname, 'index.html'),
        notch: resolve(__dirname, 'notch.html'),
        dock: resolve(__dirname, 'dock.html'),
        settings: resolve(__dirname, 'settings.html'),
        missionControl: resolve(__dirname, 'mission-control.html'),
      },
    },
  },
});
