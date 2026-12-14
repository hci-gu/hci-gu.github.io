export { default } from '../../[...slug]/index'
import { getStaticProps as getPageProps } from '../../[...slug]/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}

import { getStaticPaths as getPagePaths } from '../../[...slug]/index'

export async function getStaticPaths() {
  return getPagePaths({ locale: 'sv' })
}
