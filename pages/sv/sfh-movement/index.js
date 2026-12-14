export { default } from '../../sfh-movement/index'
import { getStaticProps as getPageProps } from '../../sfh-movement/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
