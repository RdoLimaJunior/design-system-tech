import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'node:path';

// Build em modo biblioteca: gera dist/index.js, dist/fonts.js e os .d.ts.
export default defineConfig({
  plugins: [
    react(),
    dts({ include: ['src'], exclude: ['src/**/*.stories.tsx', 'src/docs'], rollupTypes: false }),
  ],
  build: {
    lib: {
      entry: { index: resolve(__dirname, 'src/index.ts'), fonts: resolve(__dirname, 'src/fonts.ts') },
      formats: ['es'],
    },
    rollupOptions: {
      // Dependências de pares e libs com CSS ficam fora do bundle.
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@mui\//, /^@emotion\//, /^lucide-react/, /^@fontsource\//],
    },
    sourcemap: true,
  },
});
