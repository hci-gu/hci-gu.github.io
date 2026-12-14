export { default } from '../../brytpunkten/index'
import { getStaticProps as getPageProps } from '../../brytpunkten/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
