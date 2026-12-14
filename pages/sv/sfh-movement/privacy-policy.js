export { default } from '../../sfh-movement/privacy-policy'
import { getStaticProps as getPageProps } from '../../sfh-movement/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
