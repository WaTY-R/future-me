import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

// GitHub Pages serves directory indexes without an SPA fallback.
const staticFiles = {
  name: 'static-files',
  async writeBundle({ dir }) {
    await mkdir(join(dir, 'more'), { recursive: true })
    await copyFile(join(dir, 'index.html'), join(dir, 'more/index.html'))
    const fonts = [
      '@fontsource-variable/space-grotesk',
      '@fontsource/barlow-condensed',
      '@fontsource/ibm-plex-mono',
    ]
    for (const font of fonts) {
      const name = font.split('/')[1]
      await copyFile(join('node_modules', font, 'LICENSE'), join(dir, name + '-license.txt'))
    }
  },
}

export default defineConfig({
  base: '/future-me/',
  plugins: [react(), staticFiles],
})
