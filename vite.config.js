import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
   define: {
    'process.env': {},
    // Or specifically define NODE_ENV if a library checks it:
    // 'process.env.NODE_ENV': JSON.stringify('production'),
  },
  plugins: [react()],
    build: {
    lib: {
      entry: resolve(__dirname, 'entry.tsx'), // Path to your main .ts file
      name: 'GameBundle',
      formats: ['iife'], // Outputs a standalone browser script (no module type needed)
      fileName: () => 'bundle.js',
    },
    outDir: 'dist',
    emptyOutDir: true,
  },
});
