import { fileURLToPath } from 'node:url'
import { join, resolve } from 'node:path'
import nextEnv from '@next/env'
import {
  INDEX_QUERY, APPADEMIN_QUERY, FOOTER_APPADEMIN_QUERY, PROJECT_QUERY,
  TEXT_PAGE_BY_ID_QUERY, TEXT_PAGE_QUERY, TEXT_PAGE_SLUGS_QUERY,
} from '../lib/content/queries.mjs'
import { LOCALES, PROJECT_PAGES, TEXT_PAGES, STATIC_ROUTES, validateSlug } from '../lib/content/routes.mjs'
import { validateSnapshot } from '../lib/content/snapshot.mjs'
import { localizeAssets, saveSnapshot } from './content-assets.mjs'

// Injectable request function keeps refresh tests isolated from the real snapshot and CMS.
export async function syncContent({ root, token, fetchContent = fetch, log = console.log }) {
  if (!token) throw new Error('Set CONTENTFUL_ACCESS_TOKEN in .env.local or the environment to refresh content.')
  const responses = new Map()
  async function cms(query, variables) {
    const key = JSON.stringify({ query, variables })
    if (responses.has(key)) return structuredClone(responses.get(key))
    const response = await fetchContent('https://graphql.contentful.com/content/v1/spaces/j07xal62e1un', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: key,
      signal: AbortSignal.timeout(30000),
    })
    if (!response.ok) throw new Error(`Contentful returned HTTP ${response.status}; the existing snapshot is unchanged.`)
    const { data, errors } = await response.json()
    if (errors?.length || !data) throw new Error('Invalid or partial CMS response; the existing snapshot is unchanged.')
    const content = Object.values(data)[0]
    if (content == null) throw new Error('Missing CMS content; the existing snapshot is unchanged.')
    responses.set(key, content)
    return structuredClone(content)
  }

  function withProjects(data) {
    const projects = data.projectsCollection.items.map(({ tagsCollection, ...project }) => ({
      ...project, tags: tagsCollection.items.map((tag) => tag.name),
    }))
    projects.sort((a, b) => new Date(b.date) - new Date(a.date))
    return {
      ...data, projects,
      tags: [...new Set(projects.flatMap((project) => project.tags))],
    }
  }

  const snapshot = {
    version: 1, generatedAt: new Date().toISOString(),
    source: { type: 'contentful', space: 'j07xal62e1un', routeDiscovery: 'complete CMS slug inventory' },
    pages: {}, textPageSlugs: {},
  }

  for (const locale of LOCALES) {
    const pages = {}
    const index = await cms(INDEX_QUERY, { id: '5BaRlonhLZbVN59DVybNWF', locale })
    const footer = index.footer
    for (const route of ['/', '/projects']) pages[route] = { content: withProjects(index), footer }
    for (const route of ['/people', '/education']) pages[route] = { content: index, footer }
    const appademin = await cms(APPADEMIN_QUERY, { id: '1e2oEtgX80ZRIyYdbacVkO', locale })
    const appademinFooter = await cms(FOOTER_APPADEMIN_QUERY, { id: '1e2oEtgX80ZRIyYdbacVkO', locale })
    pages['/appademin'] = { content: appademin, footer: appademinFooter.footer }
    for (const [route, id] of Object.entries(PROJECT_PAGES)) {
      pages[route] = { content: await cms(PROJECT_QUERY, { id, locale }), footer }
    }
    for (const [route, id] of Object.entries(TEXT_PAGES)) {
      pages[route] = { content: await cms(TEXT_PAGE_BY_ID_QUERY, { id, locale }), footer }
    }
    pages['/404'] = { footer }
    const slugs = new Set()
    for (let skip = 0; ; skip += 100) {
      const collection = await cms(TEXT_PAGE_SLUGS_QUERY, { locale, skip })
      for (const item of collection.items) {
        if (!item?.slug) continue
        const slug = validateSlug(item.slug)
        if (!STATIC_ROUTES.includes(`/${slug}`)) slugs.add(slug)
      }
      if (skip + collection.items.length >= collection.total) break
      if (!collection.items.length) throw new Error('Incomplete CMS slug inventory')
    }
    for (const slug of [...slugs].sort()) {
      const collection = await cms(TEXT_PAGE_QUERY, { slug, locale })
      if (!collection.items[0]?.content) throw new Error(`Missing text page: ${locale} ${slug}`)
      pages[`/${slug}`] = { content: collection.items[0].content, footer }
    }
    snapshot.pages[locale] = pages
    snapshot.textPageSlugs[locale] = [...slugs].sort()
    log(`Fetched ${Object.keys(pages).length} CMS pages for ${locale}`)
  }

  const publicationURL = 'https://gup-server.ub.gu.se/v1/public_publication_lists?locale=sv&page=1&sort_by=pubyear&publication_id=&person_id=83530%3B85192%3B899627%3B1159229%3B1092337&department_id=&faculty_id=&serie_id=&project_id=&publication_type=&ref_value=&start_year=&end_year=&only_artistic=false'
  const response = await fetchContent(publicationURL, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`Publications returned HTTP ${response.status}; the existing snapshot is unchanged.`)
  const { publications } = await response.json()
  for (const locale of LOCALES) {
    snapshot.pages[locale]['/publications'] = { publications, footer: snapshot.pages[locale]['/'].footer }
  }
  validateSnapshot(snapshot)
  const localized = await localizeAssets(snapshot.pages, join(root, 'public/cms-assets'), fetchContent)
  Object.assign(snapshot, localized)
  await saveSnapshot(snapshot, root)
  log(`Saved snapshot and ${snapshot.assets.length} assets. Run pnpm build to publish these changes.`)
  return snapshot
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  nextEnv.loadEnvConfig(root)
  try {
    await syncContent({
      root,
      token: process.env.CONTENTFUL_ACCESS_TOKEN || process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN,
    })
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
