import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { buildRobots, buildSitemap } from './src/utils/sitemap.js'

// Written at build time from the lesson list, so new lessons are added to the sitemap by themselves.
const searchFiles = {
  name: 'search-files',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots() })
  },
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    searchFiles,
  ],
})
