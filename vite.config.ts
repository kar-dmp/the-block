import react from '@vitejs/plugin-react'
import type { Connect, Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

const base = '/the-block/'

// Vite answers /the-block with a 404 link instead of sending the browser to /the-block/.
function redirectUnslashedBase(): Plugin {
  const bare = base.replace(/\/$/, '')
  const redirect: Connect.NextHandleFunction = (req, res, next) => {
    const url = req.url ?? '/'
    const queryIndex = url.indexOf('?')
    const pathname = queryIndex === -1 ? url : url.slice(0, queryIndex)
    if (pathname !== bare) {
      next()
      return
    }

    const search = queryIndex === -1 ? '' : url.slice(queryIndex)
    res.writeHead(302, { Location: `${base}${search}` })
    res.end()
  }

  return {
    name: 'redirect-unslashed-base',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
  }
}

export default defineConfig({
  plugins: [redirectUnslashedBase(), react()],
  base,
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
    open: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  },
})
