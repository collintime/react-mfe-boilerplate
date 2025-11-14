import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import vitePluginSingleSpa from 'vite-plugin-single-spa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // TanStack Router plugin must come before React plugin
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: false, // Disable code splitting for SystemJS single bundle
    }),
    react(),
    // Single-spa plugin for microfrontend setup
    vitePluginSingleSpa({
      type: 'mife',
      serverPort: 3000,
      spaEntryPoints: 'src/main.tsx',
    }),
  ],
  build: {
    // Build as SystemJS format for single-spa compatibility
    target: 'es2015', // Target ES2015 for better browser compatibility
    rollupOptions: {
      output: {
        format: 'system',
        // Ensure all chunks use SystemJS format
        entryFileNames: 'main.js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        // Disable code splitting to ensure single SystemJS bundle
        manualChunks: undefined,
      },
      // Preserve entry signatures for SystemJS
      preserveEntrySignatures: 'strict',
    },
  },
  server: {
    cors: true, // Enable CORS for loading from root config
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  },
})
