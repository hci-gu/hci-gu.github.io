export { default } from '../../people/index'
import { getStaticProps as getPageProps } from '../../people/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
