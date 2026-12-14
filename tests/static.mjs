import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { LOCALES, STATIC_ROUTES } from '../lib/content/routes.mjs'
import { localizedPath } from '../lib/utils/locale.mjs'

const snapshot = JSON.parse(await readFile('content/snapshot.json', 'utf8'))
const manifest = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'))
for (const [route, config] of Object.entries(manifest.routes)) {
  assert.equal(config.initialRevalidateSeconds, false, `${route} must never regenerate`)
}
for (const [route, config] of Object.entries(manifest.dynamicRoutes)) {
  assert.equal(config.fallback, false, `${route} must never generate unknown pages`)
}

const port = 3187
const server = spawn(process.execPath, ['scripts/serve-static.mjs'], {
  env: { ...process.env, PORT: String(port), CONTENTFUL_ACCESS_TOKEN: '', NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN: '' },
  stdio: ['ignore', 'pipe', 'pipe'],
})
let output = ''
server.stdout.on('data', (data) => { output += data })
server.stderr.on('data', (data) => { output += data })
const request = (path) => fetch(`http://127.0.0.1:${port}${path}`)
try {
  for (let attempt = 0; attempt < 100 && !output.includes('Static preview:'); attempt++) {
    if (server.exitCode !== null) throw new Error(output)
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  assert.ok(output.includes('Static preview:'), output)
  let count = 0
  for (const locale of LOCALES) {
    const routes = [...STATIC_ROUTES, ...snapshot.textPageSlugs[locale].map((slug) => `/${slug}`)]
    for (const route of routes) {
      const path = localizedPath(route, locale)
      const response = await request(path)
      assert.equal(response.status, route === '/404' ? 404 : 200, path)
      const html = await response.text()
      assert.ok(html.includes(`lang="${locale}"`), `${path}: HTML language`)
      assert.doesNotMatch(html, /https?:\/\/(?:[^/" ]+\.)?ctfassets\.net|graphql\.contentful\.com|\/_next\/image\?/)
      const data = JSON.parse(html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1])
      const expected = snapshot.pages[locale][route]
      if (expected) {
        assert.deepEqual(data.props.pageProps, { ...expected, locale }, `${path}: preserves recovered content`)
      }
      const files = [...html.matchAll(/(?:src|href)="(\/(?:_next|cms-assets|img)\/[^"]+)"/g)]
      for (const [, file] of files) {
        assert.ok((await stat(join('out', decodeURIComponent(file.split('?')[0])))).isFile(), `${path}: ${file}`)
      }
      count++
    }
  }
  for (const path of ['/api/cms/index', '/missing', '/missing/nested', '/sv/missing', '/sv/missing/nested']) {
    const response = await request(path)
    assert.equal(response.status, 404, path)
    assert.ok((await response.text()).includes(path.startsWith('/sv') ? 'lang="sv"' : 'lang="en-US"'))
  }
  const redirect = await fetch(`http://127.0.0.1:${port}/sv/people/?x=1`, { redirect: 'manual' })
  assert.equal(redirect.status, 301)
  assert.equal(redirect.headers.get('location'), '/sv/people?x=1')
  for (const asset of snapshot.assets) {
    const response = await request(asset.path)
    assert.equal(response.status, 200, asset.path)
    assert.equal((await response.arrayBuffer()).byteLength, asset.bytes)
  }
  console.log(`PASS: ${count} static pages, saved content preserved, local resources, ${snapshot.assets.length} assets, localized 404s, no ISR or API fallback`)
} finally {
  server.kill('SIGTERM')
  if (server.exitCode === null) await once(server, 'exit')
}
