import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Serves the Vercel Functions in /api during `npm run dev`, so local dev
// behaves like production. Each /api/<name> request runs the default export's
// fetch(request) from api/<name>.js. Vercel ignores this; it runs /api itself.
function vercelApiInDev() {
  return {
    name: 'vercel-api-in-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/api\/([\w-]+)\/?(?:\?|$)/)
        if (!match) return next()

        const file = path.resolve(server.config.root, 'api', `${match[1]}.js`)
        if (!fs.existsSync(file)) return next()

        try {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const hasBody = !['GET', 'HEAD'].includes(req.method)
          const request = new Request(new URL(req.url, `http://${req.headers.host}`), {
            method: req.method,
            headers: { 'content-type': req.headers['content-type'] ?? 'application/json' },
            body: hasBody ? Buffer.concat(chunks) : undefined,
          })

          const mod = await server.ssrLoadModule(file)
          const response = await mod.default.fetch(request)

          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          server.config.logger.error(`[api/${match[1]}] ${err?.stack ?? err}`)
          res.statusCode = 500
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify({ error: { message: 'Local API error' } }))
        }
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Give the local /api functions the server-only keys from .env
  // (OPENAI_API_KEY, OPENAI_MODEL, ALPHAVANTAGE_API_KEY, FINNHUB_API_KEY). These are NOT exposed to the browser:
  // only VITE_* variables reach client code.
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['OPENAI_API_KEY', 'OPENAI_MODEL', 'ALPHAVANTAGE_API_KEY', 'FINNHUB_API_KEY']) {
    if (env[key] && !process.env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [react(), vercelApiInDev()],
    build: {
      rollupOptions: {
        output: {
          // Libraries change far less often than the app, so they get their
          // own files that browsers keep cached between deploys.
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          },
        },
      },
    },
  }
})
