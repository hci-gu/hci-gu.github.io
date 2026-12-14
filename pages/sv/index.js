export { default } from '../index'
import { getStaticProps as getPageProps } from '../index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
