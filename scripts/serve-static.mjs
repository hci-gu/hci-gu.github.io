import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'
import { localeForPath } from '../lib/utils/locale.mjs'

// Local preview only. Production serves out/ with Nginx.
const root = resolve('out')
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.pdf': 'application/pdf',
}
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost')
    const path = decodeURIComponent(url.pathname).replace(/\/{2,}/g, '/')
    if (path !== '/' && path.endsWith('/')) {
      response.writeHead(301, { Location: `${path.replace(/\/+$/, '')}${url.search}` }).end()
      return
    }
    const base = resolve(root, `.${path}`)
    if (base !== root && !base.startsWith(root + sep)) {
      response.writeHead(400).end()
      return
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405).end()
      return
    }
    if (!/^\/(?:sv\/)?404(?:\.html)?$/.test(path)) {
      for (const file of [base + '.html', join(base, 'index.html'), base]) {
        if ((await stat(file).catch(() => null))?.isFile()) {
          response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' })
          response.end(request.method === 'HEAD' ? undefined : await readFile(file))
          return
        }
      }
    }
    const file = join(root, localeForPath(path) === 'sv' ? 'sv/404.html' : '404.html')
    response.writeHead(404, { 'Content-Type': types['.html'] })
    response.end(request.method === 'HEAD' ? undefined : await readFile(file))
  } catch {
    response.writeHead(500).end('Static preview failed; run pnpm build first.')
  }
})
const port = Number(process.env.PORT || 3000)
server.listen(port, '127.0.0.1', () => console.log(`Static preview: http://127.0.0.1:${port}`))
