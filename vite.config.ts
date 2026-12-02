import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Extension pages reject module scripts marked crossorigin. */
function stripCrossOrigin(): Plugin {
  return {
    name: 'strip-crossorigin',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replaceAll(' crossorigin', '')
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), stripCrossOrigin()],
  build: {
    rollupOptions: {
      input: resolve(import.meta.dirname, 'popup.html'),
    },
  },
})
