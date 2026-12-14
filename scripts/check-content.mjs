import { readFile } from 'node:fs/promises'
import { validateSnapshot } from '../lib/content/snapshot.mjs'
import { isContentfulAsset, verifyAssets } from './content-assets.mjs'

const snapshot = validateSnapshot(JSON.parse(await readFile('content/snapshot.json', 'utf8')))
const localAssets = new Set(snapshot.assets.map((asset) => asset.path))
function check(value) {
  if (isContentfulAsset(value)) throw new Error(`Contentful asset still used by a page: ${value}`)
  if (typeof value === 'string' && value.startsWith('/cms-assets/') && !localAssets.has(value)) {
    throw new Error(`Content asset is missing from the snapshot manifest: ${value}`)
  }
  if (value && typeof value === 'object') Object.values(value).forEach(check)
}
check(snapshot.pages)
await verifyAssets(snapshot, process.cwd())
console.log(`Content snapshot valid: ${Object.values(snapshot.pages).reduce((n, pages) => n + Object.keys(pages).length, 0)} pages, ${snapshot.assets.length} assets`)
