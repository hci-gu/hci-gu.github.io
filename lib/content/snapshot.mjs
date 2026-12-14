import { CMS_ROUTES, LOCALES, STATIC_ROUTES, validateSlug } from './routes.mjs'

export function validateSnapshot(snapshot) {
  if (snapshot.version !== 1) throw new Error('Unsupported content snapshot version')
  for (const locale of LOCALES) {
    for (const route of CMS_ROUTES) {
      const props = snapshot.pages?.[locale]?.[route]
      if (!props || !props.footer) throw new Error(`Missing snapshot content: ${locale} ${route}`)
      if (route === '/publications') {
        if (!Array.isArray(props.publications)) throw new Error(`Missing publications: ${locale}`)
      } else if (route !== '/404' && !props.content) {
        throw new Error(`Missing page content: ${locale} ${route}`)
      }
    }
    if (!Array.isArray(snapshot.textPageSlugs?.[locale])) throw new Error(`Missing slug list: ${locale}`)
    for (const slug of snapshot.textPageSlugs[locale]) {
      validateSlug(slug)
      if (STATIC_ROUTES.includes(`/${slug}`)) throw new Error(`CMS slug conflicts with a page: ${slug}`)
      if (!snapshot.pages[locale][`/${slug}`]?.content) throw new Error(`Missing text page: ${locale} ${slug}`)
    }
  }
  return snapshot
}

export function pageProps(snapshot, route, locale = 'en-US') {
  const props = snapshot.pages?.[locale]?.[route]
  if (!props) throw new Error(`Content snapshot is missing ${locale} ${route}. Run pnpm content:sync.`)
  // Return an independent copy so page transformations cannot modify the snapshot.
  return { props: { ...structuredClone(props), locale } }
}

export function textPagePaths(snapshot, locale = 'en-US') {
  return {
    paths: snapshot.textPageSlugs[locale].map((slug) => ({ params: { slug: slug.split('/') } })),
    fallback: false,
  }
}
