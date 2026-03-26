import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: ['es2015', 'chrome64', 'firefox78', 'safari12', 'edge88'],
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
    cssTarget: ['chrome64', 'firefox78', 'safari12', 'edge88'],
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'date-vendor': ['react-datepicker'],
          'icons': ['lucide-react']
        }
      }
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      },
      format: {
        safari10: true
      }
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react']
  },
  server: {
    compression: true
  },
  css: {
    devSourcemap: true
  }
});