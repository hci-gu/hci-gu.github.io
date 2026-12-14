export { default } from '../../appademin/index'
import { getStaticProps as getPageProps } from '../../appademin/index'

export async function getStaticProps(context) {
  return getPageProps({ ...context, locale: 'sv' })
}
