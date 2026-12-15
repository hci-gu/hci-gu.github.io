import assert from 'node:assert/strict'
import { readFile, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { LOCALES, TEXT_PAGES } from '../lib/content/routes.mjs'
import { pageProps, textPagePaths, validateSnapshot } from '../lib/content/snapshot.mjs'
import { localizedPath, localeForPath } from '../lib/utils/locale.mjs'
import { localizeAssets, saveSnapshot, verifyAssets } from '../scripts/content-assets.mjs'
import { syncContent } from '../scripts/sync-content.mjs'
import * as queries from '../lib/content/queries.mjs'

const snapshot = JSON.parse(await readFile(new URL('../content/snapshot.json', import.meta.url), 'utf8'))

test('saved content covers every required page in both languages', () => {
  validateSnapshot(snapshot)
  for (const locale of ['en-US', 'sv']) {
    for (const route of Object.keys(snapshot.pages[locale])) {
      const result = pageProps(snapshot, route, locale)
      assert.equal(result.props.locale, locale)
      assert.equal(result.revalidate, undefined)
      assert.deepEqual(result.props.footer, snapshot.pages[locale][route].footer)
    }
  }
})

test('missing content fails closed and page transformations cannot mutate the snapshot', () => {
  assert.throws(() => pageProps(snapshot, '/missing'), /snapshot is missing/)
  const first = pageProps(snapshot, '/')
  first.props.content.title = 'changed'
  assert.notEqual(pageProps(snapshot, '/').props.content.title, 'changed')
  const incomplete = structuredClone(snapshot)
  delete incomplete.pages.sv['/people']
  assert.throws(() => validateSnapshot(incomplete), /Missing snapshot content/)
})

test('nested CMS routes are enumerated, and unknown URLs never use blocking fallback', () => {
  const content = structuredClone(snapshot)
  content.textPageSlugs.sv = ['research/example']
  content.pages.sv['/research/example'] = { content: { json: {} } }
  validateSnapshot(content)
  assert.deepEqual(textPagePaths(content, 'sv'), {
    paths: [{ params: { slug: ['research', 'example'] } }], fallback: false,
  })
  content.textPageSlugs.sv = ['../escape']
  assert.throws(() => validateSnapshot(content), /Invalid CMS slug/)
})

test('language links retain the route, query and anchor and do not rewrite assets', () => {
  assert.equal(localizedPath('/people?tag=hci#team', 'sv'), '/sv/people?tag=hci#team')
  assert.equal(localizedPath('/sv/research/example?x=1#details', 'en-US'), '/research/example?x=1#details')
  assert.equal(localizedPath('/', 'sv'), '/sv')
  assert.equal(localizedPath('/sv', 'en-US'), '/')
  for (const href of ['/cms-assets/photo.jpg', '/img/map.png', 'https://gu.se', 'mailto:test@gu.se', '#section']) {
    assert.equal(localizedPath(href, 'sv'), href)
  }
  assert.equal(localeForPath('/sv/people'), 'sv')
  assert.equal(localeForPath('/sven'), 'en-US')
})

test('asset localization deduplicates downloads and verifies the stored bytes', async () => {
  const root = await mkdtemp(join(tmpdir(), 'hci-assets-'))
  try {
    let requests = 0
    const url = 'https://images.ctfassets.net/space/photo/test.png'
    const result = await localizeAssets({ a: url, b: { url }, c: '//images.ctfassets.net/space/photo/test.png' }, join(root, 'public/cms-assets'), async () => {
      requests++
      return new Response('test image bytes')
    })
    assert.equal(requests, 1)
    assert.equal(result.pages.a, result.pages.b.url)
    assert.equal(result.pages.a, result.pages.c)
    await verifyAssets(result, root)
    await saveSnapshot({ original: true }, root)
    await assert.rejects(localizeAssets({ url }, join(root, 'public/cms-assets'), async () => new Response('', { status: 402 })), /Asset download failed/)
    assert.deepEqual(JSON.parse(await readFile(join(root, 'content/snapshot.json'))), { original: true })
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('refresh paginates slugs, deduplicates CMS reads, saves assets, and preserves the last snapshot on errors', async () => {
  const root = await mkdtemp(join(tmpdir(), 'hci-sync-'))
  const calls = []
  const footer = { title: 'Contact', content: { json: {} } }
  try {
    const fetchContent = async (url, options) => {
      if (url.includes('ctfassets.net')) return new Response('image bytes')
      if (url.includes('gup-server')) return Response.json({ publications: [{ id: 42 }] })
      const { query, variables } = JSON.parse(options.body)
      calls.push({ query, variables })
      let value
      if (query === queries.INDEX_QUERY) {
        value = { title: variables.locale, footer, projectsCollection: { items: [
          { title: 'Project', tagsCollection: { items: [{ name: 'HCI' }] }, image: { url: 'https://images.ctfassets.net/test.png' } },
        ] } }
      } else if (query === queries.FOOTER_APPADEMIN_QUERY) {
        value = { footer }
      } else if (query === queries.TEXT_PAGE_SLUGS_QUERY) {
        value = variables.skip === 0
          ? { total: 101, items: [{ slug: 'nested/example' }, ...Array(99).fill({ slug: null })] }
          : { total: 101, items: [{ slug: 'second-page' }] }
      } else if (query === queries.TEXT_PAGE_QUERY) {
        value = { items: [{ content: { json: { value: variables.slug } } }] }
      } else {
        value = { name: 'Content', content: { json: {} } }
      }
      return Response.json({ data: { result: value } })
    }
    const saved = await syncContent({ root, token: 'test', fetchContent, log: () => {} })
    validateSnapshot(saved)
    await verifyAssets(saved, root)
    assert.equal(saved.assets.length, 1)
    assert.deepEqual(saved.textPageSlugs.sv, ['nested/example', 'second-page'])
    assert.deepEqual(saved.pages.sv['/'].content.tags, ['HCI'])
    assert.deepEqual(saved.pages.sv['/publications'].publications, [{ id: 42 }])
    assert.equal(calls.filter(({ query }) => query === queries.INDEX_QUERY).length, 2)
    const textRequests = calls.filter(({ query }) => query === queries.TEXT_PAGE_BY_ID_QUERY)
    const pageIds = new Set(Object.values(TEXT_PAGES))
    for (const locale of LOCALES) {
      const ids = textRequests.filter(({ variables }) => variables.locale === locale).map(({ variables }) => variables.id)
      assert.equal(ids.length, pageIds.size)
      assert.deepEqual(new Set(ids), pageIds)
    }
    assert.deepEqual(calls.filter(({ query }) => query === queries.TEXT_PAGE_SLUGS_QUERY).map(({ variables }) => variables.skip), [0, 100, 0, 100])
    const original = await readFile(join(root, 'content/snapshot.json'), 'utf8')
    for (const failure of [
      () => new Response('', { status: 402 }),
      () => Response.json({ data: { result: {} }, errors: [{ message: 'partial' }] }),
    ]) {
      await assert.rejects(syncContent({ root, token: 'test', fetchContent: async () => failure(), log: () => {} }))
      assert.equal(await readFile(join(root, 'content/snapshot.json'), 'utf8'), original)
    }
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
