import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

function classicScriptForFileProtocol(): Plugin {
  return {
    name: 'classic-script-for-file-protocol',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === 'asset' && file.fileName.endsWith('.html') && typeof file.source === 'string') {
            let html = file.source
            const scriptMatch = html.match(/<script\s+type="module"(?:\s+crossorigin)?>([\s\S]*?)<\/script>/)
            if (scriptMatch) {
              html = html.replace(scriptMatch[0], () => '')
              html = html.replace('</body>', () => `<script>${scriptMatch[1]}</script>\n  </body>`)
              file.source = html
            }
          }
        }
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    classicScriptForFileProtocol(),
  ],
  build: {
    assetsInlineLimit: 10000000,
    rollupOptions: {
      output: {
        format: 'iife',
      },
    },
  },
})
