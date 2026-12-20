import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const { version } = JSON.parse(readFileSync('node_modules/@notakit/vue/package.json', 'utf8'))

export default defineConfig({
  base: './',
  plugins: [vue()],
  define: { 'import.meta.env.VITE_NOTAKIT_VERSION': JSON.stringify(version) },
  build: { rollupOptions: { input: ['index.html', 'playground/index.html'] } },
})
