import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

export function isContentfulAsset(value) {
  if (typeof value !== 'string' || !/^(https?:)?\/\//.test(value)) return false
  const { hostname } = new URL(value.startsWith('//') ? `https:${value}` : value)
  return /(^|\.)ctfassets\.net$/.test(hostname) ||
    /^(images|assets|downloads|videos)\.contentful\.com$/.test(hostname)
}

export async function localizeAssets(pages, directory, fetchAsset = fetch) {
  const mapping = new Map()
  const assets = []
  await mkdir(directory, { recursive: true })

  async function visit(value) {
    if (isContentfulAsset(value)) {
      const url = value.startsWith('//') ? `https:${value}` : value
      if (mapping.has(url)) return mapping.get(url)
      const response = await fetchAsset(url, { signal: AbortSignal.timeout(30000) })
      if (!response.ok) throw new Error(`Asset download failed (${response.status}): ${url}`)
      const buffer = Buffer.from(await response.arrayBuffer())
      if (!buffer.length) throw new Error(`Empty asset: ${url}`)
      const sha256 = createHash('sha256').update(buffer).digest('hex')
      const extension = extname(new URL(url).pathname).toLowerCase()
      const filename = `${sha256}${/^\.[a-z0-9]{1,8}$/.test(extension) ? extension : ''}`
      const path = `/cms-assets/${filename}`
      await writeFile(join(directory, filename), buffer)
      assets.push({ source: url, path, sha256, bytes: buffer.length })
      mapping.set(url, path)
      return path
    }
    if (Array.isArray(value)) {
      const result = []
      for (const item of value) result.push(await visit(item))
      return result
    }
    if (value && typeof value === 'object') {
      const result = {}
      for (const [key, item] of Object.entries(value)) result[key] = await visit(item)
      return result
    }
    return value
  }

  return { pages: await visit(pages), assets }
}

export async function saveSnapshot(snapshot, root) {
  const directory = join(root, 'content')
  await mkdir(directory, { recursive: true })
  const temporary = join(directory, `.snapshot-${process.pid}.tmp`)
  await writeFile(temporary, `${JSON.stringify(snapshot, null, 2)}\n`)
  // Replace only after every API request, validation and asset download succeeded.
  await rename(temporary, join(directory, 'snapshot.json'))
}

export async function verifyAssets(snapshot, root) {
  for (const asset of snapshot.assets) {
    if (!/^\/cms-assets\/[a-f0-9]{64}(?:\.[a-z0-9]{1,8})?$/.test(asset.path)) {
      throw new Error(`Invalid local asset path: ${asset.path}`)
    }
    const data = await readFile(join(root, 'public', asset.path))
    if (createHash('sha256').update(data).digest('hex') !== asset.sha256) {
      throw new Error(`Missing or changed content asset: ${asset.path}`)
    }
  }
}
