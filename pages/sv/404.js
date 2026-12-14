export { default } from '../404'
import { getStaticProps as getPageProps } from '../404'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
