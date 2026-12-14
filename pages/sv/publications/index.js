export { default } from '../../publications/index'
import { getStaticProps as getPageProps } from '../../publications/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
