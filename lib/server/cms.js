import snapshot from '../../content/snapshot.json'
import { pageProps, textPagePaths, validateSnapshot } from '../content/snapshot.mjs'

// Only imported by getStaticProps/getStaticPaths; never fetch from the network.
validateSnapshot(snapshot)

export function getPageProps(route, locale = 'en-US') {
  return pageProps(snapshot, route, locale)
}

export function getTextPagePaths(locale = 'en-US') {
  return textPagePaths(snapshot, locale)
}
