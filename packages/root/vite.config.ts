import { defineConfig } from 'vite'
import { resolve, join } from 'path'
import { readFileSync, existsSync } from 'fs'

export default defineConfig({
  server: {
    port: 3002, // Different port from the MFE
    cors: true,
  },
  plugins: [
    {
      name: 'serve-mfe-files',
      enforce: 'pre', // Run before Vite's default plugins
      configureServer(server) {
        // Serve MFE files from dist (not public) to avoid Vite's public file restrictions
        // Register middleware directly to run before Vite's transform middleware
        server.middlewares.use('/mfe', (req, res, next) => {
          if (!req.url) return next()

          // Remove query params and /mfe prefix
          let filePath = req.url.split('?')[0].replace('/mfe', '') || '/main.js'
          // Remove leading slash for join
          if (filePath.startsWith('/')) {
            filePath = filePath.slice(1)
          }

          // Serve from dist folder directly (not public)
          // Path is relative to root directory (two levels up from packages/root)
          const distDir = resolve(process.cwd(), '../../dist')
          const fullPath = join(distDir, filePath)

          console.log('[MFE]', req.url, '->', fullPath, 'exists:', existsSync(fullPath))

          if (existsSync(fullPath)) {
            const content = readFileSync(fullPath)
            const ext = fullPath.split('.').pop() || ''

            if (ext === 'js') {
              res.setHeader('Content-Type', 'application/javascript')
            } else if (ext === 'css') {
              res.setHeader('Content-Type', 'text/css')
            }

            res.setHeader('Access-Control-Allow-Origin', '*')
            res.end(content)
          } else {
            console.error('[MFE] Not found:', fullPath)
            next()
          }
        })
      },
    },
  ],
})

