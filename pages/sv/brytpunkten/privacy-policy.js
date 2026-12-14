export { default } from '../../brytpunkten/privacy-policy'
import { getStaticProps as getPageProps } from '../../brytpunkten/privacy-policy'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
