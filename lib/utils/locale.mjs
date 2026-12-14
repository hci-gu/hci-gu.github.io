export function localeForPath(path = '/') {
  return /^\/sv(?:\/|$|[?#])/.test(path) ? 'sv' : 'en-US'
}

export function localizedPath(href, locale) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href
  if (/^\/(?:cms-assets|img|fonts|_next)(?:\/|$)/.test(href)) return href
  const unprefixed = href.replace(/^\/sv(?=\/|$|[?#])/, '') || '/'
  const path = unprefixed.startsWith('/') ? unprefixed : `/${unprefixed}`
  return locale === 'sv' ? `/sv${path === '/' ? '' : path}` : path
}
