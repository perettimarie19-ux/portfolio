import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// `vite build` builds the French site into dist/.
// `vite build --mode en` builds the English site into dist/en/ (same images, read from the parent folder).
export default defineConfig(({ mode }) => {
  const en = mode === 'en'
  return {
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: en
      ? { alias: [{ find: /^(\.\.?\/)+data$/, replacement: fileURLToPath(new URL('./src/data.en.ts', import.meta.url)) }] }
      : undefined,
    define: en ? { 'import.meta.env.VITE_PUBLIC_BASE': JSON.stringify('../') } : undefined,
    publicDir: en ? false : 'public',
    build: en ? { outDir: 'dist/en', emptyOutDir: true } : undefined,
  }
})
