import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// Solana/web3 требуют Buffer/process/global в браузере — полифиллим.
export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({ globals: { Buffer: true, global: true, process: true } }),
  ],
  build: { outDir: 'dist', chunkSizeWarningLimit: 4000 },
});
