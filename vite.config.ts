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
    plugins: [
      react(),
      tailwindcss(),
      {
        // English site: mark the page as English and ask browsers not to auto-translate it,
        // so recruiters (and French browsers) see the real English text.
        name: 'english-html',
        transformIndexHtml: (html: string) =>
          en
            ? html
                .replace('<html lang="fr">', '<html lang="en" translate="no">')
                .replace(
                  /<meta name="description" content="[^"]*" \/>/,
                  '<meta name="description" content="Marie Peretti, digital marketing and event communications, relocating to Australia." />\n    <meta name="google" content="notranslate" />',
                )
            : html,
      },
    ],
    resolve: en
      ? { alias: [{ find: /^(\.\.?\/)+data$/, replacement: fileURLToPath(new URL('./src/data.en.ts', import.meta.url)) }] }
      : undefined,
    define: en ? { 'import.meta.env.VITE_PUBLIC_BASE': JSON.stringify('../') } : undefined,
    publicDir: en ? false : 'public',
    build: en ? { outDir: 'dist/en', emptyOutDir: true } : undefined,
  }
})
